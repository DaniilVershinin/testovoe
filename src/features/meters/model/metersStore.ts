import { flow, types, type Instance } from 'mobx-state-tree';
import { deleteMeter, fetchAreas, fetchMeters } from '../api';
import { toAreaSnapshot, toMeterSnapshot } from './metersStore.mappers';
import { METERS_PAGE_SIZE } from './metersStore.types';

const MeterModel = types
  .model('Meter', {
    id: types.identifier,
    meterTypes: types.array(types.string),
    areaId: types.string,
    isAutomatic: types.boolean,
    description: types.string,
    installationDate: types.maybeNull(types.string),
    initialValues: types.array(types.number),
    isDeleting: false,
  })
  .views((self) => ({
    get displayType() {
      return (
        self.meterTypes.find((type) => type.endsWith('WaterAreaMeter')) ?? ''
      );
    },
  }))
  .actions((self) => ({
    setDeleting(isDeleting: boolean) {
      self.isDeleting = isDeleting;
    },
  }));

const AreaModel = types.model('Area', {
  id: types.identifier,
  address: types.string,
});

export const MetersStore = types
  .model('MetersStore', {
    meters: types.array(MeterModel),
    areas: types.map(AreaModel),
    count: 0,
    offset: 0,
    isLoading: false,
    error: types.maybeNull(types.string),
  })
  .views((self) => ({
    get pageSize() {
      return METERS_PAGE_SIZE;
    },
    get currentPage() {
      return Math.floor(self.offset / METERS_PAGE_SIZE) + 1;
    },
    get totalPages() {
      return Math.max(1, Math.ceil(self.count / METERS_PAGE_SIZE));
    },
  }))
  .views((self) => ({
    getAddress(areaId: string) {
      return self.areas.get(areaId)?.address ?? 'Загрузка адреса...';
    },
  }))
  .actions((self) => {
    const loadAreas = flow(function* loadAreas(areaIds: string[]) {
      const missingAreaIds = Array.from(new Set(areaIds)).filter(
        (id) => !self.areas.has(id)
      );

      if (missingAreaIds.length === 0) {
        return;
      }

      const areasResponse: Awaited<ReturnType<typeof fetchAreas>> =
        yield fetchAreas(missingAreaIds);

      areasResponse.results.forEach((area) => {
        self.areas.set(area.id, toAreaSnapshot(area));
      });
    });

    const replaceMetersPage = flow(function* replaceMetersPage(
      offset: number,
      excludedMeterId?: string
    ) {
      const response: Awaited<ReturnType<typeof fetchMeters>> =
        yield fetchMeters(
          METERS_PAGE_SIZE + Number(Boolean(excludedMeterId)),
          offset
        );
      const filteredResults = excludedMeterId
        ? response.results.filter((meter) => meter.id !== excludedMeterId)
        : response.results;
      const visibleResults = filteredResults.slice(0, METERS_PAGE_SIZE);
      const adjustedCount =
        excludedMeterId &&
        response.results.some((meter) => meter.id === excludedMeterId)
          ? Math.max(0, response.count - 1)
          : response.count;

      self.offset = offset;
      self.count = adjustedCount;
      self.meters.replace(
        visibleResults.map((meter) =>
          MeterModel.create(toMeterSnapshot(meter))
        )
      );

      yield loadAreas(visibleResults.map((meter) => meter.area.id));

      return adjustedCount;
    });

    return {
      loadPage: flow(function* loadPage(offset: number) {
        self.isLoading = true;
        self.error = null;

        try {
          const safeOffset = Math.max(offset, 0);
          yield replaceMetersPage(safeOffset);
        } catch (error) {
          self.error =
            error instanceof Error ? error.message : 'Не удалось загрузить';
        } finally {
          self.isLoading = false;
        }
      }),

      deleteMeter: flow(function* deleteMeterAction(id: string) {
        const meter = self.meters.find((item) => item.id === id);

        if (!meter) {
          return;
        }

        meter.setDeleting(true);
        self.error = null;

        try {
          yield deleteMeter(id);
          const nextCount = Math.max(0, self.count - 1);
          const lastPageOffset =
            nextCount === 0
              ? 0
              : Math.floor((nextCount - 1) / METERS_PAGE_SIZE) *
                METERS_PAGE_SIZE;
          const safeOffset = Math.min(self.offset, lastPageOffset);

          yield replaceMetersPage(safeOffset, id);

          if (self.meters.length === 0 && self.offset > 0) {
            yield replaceMetersPage(
              Math.max(0, self.offset - METERS_PAGE_SIZE),
              id
            );
          }
        } catch (error) {
          meter.setDeleting(false);
          self.error =
            error instanceof Error ? error.message : 'Не удалось удалить';
        }
      }),
    };
  });

export type MetersStoreInstance = Instance<typeof MetersStore>;

export const metersStore = MetersStore.create({
  meters: [],
  areas: {},
  count: 0,
  offset: 0,
  isLoading: false,
  error: null,
});

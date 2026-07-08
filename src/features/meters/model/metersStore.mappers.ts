import type { ApiArea, ApiMeter } from '../api';
import type { AreaSnapshot, MeterSnapshot } from './metersStore.types';

export function toMeterSnapshot(meter: ApiMeter): MeterSnapshot {
  return {
    id: meter.id,
    meterTypes: meter._type,
    areaId: meter.area.id,
    isAutomatic: Boolean(meter.is_automatic),
    description: meter.description ?? '',
    installationDate: meter.installation_date,
    initialValues: meter.initial_values ?? [],
    isDeleting: false,
  };
}

export function toAreaSnapshot(area: ApiArea): AreaSnapshot {
  const flatNumber =
    area.str_number_full ?? area.str_number ?? String(area.number ?? '');
  const address = [area.house?.address, flatNumber].filter(Boolean).join(', ');

  return {
    id: area.id,
    address: address || 'Адрес не найден',
  };
}

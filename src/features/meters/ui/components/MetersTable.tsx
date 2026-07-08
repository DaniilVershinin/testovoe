import { observer } from 'mobx-react-lite';
import { formatDate, formatMeterType, formatValues } from '../../lib';
import type { MetersStoreInstance } from '../../model';
import { MeterIcon, TrashIcon } from './MeterIcons';
import {
  ActionTd,
  ActionTh,
  AddressTd,
  DeleteButton,
  DescriptionTd,
  HeaderRow,
  MeterType,
  NumberTd,
  StateCell,
  StateRow,
  Table,
  TableBody,
  TableHead,
  TableScroll,
  Td,
  Th,
  Tr,
} from './MetersTable.styles';

const columns = [
  '№',
  'Тип',
  'Дата установки',
  'Автоматический',
  'Значение',
  'Адрес',
  'Примечание',
] as const;

type MetersTableProps = {
  store: MetersStoreInstance;
};

export const MetersTable = observer(function MetersTable({
  store,
}: MetersTableProps) {
  return (
    <TableScroll>
      <Table>
        <TableHead>
          <HeaderRow>
            {columns.map((column) => (
              <Th key={column}>{column}</Th>
            ))}
            <ActionTh aria-label="Действия" />
          </HeaderRow>
        </TableHead>
        <TableBody>
          {store.isLoading && store.meters.length === 0 ? (
            <StateRow>
              <StateCell colSpan={8}>Загружаем счетчики...</StateCell>
            </StateRow>
          ) : null}

          {!store.isLoading && store.meters.length === 0 ? (
            <StateRow>
              <StateCell colSpan={8}>Счетчики не найдены</StateCell>
            </StateRow>
          ) : null}

          {store.meters.map((meter, index) => (
            <Tr key={meter.id} $isDeleting={meter.isDeleting}>
              <NumberTd>{store.offset + index + 1}</NumberTd>
              <Td>
                <MeterType>
                  <MeterIcon type={meter.displayType} />
                  {formatMeterType(meter.displayType)}
                </MeterType>
              </Td>
              <Td>{formatDate(meter.installationDate)}</Td>
              <Td>{meter.isAutomatic ? 'да' : 'нет'}</Td>
              <Td>{formatValues(meter.initialValues)}</Td>
              <AddressTd>{store.getAddress(meter.areaId)}</AddressTd>
              <DescriptionTd>{meter.description || '-'}</DescriptionTd>
              <ActionTd>
                <DeleteButton
                  type="button"
                  aria-label="Удалить счетчик"
                  disabled={meter.isDeleting}
                  onClick={() => {
                    void store.deleteMeter(meter.id);
                  }}
                >
                  <TrashIcon />
                </DeleteButton>
              </ActionTd>
            </Tr>
          ))}
        </TableBody>
      </Table>
    </TableScroll>
  );
});

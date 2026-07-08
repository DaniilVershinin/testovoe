export function formatDate(value: string | null) {
  if (!value) {
    return '-';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return '-';
  }

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date);
}

export function formatMeterType(value: string) {
  if (value === 'ColdWaterAreaMeter') {
    return 'ХВС';
  }

  if (value === 'HotWaterAreaMeter') {
    return 'ГВС';
  }

  return '-';
}

export function formatValues(values: number[]) {
  if (values.length === 0) {
    return '-';
  }

  return values.map((value) => value.toLocaleString('ru-RU')).join(', ');
}

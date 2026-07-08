import { IconSvg, TrashSvg } from './MetersTable.styles';

export function MeterIcon({ type }: { type: string }) {
  const color = type === 'ColdWaterAreaMeter' ? '#3698fb' : '#f15b47';

  return (
    <IconSvg viewBox="0 0 10 14" aria-hidden="true">
      <path
        d="M5 1C3.05 3.38 1.5 5.42 1.5 8a3.5 3.5 0 1 0 7 0C8.5 5.42 6.95 3.38 5 1Z"
        fill={color}
      />
    </IconSvg>
  );
}

export function TrashIcon() {
  return (
    <TrashSvg viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6.2 2.5h3.6l.45 1.2h2.25v1.2h-9v-1.2h2.25l.45-1.2Z" />
      <path
        d="M4.4 5.9h7.2l-.45 7.1a1.2 1.2 0 0 1-1.2 1.1h-3.9a1.2 1.2 0 0 1-1.2-1.1L4.4 5.9Zm2.2 1.35v4.95h1V7.25h-1Zm1.8 0v4.95h1V7.25h-1Z"
        fillRule="evenodd"
      />
    </TrashSvg>
  );
}

import { ErrorBarRoot, ErrorText, RetryButton } from './MetersTable.styles';

type MetersErrorBarProps = {
  error: string;
  onRetry: () => void;
};

export function MetersErrorBar({ error, onRetry }: MetersErrorBarProps) {
  return (
    <ErrorBarRoot>
      <ErrorText>{error}</ErrorText>
      <RetryButton type="button" onClick={onRetry}>
        Повторить
      </RetryButton>
    </ErrorBarRoot>
  );
}

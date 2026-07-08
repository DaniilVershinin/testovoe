import { getPaginationPages } from '../../lib';
import { PageButton, PaginationBar, PaginationNav } from './MetersTable.styles';

type MetersPaginationProps = {
  currentPage: number;
  isLoading: boolean;
  pageSize: number;
  totalPages: number;
  onPageChange: (offset: number) => void;
};

export function MetersPagination({
  currentPage,
  isLoading,
  pageSize,
  totalPages,
  onPageChange,
}: MetersPaginationProps) {
  const paginationPages = getPaginationPages(currentPage, totalPages);

  return (
    <PaginationBar>
      <PaginationNav aria-label="Пагинация">
        {paginationPages.map((page, index) =>
          page === 'ellipsis' ? (
            <PageButton key={`ellipsis-${index}`} type="button" disabled>
              ...
            </PageButton>
          ) : (
            <PageButton
              key={page}
              type="button"
              $active={page === currentPage}
              disabled={isLoading}
              onClick={() => onPageChange((page - 1) * pageSize)}
            >
              {page}
            </PageButton>
          )
        )}
      </PaginationNav>
    </PaginationBar>
  );
}

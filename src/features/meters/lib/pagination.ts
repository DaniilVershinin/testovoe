export type PageItem = number | 'ellipsis';

export function getPaginationPages(
  currentPage: number,
  totalPages: number
): PageItem[] {
  if (totalPages <= 6) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 'ellipsis', 4, 5, 6];
  }

  if (currentPage >= totalPages - 2) {
    return [
      totalPages - 5,
      totalPages - 4,
      totalPages - 3,
      'ellipsis',
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    'ellipsis',
    currentPage - 1,
    currentPage,
    currentPage + 1,
    'ellipsis',
    totalPages,
  ];
}

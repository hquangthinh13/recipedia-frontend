import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
} from '@/components/ui/pagination';

function getPageNumbers(current, max) {
  const delta = 1; // how many neighbors to show around current

  if (!max || max <= 1) return [1];
  if (max <= 7) return Array.from({ length: max }, (_, i) => i + 1);

  const pages = [1];
  const left = Math.max(2, current - delta);
  const right = Math.min(max - 1, current + delta);

  if (left > 2) pages.push('ellipsis-left');
  for (let p = left; p <= right; p++) pages.push(p);
  if (right < max - 1) pages.push('ellipsis-right');
  pages.push(max);

  return pages;
}

export default function RecipePagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  return (
    <div className="mt-4">
      <Pagination>
        <PaginationContent className="flex-wrap">
          {getPageNumbers(page, totalPages).map((p) => {
            if (p === 'ellipsis-left' || p === 'ellipsis-right') {
              return (
                <PaginationItem key={p}>
                  <PaginationEllipsis />
                </PaginationItem>
              );
            }
            return (
              <PaginationItem key={p}>
                <PaginationLink
                  href="#"
                  isActive={p === page}
                  onClick={(e) => {
                    e.preventDefault();
                    if (p !== page) onPageChange(p);
                  }}
                >
                  {p}
                </PaginationLink>
              </PaginationItem>
            );
          })}
        </PaginationContent>
      </Pagination>
    </div>
  );
}

export type PaginationProps = {
  page: number
  pageSize: number
  totalCount: number
  onPageChange: (nextPage: number) => void
}

export function Pagination({
  page,
  pageSize,
  totalCount,
  onPageChange,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize))
  const canPrev = page > 1
  const canNext = page < totalPages

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <button onClick={() => onPageChange(1)} disabled={!canPrev}>
        &laquo; First
      </button>
      <button onClick={() => onPageChange(page - 1)} disabled={!canPrev}>
        &lsaquo; Prev
      </button>
      <span>
        Page {page} / {totalPages}
      </span>
      <button onClick={() => onPageChange(page + 1)} disabled={!canNext}>
        Next &rsaquo;
      </button>
      <button onClick={() => onPageChange(totalPages)} disabled={!canNext}>
        Last &raquo;
      </button>
    </div>
  )
}

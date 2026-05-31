interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (nextPage: number) => void;
}

const Pagination = ({ page, pageSize, total, onPageChange }: PaginationProps) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const isFirstPage = page <= 1;
  const isLastPage = page * pageSize >= total;

  const handlePrevious = () => {
    onPageChange(page - 1);
  };

  const handleNext = () => {
    onPageChange(page + 1);
  };

  return (
    <div className="pagination">
      <button
        type="button"
        className="pagination-button"
        onClick={handlePrevious}
        disabled={isFirstPage}
      >
        Prev
      </button>
      <span className="pagination-info">
        Page {page} of {totalPages}
      </span>
      <button
        type="button"
        className="pagination-button"
        onClick={handleNext}
        disabled={isLastPage}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;

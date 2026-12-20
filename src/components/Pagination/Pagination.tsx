import ReactPaginate from "react-paginate";
import css from "./Pagination.module.css";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  page,
  totalPages,
  onPageChange,
}: PaginationProps) {
  return (
    <nav aria-label="Notes pages">
      <ReactPaginate
        pageCount={totalPages}
        forcePage={page - 1}
        onPageChange={({ selected }) => onPageChange(selected + 1)}
        containerClassName={css.pagination}
        activeClassName={css.active}
        previousLabel="←"
        nextLabel="→"
        previousAriaLabel="Previous page"
        nextAriaLabel="Next page"
        breakLabel="…"
        pageRangeDisplayed={3}
        marginPagesDisplayed={1}
        disableInitialCallback
      />
    </nav>
  );
}

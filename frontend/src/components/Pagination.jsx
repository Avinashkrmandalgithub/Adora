import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ pagination, onPageChange }) => {
  if (!pagination || pagination.totalPages <= 1) {
    return null;
  }

  const pages = Array.from(
    {
      length: pagination.totalPages,
    },
    (_, index) => index + 1,
  ).slice(
    Math.max(0, pagination.currentPage - 3),
    Math.min(pagination.totalPages, pagination.currentPage + 2),
  );

  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      {/* Previous */}
      <button
        type="button"
        disabled={!pagination.hasPreviousPage}
        onClick={() => onPageChange(pagination.currentPage - 1)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/3 text-zinc-400 transition hover:bg-white/[0.07] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronLeft size={18} />
      </button>

      {/* Pages */}
      {pages.map((page) => (
        <button
          type="button"
          key={page}
          onClick={() => onPageChange(page)}
          className={`h-10 min-w-10 rounded-xl px-3 text-sm font-semibold transition ${
            page === pagination.currentPage
              ? "bg-white text-black"
              : "border border-white/10 bg-white/3 text-zinc-400 hover:bg-white/[0.07] hover:text-white"
          }`}
        >
          {page}
        </button>
      ))}

      {/* Next */}
      <button
        type="button"
        disabled={!pagination.hasNextPage}
        onClick={() => onPageChange(pagination.currentPage + 1)}
        className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/3 text-zinc-400 transition hover:bg-white/[0.07] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
      >
        <ChevronRight size={18} />
      </button>
    </div>
  );
};

export default Pagination;

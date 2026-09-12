import { ChevronLeft, ChevronRight } from "lucide-react";

const Pagination = ({ pagination, onPageChange }) => {
  if (!pagination || pagination.totalPages <= 1) {
    return null;
  }

  const { currentPage, totalPages, hasPreviousPage, hasNextPage } = pagination;

  const getPages = () => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    const pages = [1];

    if (currentPage > 4) {
      pages.push("left-ellipsis");
    }

    const start = Math.max(2, currentPage - 1);

    const end = Math.min(totalPages - 1, currentPage + 1);

    for (let page = start; page <= end; page += 1) {
      pages.push(page);
    }

    if (currentPage < totalPages - 3) {
      pages.push("right-ellipsis");
    }

    pages.push(totalPages);

    return pages;
  };

  const pages = getPages();

  return (
    <nav
      aria-label="Listings pagination"
      className="mt-10 flex flex-col items-center gap-4 sm:mt-12"
    >
      <div className="flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          disabled={!hasPreviousPage}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
        >
          <ChevronLeft size={17} />
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {pages.map((page) => {
            if (page === "left-ellipsis" || page === "right-ellipsis") {
              return (
                <span
                  key={page}
                  className="flex h-10 w-8 items-center justify-center text-sm text-zinc-600"
                >
                  ...
                </span>
              );
            }

            const isCurrent = page === currentPage;

            return (
              <button
                type="button"
                key={page}
                onClick={() => onPageChange(page)}
                aria-current={isCurrent ? "page" : undefined}
                className={`flex h-10 min-w-10 items-center justify-center rounded-xl px-3 text-sm font-semibold transition ${
                  isCurrent
                    ? "bg-white text-black shadow-lg shadow-white/5"
                    : "border border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          disabled={!hasNextPage}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-white/20 hover:bg-white/[0.07] hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
        >
          <ChevronRight size={17} />
        </button>
      </div>

      <p className="text-[11px] text-zinc-600">
        Page {currentPage} of {totalPages}
      </p>
    </nav>
  );
};

export default Pagination;

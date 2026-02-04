export default function Pagination({ page, setPage, totalPages }) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-3 mt-8">

      {/* Prev */}
      <button
        onClick={() => setPage(p => p - 1)}
        disabled={page === 1}
        className="
          px-4 py-2 rounded-xl text-sm font-medium
          bg-gray-100 text-gray-700
          hover:bg-gray-200
          disabled:opacity-40 disabled:cursor-not-allowed
          transition
        "
      >
        ← Prev
      </button>

      {/* Page Indicator */}
      <div className="px-4 py-2 rounded-xl bg-blue-50 text-blue-700 text-sm font-semibold">
        Page {page} of {totalPages}
      </div>

      {/* Next */}
      <button
        onClick={() => setPage(p => p + 1)}
        disabled={page === totalPages}
        className="
          px-4 py-2 rounded-xl text-sm font-medium
          bg-gray-100 text-gray-700
          hover:bg-gray-200
          disabled:opacity-40 disabled:cursor-not-allowed
          transition
        "
      >
        Next →
      </button>
    </div>
  );
}

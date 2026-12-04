
import React from "react";

const MarketplacePagination = ({
  visibleCount,
  totalCount,
  onLoadMore,
  loading = false,
}) => {
  const hasMore = visibleCount < totalCount;

  if (totalCount === 0) return null;

  return (
    <div className="w-full flex flex-col items-center mt-10 gap-4">

      {/* Items Count */}
      <p className="text-sm text-gray-500">
        Showing{" "}
        <span className="font-semibold text-gray-800">
          {visibleCount}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-gray-800">
          {totalCount}
        </span>{" "}
        items
      </p>

      {/* Load More Button */}
      {hasMore && (
        <button
          type="button"
          onClick={onLoadMore}
          disabled={loading}
          className="px-8 py-3 border border-gray-300 rounded-lg text-gray-700 font-semibold text-sm hover:bg-gray-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Loading..." : "Load More Items"}
        </button>
      )}

    </div>
  );
};

export default MarketplacePagination;

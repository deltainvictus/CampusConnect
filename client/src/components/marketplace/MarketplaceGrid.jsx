
import React from "react";
import MarketplaceItemCard from "./MarketplaceItemCard";

const MarketplaceGrid = ({ items, onMessage }) => {
  // Empty state
  if (!items || items.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-16 text-center">
        <div className="text-5xl mb-4">📦</div>

        <h3 className="text-lg font-bold text-gray-900 mb-2">
          No items found
        </h3>

        <p className="text-sm text-gray-500 max-w-sm">
          We couldn't find any products matching your filters.
          Try adjusting your search or clearing your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
      {items.map((item) => (
        <MarketplaceItemCard
          key={item.id}
          item={item}
          onMessage={onMessage}
        />
      ))}
    </div>
  );
};

export default MarketplaceGrid;

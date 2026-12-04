
import React from "react";

const categories = [
  "Textbooks",
  "Electronics",
  "Transport (Bikes)",
  "Dorm Furniture",
];

const conditions = ["New", "Like New", "Used"];

const MarketplaceFilters = ({
  selectedCategories,
  onCategoryChange,
  minPrice,
  maxPrice,
  onPriceChange,
  selectedCondition,
  onConditionChange,
  onClear,
  onPostItem,
}) => {
  const handleCategoryChange = (category) => {
    const updatedCategories = selectedCategories.includes(category)
      ? selectedCategories.filter((item) => item !== category)
      : [...selectedCategories, category];

    onCategoryChange(updatedCategories);
  };

  return (
    <aside className="w-full bg-white border border-gray-200 rounded-xl p-5 shadow-sm">

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl font-bold text-gray-900">
          Filters
        </h2>

        <button
          type="button"
          onClick={onClear}
          className="text-sm text-blue-700 font-medium hover:text-blue-900"
        >
          Clear all
        </button>
      </div>

      {/* Post an Item */}
      <button
        type="button"
        onClick={onPostItem}
        className="w-full bg-yellow-700 hover:bg-yellow-800 text-white font-semibold py-3 rounded-lg mb-6 transition-colors"
      >
        <span className="text-lg mr-2">⊕</span>
        Post an Item
      </button>

      {/* Category */}
      <div className="mb-6">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Category
        </h3>

        <div className="space-y-2">
          {categories.map((category) => (
            <label
              key={category}
              className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryChange(category)}
                className="w-4 h-4 accent-blue-700 cursor-pointer"
              />

              {category}
            </label>
          ))}
        </div>
      </div>

      <hr className="border-gray-200 mb-6" />

      {/* Price Range */}
      <div className="mb-6">
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Price Range
        </h3>

        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              $
            </span>

            <input
              type="number"
              min="0"
              placeholder="Min"
              value={minPrice}
              onChange={(e) => onPriceChange("min", e.target.value)}
              className="w-full bg-gray-100 border border-gray-200 rounded-md py-2 pl-7 pr-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <span className="text-gray-400">—</span>

          <div className="relative flex-1">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
              $
            </span>

            <input
              type="number"
              min="0"
              placeholder="Max"
              value={maxPrice}
              onChange={(e) => onPriceChange("max", e.target.value)}
              className="w-full bg-gray-100 border border-gray-200 rounded-md py-2 pl-7 pr-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </div>

      <hr className="border-gray-200 mb-6" />

      {/* Condition */}
      <div>
        <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">
          Condition
        </h3>

        <div className="flex flex-wrap gap-2">
          {conditions.map((condition) => (
            <button
              key={condition}
              type="button"
              onClick={() =>
                onConditionChange(
                  selectedCondition === condition ? "" : condition
                )
              }
              className={`px-4 py-1.5 rounded-full text-sm border transition-colors ${
                selectedCondition === condition
                  ? "bg-blue-700 text-white border-blue-700"
                  : "bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-200"
              }`}
            >
              {condition}
            </button>
          ))}
        </div>
      </div>

    </aside>
  );
};

export default MarketplaceFilters;

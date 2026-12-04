
const RoommatesHeader = ({
  matchCount = 24,
  sortBy,
  onSortChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">

      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
          Find Your Perfect Roommate
        </h1>

        <p className="text-gray-600 mt-1 text-sm md:text-base">
          Showing {matchCount} {matchCount === 1 ? "match" : "matches"} based on your preferences
        </p>
      </div>

      <div className="relative w-fit">
        <select
          value={sortBy}
          onChange={(e) => onSortChange(e.target.value)}
          className="appearance-none border border-gray-300 rounded-lg pl-9 pr-10 py-2 text-sm font-semibold text-gray-800 bg-white cursor-pointer hover:bg-gray-50 outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="recommended">Recommended</option>
          <option value="highest">Highest Match</option>
          <option value="lowest">Lowest Match</option>
        </select>

        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 6h16M7 12h10M10 18h4" />
        </svg>
      </div>

    </div>
  );
};

export default RoommatesHeader;


import { useState } from "react";

import RoommatesHeader from "../components/roommates/RoommatesHeader";
import RoommateFilters from "../components/roommates/RoommateFilters";
import RoommateGrid, {
  sampleRoommates,
} from "../components/roommates/RoommateGrid";
import RoommatePagination from "../components/roommates/RoommatePagination";

const Roommates = () => {
  // Applied filters
  const [filters, setFilters] = useState({
  dorms: [],
  budget: 2500,
  lifestyle: [],
  academicYear: "",
});

  // Bookmark state
  const [bookmarkedIds, setBookmarkedIds] = useState([]);

  const [sortBy, setSortBy] = useState("recommended");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);

  const ITEMS_PER_PAGE = 6;

  // Apply filters
  const filteredRoommates = sampleRoommates.filter((roommate) => {
    const matchesDorm =
      filters.dorms.length === 0 ||
      filters.dorms.includes(roommate.dorm);

    const matchesBudget =
      roommate.monthlyBudget <= filters.budget;

    const matchesLifestyle =
      filters.lifestyle.length === 0 ||
      filters.lifestyle.every((item) =>
        roommate.tags.includes(item)
      );

    const matchesYear =
      filters.academicYear === "" ||
      roommate.year === filters.academicYear;

    return (
      matchesDorm &&
      matchesBudget &&
      matchesLifestyle &&
      matchesYear
    );
  });

  const sortedRoommates = [...filteredRoommates];

if (sortBy === "highest") {
  sortedRoommates.sort((a, b) => b.match - a.match);
}

if (sortBy === "lowest") {
  sortedRoommates.sort((a, b) => a.match - b.match);
}

  // Pagination calculations
  const totalPages = Math.max(
  1,
  Math.ceil(sortedRoommates.length / ITEMS_PER_PAGE)
);

const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

const currentRoommates = sortedRoommates.slice(
  startIndex,
  startIndex + ITEMS_PER_PAGE
);

  // Apply new filters
  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  // Toggle bookmark
  const handleBookmark = (id) => {
    setBookmarkedIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // Message action
  const handleMessage = (roommate) => {
    console.log("Message roommate:", roommate.name);
  };

  // Change page
  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="bg-gray-50 min-h-screen">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Page Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[270px_minmax(0,1fr)] gap-6 lg:gap-7">

          {/* Filters Sidebar */}
          <aside>
            <RoommateFilters
              onApply={handleApplyFilters}
            />
          </aside>

          {/* Main Content */}
          <section className="min-w-0">

            {/* Header */}
            <RoommatesHeader
  matchCount={filteredRoommates.length}
  sortBy={sortBy}
  onSortChange={(value) => {
    setSortBy(value);
    setCurrentPage(1);
  }}
/>

            {/* Roommate Cards */}
            <RoommateGrid
              roommates={currentRoommates}
              onMessage={handleMessage}
              onBookmark={handleBookmark}
              bookmarkedIds={bookmarkedIds}
            />

            {/* Pagination */}
            <RoommatePagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />

          </section>
        </div>
      </div>
    </main>
  );
};

export default Roommates;
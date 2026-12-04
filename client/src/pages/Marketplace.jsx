
import React, { useEffect, useMemo, useState } from "react";
import PostItemModal from "../components/marketplace/PostItemModal";
import MarketplaceHeader from "../components/marketplace/MarketplaceHeader";
import MarketplaceFilters from "../components/marketplace/MarketplaceFilters";
import MarketplaceSafetyCard from "../components/marketplace/MarketplaceSafetyCard";
import MarketplaceGrid from "../components/marketplace/MarketplaceGrid";
import MarketplacePagination from "../components/marketplace/MarketplacePagination";

// Mock Marketplace Data
const initialItems = [
  {
    id: 1,
    title: "MacBook Pro M2 - 14 inch",
    price: 72000,
    category: "Electronics",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800",
    description: "Perfect condition, barely used for one semester. Comes with original charger.",
    seller: {
      name: "Alex Rivera",
      avatar: "https://i.pravatar.cc/100?img=12",
      year: "Senior",
      department: "Engineering",
    },
  },
  {
    id: 2,
    title: "Campus Commuter Bike",
    price: 9500,
    category: "Transport (Bikes)",
    condition: "Used",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=800",
    description: "Reliable 7-speed bike. Includes U-lock and front basket. Needs a new owner.",
    seller: {
      name: "Jordan Lee",
      avatar: "https://i.pravatar.cc/100?img=11",
      year: "Junior",
      department: "Arts",
    },
  },
  {
    id: 3,
    title: "Organic Chemistry Textbook",
    price: 1800,
    category: "Textbooks",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800",
    description: "12th Edition textbook with study guide. No highlights or markings.",
    seller: {
      name: "Maya Chen",
      avatar: "https://i.pravatar.cc/100?img=47",
      year: "Sophomore",
      department: "Biology",
    },
  },
  {
    id: 4,
    title: "Ergonomic Desk Chair",
    price: 4500,
    category: "Dorm Furniture",
    condition: "New",
    image: "https://images.unsplash.com/photo-1505843490701-5be5d1b7c3a4?w=800",
    description: "Grey fabric, adjustable height and lumbar support. Only used for three months.",
    seller: {
      name: "Sam Wilson",
      avatar: "https://i.pravatar.cc/100?img=13",
      year: "Junior",
      department: "Business",
    },
  },
  {
    id: 5,
    title: "Bose QC45 Headphones",
    price: 12500,
    category: "Electronics",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    description: "Excellent noise cancellation for study sessions. Includes carrying case.",
    seller: {
      name: "Elena K.",
      avatar: "https://i.pravatar.cc/100?img=44",
      year: "Senior",
      department: "Music",
    },
  },
  {
    id: 6,
    title: "Scientific Calculator",
    price: 3200,
    category: "Electronics",
    condition: "Used",
    image: "https://images.unsplash.com/photo-1587145820266-a5951ee6f620?w=800",
    description: "Perfect for calculus and statistics classes. Fully functional.",
    seller: {
      name: "Liam G.",
      avatar: "https://i.pravatar.cc/100?img=14",
      year: "Freshman",
      department: "Mathematics",
    },
  },
  {
    id: 7,
    title: "Programming in C Textbook",
    price: 650,
    category: "Textbooks",
    condition: "Used",
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800",
    description: "Useful reference book for C programming. Minor markings on a few pages.",
    seller: {
      name: "Rohan Mehta",
      avatar: "https://i.pravatar.cc/100?img=15",
      year: "Sophomore",
      department: "CSE",
    },
  },
  {
    id: 8,
    title: "Study Table with Storage",
    price: 2800,
    category: "Dorm Furniture",
    condition: "Like New",
    image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
    description: "Compact study table with storage space. Ideal for hostel rooms.",
    seller: {
      name: "Aarav Shah",
      avatar: "https://i.pravatar.cc/100?img=16",
      year: "Junior",
      department: "Engineering",
    },
  },
  {
    id: 9,
    title: "Mountain Bicycle",
    price: 11500,
    category: "Transport (Bikes)",
    condition: "New",
    image: "https://images.unsplash.com/photo-1511994298241-608e28f14fde?w=800",
    description: "Well-maintained bicycle suitable for campus commuting.",
    seller: {
      name: "Noah Smith",
      avatar: "https://i.pravatar.cc/100?img=17",
      year: "Senior",
      department: "Design",
    },
  },
];

const ITEMS_PER_PAGE = 6;

const Marketplace = () => {
  const [items, setItems] = useState(initialItems);
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  // Filter states
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [selectedCondition, setSelectedCondition] = useState("");

  // Search and pagination states
  const [searchTerm, setSearchTerm] = useState("");
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [selectedCategories, minPrice, maxPrice, selectedCondition, searchTerm]);

  const handlePublishItem = (listing) => {
  const newItem = {
    id: Date.now(),
    title: listing.title,
    description: listing.description,
    category: listing.category,
    price: listing.price,
    condition: listing.condition,

    // Create a separate preview URL owned by the parent
    image: URL.createObjectURL(listing.imageFile),

    // Temporary seller details until authentication is integrated
    seller: {
      name: "You",
      avatar: "https://i.pravatar.cc/100?img=12",
      year: "Student",
      department: "CampusConnect",
    },
  };

  setItems((previousItems) => [newItem, ...previousItems]);

  setIsPostModalOpen(false);

  alert("Your listing has been published successfully!");
};
  // Filter products
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(item.category);

      const matchesMinPrice =
        minPrice === "" || item.price >= Number(minPrice);

      const matchesMaxPrice =
        maxPrice === "" || item.price <= Number(maxPrice);

      const matchesCondition =
        selectedCondition === "" ||
        item.condition === selectedCondition;

      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        search === "" ||
        item.title.toLowerCase().includes(search) ||
        item.description.toLowerCase().includes(search) ||
        item.category.toLowerCase().includes(search);

      return (
        matchesCategory &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesCondition &&
        matchesSearch
      );
    });
  }, [
    items,
    selectedCategories,
    minPrice,
    maxPrice,
    selectedCondition,
    searchTerm,
  ]);

  // Products currently visible
  const displayedItems = filteredItems.slice(0, visibleCount);

  // Update price
  const handlePriceChange = (type, value) => {
    if (type === "min") {
      setMinPrice(value);
    } else {
      setMaxPrice(value);
    }
  };

  // Clear all filters
  const handleClearFilters = () => {
    setSelectedCategories([]);
    setMinPrice("");
    setMaxPrice("");
    setSelectedCondition("");
    setSearchTerm("");
    setVisibleCount(ITEMS_PER_PAGE);
  };

  // Load more products
  const handleLoadMore = () => {
    setVisibleCount((previous) => previous + ITEMS_PER_PAGE);
  };

  // Temporary post item action
  const handlePostItem = () => {
  setIsPostModalOpen(true);
};

  // Temporary message action
  const handleMessage = (item) => {
    alert(`Messaging ${item.seller.name} about ${item.title}`);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-[1440px] mx-auto px-4 md:px-8 py-7">

        <div className="grid grid-cols-1 lg:grid-cols-[230px_minmax(0,1fr)] gap-6">

          {/* Left Sidebar */}
          <aside className="flex flex-col gap-5">
            <MarketplaceFilters
              selectedCategories={selectedCategories}
              onCategoryChange={setSelectedCategories}
              minPrice={minPrice}
              maxPrice={maxPrice}
              onPriceChange={handlePriceChange}
              selectedCondition={selectedCondition}
              onConditionChange={setSelectedCondition}
              onClear={handleClearFilters}
              onPostItem={handlePostItem}
            />

            <MarketplaceSafetyCard />
          </aside>

          {/* Main Content */}
          <section className="min-w-0">

            <MarketplaceHeader />

            {/* Search */}
            <div className="mt-5 mb-5">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search marketplace items..."
                className="w-full bg-white border border-gray-200 rounded-lg px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Product Grid */}
            <MarketplaceGrid
              items={displayedItems}
              onMessage={handleMessage}
            />

            {/* Pagination */}
            <MarketplacePagination
              visibleCount={displayedItems.length}
              totalCount={filteredItems.length}
              onLoadMore={handleLoadMore}
            />

          </section>
        </div>
      </div>
      <PostItemModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        onPublish={handlePublishItem}
        
      />
    </main>
  );
};

export default Marketplace;

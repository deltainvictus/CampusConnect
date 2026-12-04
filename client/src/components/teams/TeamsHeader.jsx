
const TeamsHeader = ({ activeTab, onTabChange }) => {
  const tabs = ["Academic Projects", "Social & Sports"];

  return (
    <div className="w-full">
      {/* Page Heading */}
      <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
        Team Finder
      </h1>

      {/* Category Tabs */}
      <div className="flex items-center gap-6 md:gap-10 border-b border-gray-300">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`relative pb-4 px-2 text-sm md:text-base font-medium transition-colors duration-200 ${
              activeTab === tab
                ? "text-blue-800"
                : "text-gray-600 hover:text-blue-700"
            }`}
          >
            {tab}

            {activeTab === tab && (
              <span className="absolute bottom-0 left-0 w-full h-[3px] bg-blue-800 rounded-t-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TeamsHeader;


import { Compass, GraduationCap, Award, Clock } from "lucide-react";

const TeamFilters = ({ activeFilter, onFilterChange }) => {
  const filters = [
    {
      label: "All Projects",
      icon: Compass,
    },
    {
      label: "Major-Specific",
      icon: GraduationCap,
    },
    {
      label: "Skill Requirements",
      icon: Award,
    },
    {
      label: "Ending Soon",
      icon: Clock,
    },
  ];

  return (
    <aside className="w-full">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
        Filters
      </h3>

      <div className="space-y-2">
        {filters.map((filter) => {
          const Icon = filter.icon;
          const isActive = activeFilter === filter.label;

          return (
            <button
              key={filter.label}
              onClick={() => onFilterChange(filter.label)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                isActive
                  ? "bg-gray-200 text-blue-800 font-semibold"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <Icon
                size={19}
                className={
                  isActive ? "text-blue-800" : "text-gray-600"
                }
              />

              <span className="text-sm">
                {filter.label}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
};

export default TeamFilters;

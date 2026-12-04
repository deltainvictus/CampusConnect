
import TeamCard from "./TeamCard";
import { Search } from "lucide-react";

const TeamGrid = ({
  teams,
  onApply,
  onSave,
}) => {
  if (!teams || teams.length === 0) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-16 px-4 text-center bg-white border border-gray-200 rounded-xl">
        <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mb-4">
          <Search size={25} className="text-gray-400" />
        </div>

        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          No teams found
        </h3>

        <p className="text-sm text-gray-500 max-w-sm">
          We couldn't find any opportunities matching your
          current filters. Try adjusting your filters or
          exploring other projects.
        </p>
      </div>
    );
  }

  return (
    <section className="w-full space-y-5">
      {/* Results Count */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">
          Available Opportunities
        </h2>

        <span className="text-sm text-gray-500">
          {teams.length} {teams.length === 1 ? "project" : "projects"}
        </span>
      </div>

      {/* Team Cards */}
      <div className="grid grid-cols-1 gap-5">
        {teams.map((team) => (
          <TeamCard
            key={team.id}
            team={team}
            variant={team.featured ? "featured" : "standard"}
            onApply={onApply}
            onSave={onSave}
          />
        ))}
      </div>
    </section>
  );
};

export default TeamGrid;

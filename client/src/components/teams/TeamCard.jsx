
import { useState } from "react";
import {
  Users,
  CalendarDays,
  Bookmark,
  MapPin,
  GraduationCap,
} from "lucide-react";

const TeamCard = ({
  team,
  variant = "standard",
  onApply,
  onSave,
}) => {
  const [isSaved, setIsSaved] = useState(
    team.isSaved || false
  );

  const isFeatured = variant === "featured";

  const handleSave = () => {
    const newSavedState = !isSaved;
    setIsSaved(newSavedState);

    onSave?.(team.id, newSavedState);
  };

  return (
    <article
      className={`bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow ${
        isFeatured
          ? "flex flex-col md:flex-row gap-5"
          : "flex flex-col"
      }`}
    >
      {/* Project Image - Featured Only */}
      {isFeatured && (
        <div className="w-full md:w-1/3 shrink-0">
          <img
            src={
              team.image ||
              "https://placehold.co/600x400?text=Team+Project"
            }
            alt={team.title}
            className="w-full h-44 md:h-36 object-cover rounded-lg"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* Department and Members */}
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="text-xs font-semibold uppercase bg-blue-50 text-blue-800 px-3 py-1 rounded-full">
            {team.department}
          </span>

          {team.members?.length > 0 && (
            <div className="flex items-center -space-x-2">
              {team.members.slice(0, 3).map((member, index) => (
                <img
                  key={member.id || index}
                  src={member.avatar}
                  alt={member.name || "Team member"}
                  title={member.name}
                  className="w-8 h-8 rounded-full border-2 border-white object-cover"
                />
              ))}

              {team.members.length > 3 && (
                <span className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-semibold text-gray-700">
                  +{team.members.length - 3}
                </span>
              )}
            </div>
          )}
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-gray-900 mb-3">
          {team.title}
        </h2>

        {/* Description */}
        <p className="text-sm text-gray-600 leading-relaxed mb-4">
          {team.description}
        </p>

        {/* Skills */}
        {team.skills?.length > 0 && (
          <div className="flex items-start gap-2 mb-3 text-sm text-gray-600">
            <GraduationCap size={16} className="shrink-0 mt-0.5" />

            <div className="flex flex-wrap gap-1">
              <span className="font-medium">Skills:</span>
              {team.skills.join(", ")}
            </div>
          </div>
        )}

        {/* Location */}
        {team.location && (
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
            <MapPin size={15} />
            {team.location}
          </div>
        )}

        {/* Deadline */}
        {team.deadline && (
          <div className="flex items-center gap-2 text-sm mb-4">
            <CalendarDays size={15} />
            <span
              className={
                team.endingSoon
                  ? "text-red-600 font-medium"
                  : "text-blue-800 font-medium"
              }
            >
              Deadline: {team.deadline}
            </span>
          </div>
        )}

        {/* Footer */}
        <div className="mt-auto pt-4 border-t border-gray-200 flex items-center justify-between gap-3">

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users size={16} />
            {team.filled}/{team.totalPositions} positions filled
          </div>

          <div className="flex items-center gap-2">
            {isFeatured && (
              <button
                type="button"
                onClick={handleSave}
                aria-label={isSaved ? "Remove bookmark" : "Bookmark project"}
                className={`p-3 rounded-lg border transition-colors ${
                  isSaved
                    ? "bg-blue-50 border-blue-600 text-blue-700"
                    : "border-gray-300 text-gray-600 hover:bg-gray-100"
                }`}
              >
                <Bookmark
                  size={19}
                  fill={isSaved ? "currentColor" : "none"}
                />
              </button>
            )}

            <button
              type="button"
              onClick={() => onApply?.(team.id)}
              className="px-5 py-3 bg-blue-800 text-white text-sm font-semibold rounded-lg hover:bg-blue-900 transition-colors"
            >
              {isFeatured ? "Request to Join" : "Apply Now"}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default TeamCard;

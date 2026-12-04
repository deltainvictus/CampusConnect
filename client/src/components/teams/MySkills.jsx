
import { useState } from "react";
import { X, Plus } from "lucide-react";

const MySkills = ({ skills, onSkillsChange }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newSkill, setNewSkill] = useState("");

  const handleAddSkill = () => {
    const skill = newSkill.trim();

    if (!skill) return;

    if (skills.some(
      (existing) => existing.toLowerCase() === skill.toLowerCase()
    )) {
      return;
    }

    onSkillsChange([...skills, skill]);
    setNewSkill("");
    setIsAdding(false);
  };

  const handleRemoveSkill = (skillToRemove) => {
    onSkillsChange(
      skills.filter((skill) => skill !== skillToRemove)
    );
  };

  return (
    <div className="w-full">
      <h3 className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-3">
        My Skills
      </h3>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <span
            key={skill}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-indigo-100 text-indigo-900 text-xs font-medium"
          >
            {skill}

            <button
              type="button"
              onClick={() => handleRemoveSkill(skill)}
              className="hover:text-red-600 transition-colors"
              aria-label={`Remove ${skill}`}
            >
              <X size={13} />
            </button>
          </span>
        ))}
      </div>

      {isAdding ? (
        <div className="flex items-center gap-2 mt-3">
          <input
            type="text"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAddSkill();
              if (e.key === "Escape") setIsAdding(false);
            }}
            placeholder="Enter a skill"
            autoFocus
            className="w-full min-w-0 px-3 py-1.5 text-xs border border-gray-300 rounded-full outline-none focus:border-blue-600"
          />

          <button
            type="button"
            onClick={handleAddSkill}
            className="text-blue-700 text-xs font-medium"
          >
            Add
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setIsAdding(true)}
          className="mt-3 inline-flex items-center gap-1 px-3 py-1.5 border border-gray-300 rounded-full text-xs text-gray-600 hover:bg-gray-100 transition-colors"
        >
          <Plus size={13} />
          Add
        </button>
      )}
    </div>
  );
};

export default MySkills;

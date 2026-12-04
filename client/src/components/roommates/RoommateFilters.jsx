
import { useState } from "react";

const RoommateFilters = ({ onApply }) => {
  const [dorms, setDorms] = useState([]);
  const [budget, setBudget] = useState(2500);
  const [lifestyle, setLifestyle] = useState([]);
  const [academicYear, setAcademicYear] = useState("");
  const dormOptions = [
    "North Campus Halls",
    "West Village Apartments",
    "South Side Quads",
  ];

  const lifestyleOptions = [
    "Night Owl",
    "Early Bird",
    "Non-Smoker",
    "Clean Freak",
    "No Pets",
  ];

  const toggleDorm = (dorm) => {
    setDorms((prev) =>
      prev.includes(dorm)
        ? prev.filter((item) => item !== dorm)
        : [...prev, dorm]
    );
  };

  const toggleLifestyle = (item) => {
    setLifestyle((prev) =>
      prev.includes(item)
        ? prev.filter((value) => value !== item)
        : [...prev, item]
    );
  };

  const clearFilters = () => {
  const defaultFilters = {
    dorms: [],
    budget: 2500,
    lifestyle: [],
    academicYear: "",
  };

  setDorms(defaultFilters.dorms);
  setBudget(defaultFilters.budget);
  setLifestyle(defaultFilters.lifestyle);
  setAcademicYear(defaultFilters.academicYear);

  onApply?.(defaultFilters);
};

  const handleApply = () => {
    onApply?.({
      dorms,
      budget,
      lifestyle,
      academicYear,
    });
  };

  return (
    <aside className="w-full bg-white border border-gray-200 rounded-xl p-5 h-fit">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold text-gray-900">
          Filters
        </h2>

        <button
          onClick={clearFilters}
          className="text-xs font-medium text-blue-700 hover:underline"
        >
          Clear all
        </button>
      </div>

      {/* Dorm Preferences */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">
          Dorm Preferences
        </h3>

        <div className="space-y-2">
          {dormOptions.map((dorm) => (
            <label
              key={dorm}
              className="flex items-center gap-2 text-sm text-gray-800 cursor-pointer"
            >
              <input
                type="checkbox"
                checked={dorms.includes(dorm)}
                onChange={() => toggleDorm(dorm)}
                className="w-4 h-4 accent-blue-700"
              />
              {dorm}
            </label>
          ))}
        </div>
      </div>

      {/* Monthly Budget */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">
          Monthly Budget
        </h3>

        <input
          type="range"
          min="500"
          max="2500"
          step="50"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="w-full accent-blue-700 cursor-pointer"
        />

        <div className="flex justify-between text-sm text-gray-800 mt-1">
          <span>$500</span>
          <span>${budget.toLocaleString()}</span>
          <span>$2.5k</span>
        </div>
      </div>

      {/* Lifestyle */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">
          Lifestyle
        </h3>

        <div className="flex flex-wrap gap-2">
          {lifestyleOptions.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => toggleLifestyle(item)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                lifestyle.includes(item)
                  ? "bg-blue-700 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Academic Year */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">
          Academic Year
        </h3>

        <select
          value={academicYear}
          onChange={(e) => setAcademicYear(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-gray-50 outline-none focus:ring-2 focus:ring-blue-600"
        >
          <option value="Freshman">Freshman</option>
          <option value="Sophomore">Sophomore</option>
          <option value="Junior">Junior</option>
          <option value="Senior">Senior</option>
          <option value="">All Years</option>
        </select>
      </div>

      {/* Apply Button */}
      <button
        onClick={handleApply}
        className="w-full bg-amber-400 hover:bg-amber-500 text-gray-900 font-semibold py-3 rounded-lg transition"
      >
        Apply Results
      </button>

    </aside>
  );
};

export default RoommateFilters;

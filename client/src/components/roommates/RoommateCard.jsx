
const RoommateCard = ({
  roommate,
  onMessage,
  onBookmark,
  isBookmarked = false,
}) => {
  const {
    name,
    image,
    match,
    major,
    year,
    tags = [],
    id,
  } = roommate;

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition duration-300">

      {/* Profile Image */}
      <div className="relative h-48 sm:h-52 overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />

        {/* Match Badge */}
        <span className="absolute top-4 right-4 bg-amber-400 text-gray-900 text-xs font-bold px-3 py-2 rounded-full shadow-sm">
          {match}% Match
        </span>
      </div>

      {/* Card Content */}
      <div className="p-5">

        {/* Name and Academic Details */}
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-900">
            {name}
          </h3>

          <p className="text-sm text-blue-800 font-medium mt-1">
            {major} • {year}
          </p>
        </div>

        {/* Lifestyle Tags */}
        <div className="flex flex-wrap gap-2 mb-6 min-h-12">
          {tags.map((tag) => (
            <span
              key={tag}
              className="bg-gray-100 text-gray-700 text-[10px] sm:text-xs font-semibold px-3 py-1.5 rounded-sm uppercase tracking-wide"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">

          <button
            type="button"
            onClick={() => onMessage?.(roommate)}
            className="flex-1 bg-blue-800 hover:bg-blue-900 text-white font-semibold py-2 rounded-lg transition text-sm"
          >
            Message
          </button>

          <button
            type="button"
            onClick={() => onBookmark?.(id)}
            aria-label={isBookmarked ? "Remove bookmark" : "Bookmark roommate"}
            aria-pressed={isBookmarked}
            className={`w-10 h-10 flex items-center justify-center border rounded-lg transition ${
              isBookmarked
                ? "border-blue-700 text-blue-700 bg-blue-50"
                : "border-gray-300 text-gray-700 hover:bg-gray-100"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill={isBookmarked ? "currentColor" : "none"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z" />
            </svg>
          </button>

        </div>
      </div>
    </div>
  );
};

export default RoommateCard;

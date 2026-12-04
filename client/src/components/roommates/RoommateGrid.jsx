
import RoommateCard from "./RoommateCard";

// Temporary roommate data
export const sampleRoommates = [
  {
    id: 1,
    name: "Sarah Mitchell",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600",
    match: 98,
    major: "Computer Science",
    year: "Sophomore",
    tags: ["Night Owl", "No Pets", "Clean Freak"],
    dorm: "West Village Apartments",
    monthlyBudget: 1200,
  },
  {
    id: 2,
    name: "Alex Thompson",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600",
    match: 85,
    major: "Business Admin",
    year: "Junior",
    tags: ["Early Bird", "Social", "Gym-Goer"],
    dorm: "West Village Apartments",
    monthlyBudget: 1200,
  },
  {
    id: 3,
    name: "Maya Patel",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600",
    match: 92,
    major: "Fine Arts",
    year: "Freshman",
    tags: ["Artist", "Quiet", "Non-Smoker"],
    dorm: "West Village Apartments",
    monthlyBudget: 1200,
  },
  {
    id: 4,
    name: "Jordan Lee",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=600",
    match: 78,
    major: "Biology",
    year: "Senior",
    tags: ["Studious", "Pet Lover", "Gamer"],
    dorm: "West Village Apartments",
    monthlyBudget: 1200,
  },
  {
    id: 5,
    name: "Elena Rodriguez",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600",
    match: 91,
    major: "Media Studies",
    year: "Sophomore",
    tags: ["Social", "No Pets", "Clean Freak"],
    dorm: "West Village Apartments",
    monthlyBudget: 1200,
  },
  {
    id: 6,
    name: "David Chen",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600",
    match: 82,
    major: "Mechanical Eng",
    year: "Senior",
    tags: ["Quiet", "Early Bird", "Focused"],
    dorm: "West Village Apartments",
    monthlyBudget: 1200,
  },
];

const RoommateGrid = ({
  roommates = sampleRoommates,
  onMessage,
  onBookmark,
  bookmarkedIds = [],
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
      {roommates.length > 0 ? (
        roommates.map((roommate) => (
          <RoommateCard
            key={roommate.id}
            roommate={roommate}
            onMessage={onMessage}
            onBookmark={onBookmark}
            isBookmarked={bookmarkedIds.includes(roommate.id)}
          />
        ))
      ) : (
        <div className="col-span-full text-center py-12">
          <h3 className="text-lg font-semibold text-gray-800">
            No roommates found
          </h3>
          <p className="text-sm text-gray-500 mt-2">
            Try adjusting your filters to find more matches.
          </p>
        </div>
      )}
    </div>
  );
};

export default RoommateGrid;

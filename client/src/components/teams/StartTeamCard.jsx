
import { Users, Plus } from "lucide-react";

const StartTeamCard = ({ onCreatePost }) => {
  return (
    <div className="relative overflow-hidden rounded-xl bg-blue-800 p-5 text-white shadow-md">

      {/* Decorative Background */}
      <div className="absolute -right-5 -bottom-5 opacity-10">
        <Users size={115} />
      </div>

      <div className="absolute right-10 bottom-5 opacity-10">
        <Users size={65} />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-lg font-bold mb-2">
          Start a Team
        </h3>

        <p className="text-sm text-blue-50 leading-relaxed mb-5 max-w-[220px]">
          Can't find what you're looking for? Create your own project post.
        </p>

        <button
          type="button"
          onClick={onCreatePost}
          className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-5 py-3 text-sm font-semibold text-blue-950 hover:bg-amber-300 transition-colors duration-200"
        >
          <Plus size={16} />
          Create Post
        </button>
      </div>
    </div>
  );
};

export default StartTeamCard;

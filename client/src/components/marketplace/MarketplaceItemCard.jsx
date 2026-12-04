
import React from "react";
import { MessageSquare } from "lucide-react";

const MarketplaceItemCard = ({ item, onMessage }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">

      {/* Product Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover"
        />

        {/* Price Badge */}
        <span className="absolute top-3 right-3 bg-white text-yellow-800 font-bold px-3 py-1 rounded-full shadow-sm text-sm">
          ₹{item.price.toLocaleString("en-IN")}
        </span>

        {/* Category Badge */}
        <span className="absolute bottom-3 left-3 bg-blue-700 text-white text-xs font-bold uppercase tracking-wide px-3 py-1 rounded-full">
          {item.category}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-5">

        <h3 className="text-lg font-bold text-gray-900 truncate mb-1">
          {item.title}
        </h3>

        <p className="text-sm text-gray-600 leading-5 h-10 overflow-hidden">
          {item.description}
        </p>

        <hr className="my-3 border-gray-200" />

        {/* Seller Details */}
        <div className="flex items-center justify-between gap-2">

          <div className="flex items-center gap-2 min-w-0">

            <img
              src={item.seller.avatar}
              alt={item.seller.name}
              className="w-9 h-9 rounded-full object-cover flex-shrink-0"
            />

            <div className="min-w-0">
              <p className="text-xs font-bold text-gray-900 truncate">
                {item.seller.name}
              </p>

              <p className="text-[10px] text-gray-600 uppercase truncate">
                {item.seller.year} • {item.seller.department}
              </p>
            </div>

          </div>

          {/* Message Button */}
          <button
            type="button"
            onClick={() => onMessage(item)}
            aria-label={`Message ${item.seller.name}`}
            className="text-gray-500 hover:text-blue-700 transition-colors p-2 rounded-lg hover:bg-blue-50 flex-shrink-0"
          >
            <MessageSquare size={20} />
          </button>

        </div>
      </div>
    </div>
  );
};

export default MarketplaceItemCard;

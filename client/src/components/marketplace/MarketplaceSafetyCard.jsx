
import React from "react";

const MarketplaceSafetyCard = () => {
  return (
    <div className="relative w-full h-72 rounded-xl overflow-hidden shadow-sm group">

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800"
        alt="University students on campus"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Blue Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-800/30 to-transparent" />

      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-5 text-white">
        <h2 className="text-2xl font-bold mb-1">
          Safety First.
        </h2>

        <p className="text-sm text-blue-50 leading-relaxed max-w-xs">
          Always meet in public campus zones for trades.
        </p>
      </div>

    </div>
  );
};

export default MarketplaceSafetyCard;

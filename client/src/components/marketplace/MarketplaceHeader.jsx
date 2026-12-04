
import React from "react";

const MarketplaceHeader = () => {
  return (
    <section className="w-full bg-blue-800 rounded-2xl px-8 py-10 md:px-9 md:py-12 text-white shadow-md">
      <h1 className="text-2xl font-bold mb-2">
        Campus Marketplace
      </h1>

      <p className="text-blue-100 text-base md:text-lg max-w-xl leading-relaxed">
        Buy, sell, and trade with verified students at
        CampusConnect University.
      </p>
    </section>
  );
};

export default MarketplaceHeader;

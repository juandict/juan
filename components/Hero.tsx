import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="text-center max-w-4xl mx-auto pt-20 pb-16 px-4">
      <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-[#181A20] dark:text-white leading-[1.1]">
        Success Stories
      </h1>
      <p className="mt-6 text-lg sm:text-xl text-[#4C4F56] dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
        Discover how leading companies have scaled their teams, accelerated
        growth, and achieved remarkable outcomes by partnering with Pearl
        Talent's elite network.
      </p>
    </section>
  );
};

export default Hero;

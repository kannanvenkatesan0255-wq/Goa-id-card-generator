import React from "react";

export const Header: React.FC = () => {
  return (
    <header className="text-center space-y-2 pt-6 pb-4">
      {/* Small Badge */}
      <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#08371C] text-[#F9D33A] text-xs font-black tracking-widest uppercase shadow-sm">
        <span>🌴 GOA, INDIA</span>
      </div>

      {/* Main Title */}
      <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-[#08371C] tracking-wide uppercase font-['Cinzel'] drop-shadow-sm">
        Hacker House Goa 2026
      </h1>

      {/* Subtitle */}
      <p className="text-sm md:text-base font-extrabold text-[#E63956] tracking-widest uppercase font-['Space_Grotesk']">
        Builder ID Card Generator
      </p>

      {/* Short Description */}
      <p className="text-sm md:text-base font-semibold text-[#165B33] max-w-xl mx-auto pt-1">
        Create your personal Hacker House Goa Builder ID.
      </p>
    </header>
  );
};

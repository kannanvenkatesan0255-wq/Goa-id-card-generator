import React from "react";
import { BuilderCardData } from "../types";

interface CardRendererProps {
  cardData: BuilderCardData;
  scale?: number;
  className?: string;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

export function formatEventDate(dateStr?: string): { display: string; caption: string } {
  if (!dateStr) {
    return { display: "28 – 31 OCT 2026", caption: "28 – 31 OCT 2026" };
  }
  const match = dateStr.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (match) {
    const year = match[1];
    const monthIdx = parseInt(match[2], 10) - 1;
    const day = parseInt(match[3], 10);

    const monthShorts = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthUppers = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

    const monthShort = monthShorts[monthIdx] || "Oct";
    const monthUpper = monthUppers[monthIdx] || "OCT";

    return {
      display: `${day} ${monthUpper} ${year}`,
      caption: `${day} ${monthShort} ${year}`,
    };
  }
  return { display: dateStr.toUpperCase(), caption: dateStr };
}

export const CardRenderer: React.FC<CardRendererProps> = ({
  cardData,
  className = "",
  svgRef,
}) => {
  const name = cardData.name.trim() || "Your Name Here";
  const role = (cardData.role.trim() || "BUILDER CLASS").toUpperCase();
  const photo = cardData.photo;
  const zoom = cardData.photoZoom ?? 1;
  const offsetX = cardData.photoOffsetX ?? 0;
  const offsetY = cardData.photoOffsetY ?? 0;
  const rotate = cardData.photoRotate ?? 0;
  const dateInfo = formatEventDate(cardData.eventDate);

  // Photo frame center calculation: X = 25 + 110 = 135, Y = 35 + 125 = 160
  const photoTransformStr = `translate(${135 + offsetX}, ${160 + offsetY}) scale(${zoom}) rotate(${rotate}) translate(-135, -160)`;

  // ViewBox coordinates: 1200 x 800 (1.5:1 ratio)
  return (
    <div className={`relative w-full max-w-[900px] mx-auto select-none ${className}`}>
      <svg
        ref={svgRef}
        viewBox="0 0 1200 800"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-2xl rounded-[24px] overflow-hidden"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        <defs>
          {/* Gradient for Outer Frame Metallic Lip */}
          <linearGradient id="metalRim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A5568" />
            <stop offset="25%" stopColor="#CBD5E0" />
            <stop offset="50%" stopColor="#718096" />
            <stop offset="75%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#2D3748" />
          </linearGradient>

          {/* Tropical Forest Green Background Gradient */}
          <linearGradient id="bgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0B4022" />
            <stop offset="50%" stopColor="#08371C" />
            <stop offset="100%" stopColor="#052713" />
          </linearGradient>

          {/* Cream Card Container Gradient */}
          <linearGradient id="creamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF2" />
            <stop offset="100%" stopColor="#F7F1DF" />
          </linearGradient>

          {/* Gold Accent */}
          <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F9D33A" />
            <stop offset="100%" stopColor="#E5B91B" />
          </linearGradient>

          {/* Clip path for user photo frame */}
          <clipPath id="photoFrameClip">
            <rect x="25" y="35" width="220" height="250" rx="16" ry="16" />
          </clipPath>

          {/* Geometric Pattern Border Element */}
          <pattern id="geoBorder" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <rect width="20" height="20" fill="#08371C" />
            <polygon points="10,0 20,10 10,20 0,10" fill="#E63956" />
            <polygon points="10,3 17,10 10,17 3,10" fill="#F9D33A" />
            <circle cx="10" cy="10" r="3" fill="#052713" />
          </pattern>
        </defs>

        {/* 1. OUTER METALLIC FRAME */}
        <rect x="0" y="0" width="1200" height="800" rx="28" fill="url(#metalRim)" />
        {/* Inner Card Screen */}
        <rect x="8" y="8" width="1184" height="784" rx="22" fill="url(#bgGrad)" stroke="#11542E" strokeWidth="3" />

        {/* 2. GEOMETRIC MOSAIC PATTERN BORDER */}
        <rect x="22" y="22" width="1156" height="756" rx="16" fill="none" stroke="url(#geoBorder)" strokeWidth="12" />
        <rect x="28" y="28" width="1144" height="744" rx="12" fill="none" stroke="#F9D33A" strokeWidth="1.5" strokeOpacity="0.6" />

        {/* 3. LANYARD SLOT / CLIP HOLE AT TOP CENTER */}
        <g transform="translate(530, 26)">
          <rect x="0" y="0" width="140" height="32" rx="16" fill="#1A202C" stroke="#718096" strokeWidth="2" />
          <rect x="20" y="8" width="100" height="16" rx="8" fill="#000000" />
          {/* Green Ribbon Loop */}
          <path d="M 40 -8 L 40 8 C 40 14 100 14 100 8 L 100 -8 Z" fill="#0D592C" stroke="#F9D33A" strokeWidth="1" />
        </g>

        {/* 4. TOP LEFT STAMP - "BUILD THIS FUTURE" */}
        <g transform="translate(75, 60)">
          {/* Wavy Postmark Lines */}
          <path d="M -20 50 Q -10 40 0 50 T 20 50 M -20 60 Q -10 50 0 60 T 20 60" stroke="#F9D33A" strokeWidth="2" fill="none" opacity="0.8" />
          {/* Double Stamp Circle */}
          <circle cx="60" cy="60" r="52" fill="none" stroke="#F9D33A" strokeWidth="2" strokeDasharray="6 3" />
          <circle cx="60" cy="60" r="44" fill="none" stroke="#F9D33A" strokeWidth="1.5" />
          {/* Arched text simulated with clean SVG elements */}
          <text x="60" y="38" textAnchor="middle" fill="#F9D33A" fontSize="11" fontWeight="800" letterSpacing="3">BUILD</text>
          <text x="60" y="66" textAnchor="middle" fill="#F9D33A" fontSize="18" fontWeight="900" letterSpacing="2">THIS</text>
          <text x="60" y="86" textAnchor="middle" fill="#F9D33A" fontSize="11" fontWeight="800" letterSpacing="3">FUTURE</text>
          <polygon points="28,60 33,55 38,60 33,65" fill="#F9D33A" />
          <polygon points="82,60 87,55 92,60 87,65" fill="#F9D33A" />
        </g>

        {/* 5. TOP HEADER - "HACKER HOUSE GOA" */}
        <g transform="translate(600, 115)">
          {/* Main Title: HACKER HOUSE */}
          <text
            x="0"
            y="0"
            textAnchor="middle"
            fill="#F9D33A"
            fontSize="72"
            fontWeight="900"
            letterSpacing="6"
            style={{ fontFamily: "'Cinzel', 'Rozha One', serif" }}
          >
            HACKER HOUSE
          </text>

          {/* Superimposed Magenta Devanagari "गोवा" */}
          <g transform="translate(10, -22) rotate(-8)">
            <rect x="-65" y="-38" width="130" height="52" rx="8" fill="#E63956" />
            <text
              x="0"
              y="0"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="36"
              fontWeight="900"
              style={{ fontFamily: "sans-serif" }}
            >
              गोवा
            </text>
          </g>

          {/* Subtitle Dates */}
          <text
            x="0"
            y="36"
            textAnchor="middle"
            fill="#F9D33A"
            fontSize="18"
            fontWeight="700"
            letterSpacing="6"
          >
            GOA, INDIA
          </text>
        </g>

        {/* 6. TOP RIGHT STAMP - "CHECK HYPE" */}
        <g transform="translate(1000, 60)">
          <rect x="0" y="0" width="100" height="75" rx="6" fill="none" stroke="#F9D33A" strokeWidth="2" strokeDasharray="4 2" />
          <rect x="4" y="4" width="92" height="67" rx="4" fill="#08371C" stroke="#F9D33A" strokeWidth="1" />
          <text x="50" y="24" textAnchor="middle" fill="#F9D33A" fontSize="13" fontWeight="900" letterSpacing="1">CHECK</text>
          <text x="50" y="42" textAnchor="middle" fill="#F9D33A" fontSize="15" fontWeight="900" letterSpacing="2">HYPE</text>
          {/* Airplane Icon */}
          <path d="M 42 58 L 58 52 L 50 48 L 42 58 Z M 50 48 L 54 62 L 52 54 L 50 48 Z" fill="#F9D33A" />
          {/* Wavy Postmark Lines */}
          <path d="M 90 20 Q 105 10 120 20 T 150 20 M 90 35 Q 105 25 120 35 T 150 35" stroke="#F9D33A" strokeWidth="2" fill="none" opacity="0.8" />
        </g>

        {/* 7. BIRDS & TROPICAL SILHOUETTES */}
        <g fill="#FFFFFF" opacity="0.6">
          <path d="M 230 180 Q 240 170 250 180 Q 260 170 270 180 Q 260 175 250 183 Q 240 175 230 180 Z" />
          <path d="M 270 160 Q 278 152 286 160 Q 294 152 302 160 Q 294 156 286 162 Q 278 156 270 160 Z" />
          <path d="M 850 120 Q 858 112 866 120 Q 874 112 882 120 Q 874 116 866 122 Q 858 116 850 120 Z" />
          <path d="M 890 140 Q 896 134 902 140 Q 908 134 914 140 Q 908 137 902 141 Q 896 137 890 140 Z" />
        </g>

        {/* 8. MAIN CENTER CREAM CARD CONTAINER */}
        <g transform="translate(130, 240)">
          {/* Cream Box Background */}
          <rect x="0" y="0" width="750" height="320" rx="20" fill="url(#creamGrad)" stroke="#F9D33A" strokeWidth="3" />
          <rect x="4" y="4" width="742" height="312" rx="16" fill="none" stroke="#D1C3A5" strokeWidth="1" strokeDasharray="4 2" />

          {/* LEFT PHOTO AREA (Dashed Rectangle) */}
          <rect x="25" y="35" width="220" height="250" rx="16" fill="#F0E8D5" stroke="#B8A882" strokeWidth="2" strokeDasharray="6 4" />

          {photo ? (
            <g>
              <g clipPath="url(#photoFrameClip)">
                <g transform={photoTransformStr}>
                  <image
                    href={photo}
                    xlinkHref={photo}
                    x="25"
                    y="35"
                    width="220"
                    height="250"
                    preserveAspectRatio="xMidYMid slice"
                  />
                </g>
              </g>
              <rect
                x="25"
                y="35"
                width="220"
                height="250"
                rx="16"
                fill="none"
                stroke="#08371C"
                strokeWidth="2.5"
              />
            </g>
          ) : (
            <g transform="translate(135, 150)">
              {/* User Avatar Placeholder */}
              <circle cx="0" cy="-20" r="32" fill="#D8CBAD" />
              <path d="M -45 35 C -45 5 45 5 45 35 Z" fill="#D8CBAD" />
              <text x="0" y="60" textAnchor="middle" fill="#8C7B5B" fontSize="12" fontWeight="800" letterSpacing="1">YOUR PHOTO</text>
              <text x="0" y="76" textAnchor="middle" fill="#8C7B5B" fontSize="12" fontWeight="800" letterSpacing="1">HERE</text>
            </g>
          )}

          {/* RIGHT INFORMATION AREA */}
          <g transform="translate(270, 30)">
            {/* NAME FIELD */}
            <text x="0" y="15" fill="#E63956" fontSize="12" fontWeight="800" letterSpacing="1.5">NAME</text>
            <text
              x="0"
              y="55"
              fill="#08371C"
              fontSize="34"
              fontWeight="700"
              style={{ fontFamily: "'Caveat', cursive" }}
            >
              {name}
            </text>
            <line x1="0" y1="68" x2="455" y2="68" stroke="#D1C3A5" strokeWidth="1.5" />

            {/* TWO-COLUMN GRID */}
            <g transform="translate(0, 80)">
              {/* Left Column */}
              <g transform="translate(0, 0)">
                <text x="0" y="14" fill="#E63956" fontSize="11" fontWeight="800" letterSpacing="1">ROLE / CLASS</text>
                <g transform="translate(0, 32)">
                  {/* Two people icon */}
                  <path d="M 0 0 A 5 5 0 1 0 0 -0.1 M 8 -2 A 4 4 0 1 0 8 -2.1 M -6 12 C -6 6 6 6 6 12 M 4 12 C 4 8 14 8 14 12" stroke="#08371C" strokeWidth="2" fill="none" />
                  <text x="22" y="4" fill="#08371C" fontSize="15" fontWeight="800" letterSpacing="0.5">{role}</text>
                </g>

                <text x="0" y="68" fill="#E63956" fontSize="11" fontWeight="800" letterSpacing="1">DESTINATION</text>
                <text x="0" y="88" fill="#08371C" fontSize="15" fontWeight="800" letterSpacing="0.5">GOA, INDIA  🌴</text>

                <text x="0" y="122" fill="#E63956" fontSize="11" fontWeight="800" letterSpacing="1">DATES</text>
                <text x="0" y="142" fill="#08371C" fontSize="15" fontWeight="800" letterSpacing="0.5">📅  {dateInfo.display}</text>
              </g>

              {/* Right Column */}
              <g transform="translate(250, 0)">
                <text x="0" y="14" fill="#E63956" fontSize="11" fontWeight="800" letterSpacing="1">ID NO.</text>
                <text x="0" y="34" fill="#08371C" fontSize="15" fontWeight="800" letterSpacing="1">HHGOA2026</text>

                <text x="0" y="68" fill="#E63956" fontSize="11" fontWeight="800" letterSpacing="1">EVENT</text>
                <text x="0" y="88" fill="#08371C" fontSize="14" fontWeight="800" letterSpacing="0.5">HACKER HOUSE GOA 2026</text>

                <g transform="translate(0, 108)">
                  <g transform="translate(0, 0)">
                    <text x="0" y="14" fill="#E63956" fontSize="11" fontWeight="800" letterSpacing="1">SEAT / ZONE</text>
                    <text x="0" y="34" fill="#08371C" fontSize="15" fontWeight="800" letterSpacing="1">HH26A</text>
                  </g>
                  <g transform="translate(120, 0)">
                    <text x="0" y="14" fill="#E63956" fontSize="11" fontWeight="800" letterSpacing="1">GATE</text>
                    <text x="0" y="34" fill="#08371C" fontSize="15" fontWeight="800" letterSpacing="1">HACK</text>
                  </g>
                </g>
              </g>
            </g>

            {/* Dotted Separator Line */}
            <line x1="0" y1="240" x2="455" y2="240" stroke="#B8A882" strokeWidth="1.5" strokeDasharray="4 3" />

            {/* Bottom Slogan */}
            <text x="227" y="260" textAnchor="middle" fill="#08371C" fontSize="12" fontWeight="800" letterSpacing="2">
              ✦  4 DAYS. ONE RHYTHM. EVERYTHING INTENTIONAL.  ✦
            </text>
          </g>
        </g>

        {/* 9. RIGHT SIDE INFORMATION PANEL */}
        <g transform="translate(900, 240)">
          {/* Dark Green Box with Yellow Dashed Border */}
          <rect x="0" y="0" width="250" height="255" rx="14" fill="#062E17" stroke="#F9D33A" strokeWidth="1.5" strokeDasharray="5 3" />

          {/* Row 1: Lightbulb */}
          <g transform="translate(16, 20)">
            <circle cx="16" cy="16" r="14" fill="#F9D33A" />
            <path d="M 16 7 C 12 7 9 10 9 14 C 9 17 11 19 13 21 L 13 23 L 19 23 L 19 21 C 21 19 23 17 23 14 C 23 10 20 7 16 7 Z M 13 25 L 19 25" stroke="#062E17" strokeWidth="2" fill="none" />
            <text x="40" y="14" fill="#F9D33A" fontSize="13" fontWeight="900" letterSpacing="1">BUILD IDEAS</text>
            <text x="40" y="27" fill="#E2E8F0" fontSize="10" fontWeight="700" letterSpacing="1">INNOVATE • FEARLESSLY</text>
          </g>
          <line x1="16" y1="72" x2="234" y2="72" stroke="#10522B" strokeWidth="1" strokeDasharray="2 2" />

          {/* Row 2: Ship */}
          <g transform="translate(16, 80)">
            <rect x="2" y="2" width="28" height="28" rx="6" fill="#E63956" />
            <path d="M 8 20 L 24 20 L 22 25 L 10 25 Z M 12 12 L 20 12 L 20 17 L 12 17 Z M 16 8 L 16 12" stroke="#FFFFFF" strokeWidth="2" fill="none" />
            <text x="40" y="14" fill="#F9D33A" fontSize="13" fontWeight="900" letterSpacing="1">SHIP PROJECTS</text>
            <text x="40" y="27" fill="#E2E8F0" fontSize="10" fontWeight="700" letterSpacing="1">MAKE IT REAL</text>
          </g>
          <line x1="16" y1="132" x2="234" y2="132" stroke="#10522B" strokeWidth="1" strokeDasharray="2 2" />

          {/* Row 3: Globe */}
          <g transform="translate(16, 140)">
            <circle cx="16" cy="16" r="14" fill="#F9D33A" />
            <circle cx="16" cy="16" r="10" fill="none" stroke="#062E17" strokeWidth="1.5" />
            <line x1="6" y1="16" x2="26" y2="16" stroke="#062E17" strokeWidth="1.5" />
            <path d="M 16 6 C 12 10 12 22 16 26 C 20 22 20 10 16 6 Z" fill="none" stroke="#062E17" strokeWidth="1.5" />
            <text x="40" y="14" fill="#F9D33A" fontSize="13" fontWeight="900" letterSpacing="1">CREATE IMPACT</text>
            <text x="40" y="27" fill="#E2E8F0" fontSize="10" fontWeight="700" letterSpacing="1">LEAVE A MARK</text>
          </g>
          <line x1="16" y1="192" x2="234" y2="192" stroke="#10522B" strokeWidth="1" strokeDasharray="2 2" />

          {/* Row 4: Heart */}
          <g transform="translate(16, 200)">
            <rect x="2" y="2" width="28" height="28" rx="6" fill="#E63956" />
            <path d="M 16 24 L 9 17 C 6 14 6 9 10 7 C 13 5 15 7 16 9 C 17 7 19 5 22 7 C 26 9 26 14 23 17 Z" fill="#FFFFFF" />
            <text x="40" y="14" fill="#F9D33A" fontSize="13" fontWeight="900" letterSpacing="1">MAKE MEMORIES</text>
            <text x="40" y="27" fill="#E2E8F0" fontSize="10" fontWeight="700" letterSpacing="1">THAT LAST • FOREVER</text>
          </g>
        </g>

        {/* 10. FOREVER MEMORIES STAMP */}
        <g transform="translate(965, 510)">
          <circle cx="45" cy="45" r="40" fill="none" stroke="#F9D33A" strokeWidth="2" strokeDasharray="5 2" />
          <circle cx="45" cy="45" r="34" fill="none" stroke="#F9D33A" strokeWidth="1.5" />
          {/* Palm tree icon */}
          <path d="M 45 58 L 45 35 M 45 35 C 40 28 30 30 25 32 M 45 35 C 50 28 60 30 65 32 M 45 35 C 38 22 42 16 45 15 M 45 35 C 52 22 48 16 45 15" stroke="#F9D33A" strokeWidth="2" fill="none" />
          <text x="45" y="68" textAnchor="middle" fill="#F9D33A" fontSize="9" fontWeight="900" letterSpacing="1.5">FOREVER</text>
          <text x="45" y="78" textAnchor="middle" fill="#F9D33A" fontSize="9" fontWeight="900" letterSpacing="1.5">MEMORIES</text>
          {/* Postmark waves */}
          <path d="M 85 30 Q 95 20 105 30 T 125 30 M 85 45 Q 95 35 105 45 T 125 45" stroke="#F9D33A" strokeWidth="1.5" fill="none" opacity="0.8" />
        </g>

        {/* 11. GOA TROPICAL BEACH ILLUSTRATIONS (BOTTOM LEFT & CENTER) */}
        {/* Beach Shack "GOA BEACH" */}
        <g transform="translate(60, 560)">
          {/* Shack Structure */}
          <rect x="20" y="60" width="140" height="90" fill="#2D1D10" stroke="#F9D33A" strokeWidth="2" />
          {/* Pink Roof */}
          <polygon points="10,60 90,15 170,60" fill="#E63956" stroke="#F9D33A" strokeWidth="2" />
          {/* Roof Sign "GOA BEACH" */}
          <rect x="40" y="32" width="100" height="22" rx="4" fill="#E63956" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="90" y="47" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900" letterSpacing="1">GOA BEACH</text>

          {/* Bar Counter & Stools */}
          <rect x="35" y="90" width="110" height="20" fill="#5A3A22" />
          <rect x="50" y="110" width="12" height="35" fill="#F9D33A" />
          <circle cx="56" cy="110" r="10" fill="#E63956" />
          <rect x="84" y="110" width="12" height="35" fill="#F9D33A" />
          <circle cx="90" cy="110" r="10" fill="#E63956" />
          <rect x="118" y="110" width="12" height="35" fill="#F9D33A" />
          <circle cx="124" cy="110" r="10" fill="#E63956" />

          {/* Lifebuoy Ring */}
          <g transform="translate(-10, 100)">
            <circle cx="20" cy="20" r="22" fill="#E63956" stroke="#FFFFFF" strokeWidth="3" />
            <circle cx="20" cy="20" r="10" fill="#08371C" />
            <line x1="20" y1="-2" x2="20" y2="42" stroke="#FFFFFF" strokeWidth="4" />
            <line x1="-2" y1="20" x2="42" y2="20" stroke="#FFFFFF" strokeWidth="4" />
          </g>

          {/* Surfboard on Left */}
          <g transform="translate(-25, 60) rotate(-15)">
            <ellipse cx="12" cy="50" rx="10" ry="45" fill="#F9D33A" stroke="#08371C" strokeWidth="2" />
            <line x1="12" y1="8" x2="12" y2="92" stroke="#E63956" strokeWidth="3" />
          </g>

          {/* Beach Ball */}
          <g transform="translate(170, 125)">
            <circle cx="15" cy="15" r="15" fill="#F9D33A" />
            <path d="M 15 0 C 7 5 7 25 15 30" fill="#E63956" />
            <path d="M 15 0 C 23 5 23 25 15 30" fill="#2B6CB0" />
          </g>
        </g>

        {/* Tall Palm Trees (Left Side) */}
        <g transform="translate(40, 260)">
          {/* Curved Trunk */}
          <path d="M 30 320 Q 10 180 50 60" stroke="#4A3B22" strokeWidth="16" fill="none" strokeLinecap="round" />
          <path d="M 30 320 Q 10 180 50 60" stroke="#F9D33A" strokeWidth="3" fill="none" strokeDasharray="10 10" />
          {/* Fronds */}
          <g transform="translate(50, 60)">
            <path d="M 0 0 Q -60 -40 -100 10 Q -50 -10 0 0" fill="#1C7C43" stroke="#F9D33A" strokeWidth="1.5" />
            <path d="M 0 0 Q -80 -10 -110 50 Q -60 10 0 0" fill="#156234" stroke="#F9D33A" strokeWidth="1.5" />
            <path d="M 0 0 Q -40 -70 20 -90 Q 0 -40 0 0" fill="#1C7C43" stroke="#F9D33A" strokeWidth="1.5" />
            <path d="M 0 0 Q 40 -70 80 -40 Q 30 -20 0 0" fill="#279B55" stroke="#F9D33A" strokeWidth="1.5" />
            <path d="M 0 0 Q 60 -20 90 30 Q 40 0 0 0" fill="#1C7C43" stroke="#F9D33A" strokeWidth="1.5" />
          </g>
        </g>

        {/* Ocean & Sunset Horizon (Bottom Center) */}
        <g transform="translate(380, 570)">
          {/* Radiant Sun */}
          <circle cx="150" cy="80" r="45" fill="#F9D33A" />
          {/* Sun Rays */}
          <g stroke="#F9D33A" strokeWidth="3">
            <line x1="150" y1="20" x2="150" y2="5" />
            <line x1="100" y1="35" x2="88" y2="23" />
            <line x1="200" y1="35" x2="212" y2="23" />
            <line x1="60" y1="80" x2="45" y2="80" />
            <line x1="240" y1="80" x2="255" y2="80" />
          </g>

          {/* Ocean Horizon & Waves */}
          <path d="M -80 80 Q 50 70 150 80 T 380 80 L 380 140 L -80 140 Z" fill="#0B522B" opacity="0.9" />
          <path d="M -80 95 Q 50 85 150 95 T 380 95" stroke="#F9D33A" strokeWidth="2" fill="none" opacity="0.7" />
          <path d="M -80 110 Q 50 100 150 110 T 380 110" stroke="#FFFFFF" strokeWidth="1.5" fill="none" opacity="0.4" />

          {/* Sailboat Silhouette */}
          <g transform="translate(60, 50)">
            <path d="M 0 25 L 30 25 L 24 35 L 6 35 Z" fill="#052713" />
            <path d="M 16 5 L 16 23 L 28 23 Z" fill="#FFFFFF" />
            <path d="M 14 8 L 14 23 L 4 23 Z" fill="#F9D33A" />
          </g>
        </g>

        {/* Pink Scooter on Beach (Bottom Right Beach) */}
        <g transform="translate(650, 600)">
          {/* Scooter Body */}
          <ellipse cx="50" cy="35" rx="35" ry="18" fill="#E63956" stroke="#F9D33A" strokeWidth="1.5" />
          {/* Wheels */}
          <circle cx="25" cy="48" r="14" fill="#1A202C" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="75" cy="48" r="14" fill="#1A202C" stroke="#FFFFFF" strokeWidth="3" />
          {/* Seat & Handlebars */}
          <rect x="35" y="16" width="30" height="8" rx="4" fill="#4A3B22" />
          <path d="M 70 25 L 80 5 L 72 5" stroke="#CBD5E0" strokeWidth="3" fill="none" />
          <circle cx="80" cy="5" r="5" fill="#F9D33A" />
        </g>

        {/* Standing Surfboard & Palm Fronds (Far Right Beach) */}
        <g transform="translate(840, 540)">
          <ellipse cx="30" cy="80" rx="12" ry="55" fill="#F9D33A" stroke="#08371C" strokeWidth="2" />
          <line x1="30" y1="28" x2="30" y2="132" stroke="#E63956" strokeWidth="3" />
        </g>

        {/* 12. BOTTOM BARCODE AREA */}
        <g transform="translate(895, 610)">
          {/* White Barcode Box */}
          <rect x="0" y="0" width="220" height="100" rx="14" fill="#FFFFFF" stroke="#08371C" strokeWidth="2" />

          {/* Barcode Lines */}
          <g transform="translate(20, 15)" fill="#000000">
            <rect x="0" y="0" width="4" height="50" />
            <rect x="6" y="0" width="2" height="50" />
            <rect x="11" y="0" width="6" height="50" />
            <rect x="20" y="0" width="2" height="50" />
            <rect x="25" y="0" width="4" height="50" />
            <rect x="32" y="0" width="8" height="50" />
            <rect x="43" y="0" width="2" height="50" />
            <rect x="48" y="0" width="5" height="50" />
            <rect x="56" y="0" width="2" height="50" />
            <rect x="61" y="0" width="7" height="50" />
            <rect x="71" y="0" width="3" height="50" />
            <rect x="77" y="0" width="2" height="50" />
            <rect x="82" y="0" width="6" height="50" />
            <rect x="91" y="0" width="2" height="50" />
            <rect x="96" y="0" width="4" height="50" />
            <rect x="103" y="0" width="8" height="50" />
            <rect x="114" y="0" width="2" height="50" />
            <rect x="119" y="0" width="5" height="50" />
            <rect x="127" y="0" width="3" height="50" />
            <rect x="133" y="0" width="6" height="50" />
            <rect x="142" y="0" width="2" height="50" />
            <rect x="147" y="0" width="4" height="50" />
            <rect x="154" y="0" width="8" height="50" />
            <rect x="165" y="0" width="2" height="50" />
            <rect x="170" y="0" width="5" height="50" />
            <rect x="178" y="0" width="2" height="50" />
          </g>

          {/* Barcode Text */}
          <text x="110" y="82" textAnchor="middle" fill="#08371C" fontSize="14" fontWeight="900" letterSpacing="4">
            ✦ HHGOA2026 ✦
          </text>
        </g>

        {/* 13. HASHTAGS BOTTOM PILL BAR */}
        <g transform="translate(185, 715)">
          <rect x="0" y="0" width="690" height="42" rx="21" fill="#062E17" stroke="#F9D33A" strokeWidth="2" />
          <text x="345" y="26" textAnchor="middle" fill="#F9D33A" fontSize="15" fontWeight="900" letterSpacing="2">
            #FrameInGoa  ✦  #HHGoa2026  ✦  #HackerHouseGoa  ✦  #BuildShipBelong
          </text>
        </g>
      </svg>
    </div>
  );
};

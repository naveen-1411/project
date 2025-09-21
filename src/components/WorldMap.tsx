import React from 'react';

export default function WorldMap() {
  return (
    <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden">
      <svg
        viewBox="0 0 1200 600"
        className="w-full h-full object-cover"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* World map created with dots */}
        <defs>
          <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="10" cy="10" r="1" fill="currentColor" className="text-red-500" />
          </pattern>
        </defs>
        
        {/* North America */}
        <path
          d="M150 120 L280 110 L320 140 L350 180 L320 220 L280 240 L200 250 L150 220 Z"
          fill="url(#dots)"
        />
        
        {/* South America */}
        <path
          d="M250 280 L300 270 L320 320 L310 400 L280 450 L250 440 L230 380 L240 320 Z"
          fill="url(#dots)"
        />
        
        {/* Europe */}
        <path
          d="M480 100 L550 95 L580 120 L570 160 L540 180 L480 170 L460 140 Z"
          fill="url(#dots)"
        />
        
        {/* Africa */}
        <path
          d="M480 200 L550 190 L580 240 L570 320 L540 380 L500 400 L460 380 L450 320 L460 260 Z"
          fill="url(#dots)"
        />
        
        {/* Asia */}
        <path
          d="M600 80 L800 70 L900 100 L950 140 L920 200 L880 240 L800 250 L700 240 L650 200 L620 160 Z"
          fill="url(#dots)"
        />
        
        {/* Australia */}
        <path
          d="M800 350 L900 340 L950 370 L940 400 L900 420 L820 410 L800 380 Z"
          fill="url(#dots)"
        />
        
        {/* Static decorative dots */}
        <circle cx="100" cy="500" r="1" fill="currentColor" className="text-red-500" opacity="0.6" />
        <circle cx="300" cy="420" r="1" fill="currentColor" className="text-red-500" opacity="0.4" />
        <circle cx="950" cy="520" r="1" fill="currentColor" className="text-red-500" opacity="0.5" />
      </svg>
    </div>
  );
}
import React from 'react';

interface EmblemProps {
  variant?: 'light' | 'dark' | 'red';
  className?: string;
}

/**
 * Original script-style emblem inspired by Candies Bandra's iconic red awning signage
 * and lush botanical planters.
 */
export function CandiesEmblem({ variant = 'light', className = 'h-12 w-auto' }: EmblemProps) {
  const strokeColor =
    variant === 'light' ? '#F2F2F2' : variant === 'red' ? '#FC3845' : '#67242B';
  const fillAccent = variant === 'light' ? '#FC3845' : '#FC3845';
  const textColor =
    variant === 'light' ? '#F2F2F2' : variant === 'red' ? '#FC3845' : '#67242B';

  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg
        viewBox="0 0 118 68"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto overflow-visible"
        aria-hidden="true"
      >
        {/* Scalloped cafe awning canopy */}
        <path
          d="M16 18 L24 7 H94 L102 18"
          stroke={strokeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 18 C16 23 26 23 26 18 C26 23 37 23 37 18 C37 23 48 23 48 18 C48 23 59 23 59 18 C59 23 70 23 70 18 C70 23 81 23 81 18 C81 23 92 23 92 18 C92 23 102 23 102 18"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        {/* Tiny botanical leaves tucking under the awning */}
        <path
          d="M22 48 C15 44 13 37 17 33 C22 36 24 41 22 48 Z"
          stroke={fillAccent}
          strokeWidth="1.4"
        />
        <path
          d="M96 48 C103 44 105 37 101 33 C96 36 94 41 96 48 Z"
          stroke={fillAccent}
          strokeWidth="1.4"
        />
        {/* Script wordmark */}
        <text
          x="59"
          y="47"
          textAnchor="middle"
          fill={textColor}
          style={{
            fontFamily: 'var(--font-pacifico), cursive',
            fontSize: '24px',
            letterSpacing: '0.01em',
          }}
        >
          Candies
        </text>
        {/* Tiny Bandra underline swoosh */}
        <path
          d="M36 56 Q59 62 82 54"
          stroke={fillAccent}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

interface SketchProps {
  className?: string;
  color?: string;
}

/** Playful hand-drawn frosted cupcake sketch */
export function CupcakeSketch({ className = 'w-20 h-20', color = '#E8D538' }: SketchProps) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      {/* Cherry / topper */}
      <circle cx="49" cy="17" r="6" stroke={color} strokeWidth="2.8" />
      <path d="M51 11 C53 6 58 5 61 7" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      {/* Swirl frosting */}
      <path
        d="M24 52 C20 42 30 34 38 35 C34 26 48 21 57 26 C66 25 75 34 71 44 C78 46 77 54 68 55 H28 C21 55 20 53 24 52 Z"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M34 45 C42 42 54 42 63 46" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      {/* Fluted wrapper */}
      <path
        d="M27 55 L34 83 C35 85 38 86 48 86 C58 86 61 85 62 83 L69 55"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M39 56 L42 84 M57 56 L54 84 M48 56 V85" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Playful hand-drawn flaky quiche slice sketch */
export function QuicheSliceSketch({ className = 'w-24 h-16', color = '#E8D538' }: SketchProps) {
  return (
    <svg viewBox="0 0 112 72" fill="none" className={className} aria-hidden="true">
      {/* Top triangle wedge */}
      <path
        d="M14 40 L84 14 C94 22 98 32 96 42 L14 40 Z"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Side filling thickness */}
      <path
        d="M14 40 L16 54 L94 56 L96 42"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Crimped crust rim */}
      <path
        d="M84 14 C90 12 99 20 100 32 C101 41 99 52 94 56"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Little mushroom & herb flecks */}
      <circle cx="48" cy="34" r="3" stroke={color} strokeWidth="2.2" />
      <circle cx="67" cy="29" r="3.5" stroke={color} strokeWidth="2.2" />
      <path d="M34 47 H78" stroke={color} strokeWidth="2" strokeLinecap="round" strokeDasharray="5 6" />
    </svg>
  );
}

/** Hand-drawn triple-decker club sandwich sketch */
export function ClubSandwichSketch({ className = 'w-24 h-20', color = '#FC3845' }: SketchProps) {
  return (
    <svg viewBox="0 0 104 88" fill="none" className={className} aria-hidden="true">
      {/* Olive toothpick */}
      <path d="M52 10 V28" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="52" cy="13" r="4.5" stroke={color} strokeWidth="2.5" />
      {/* Top bread slice */}
      <path
        d="M18 38 L52 24 L86 38 L52 50 Z"
        stroke={color}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Wavy lettuce & filling */}
      <path
        d="M18 46 C26 52 34 44 42 50 C50 56 58 48 66 53 C74 58 80 48 86 46"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Middle bread & bottom crust */}
      <path
        d="M18 55 L52 66 L86 55"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18 65 L52 77 L86 65"
        stroke={color}
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn tropical Bandra fern / botanical planter leaf */
export function BotanicalLeafSketch({ className = 'w-20 h-20', color = '#E8D538' }: SketchProps) {
  return (
    <svg viewBox="0 0 92 92" fill="none" className={className} aria-hidden="true">
      <path
        d="M18 76 C34 56 54 34 76 16"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M36 58 C24 54 20 43 26 37 C34 38 40 46 39 55"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M49 44 C38 38 35 26 42 21 C50 23 55 31 53 40"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M46 53 C56 59 68 57 71 49 C66 42 56 42 48 48"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M59 38 C69 41 79 37 80 29 C74 24 65 26 60 33"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Hand-drawn tall cold coffee cup with straw */
export function IcedCoffeeSketch({ className = 'w-16 h-20', color = '#FC3845' }: SketchProps) {
  return (
    <svg viewBox="0 0 76 96" fill="none" className={className} aria-hidden="true">
      {/* Bent straw */}
      <path d="M44 30 L50 10 L62 8" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {/* Dome lid */}
      <path d="M18 36 C20 20 56 20 58 36" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M14 36 H62" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
      {/* Cup body */}
      <path d="M18 36 L25 84 H51 L58 36" stroke={color} strokeWidth="2.8" strokeLinejoin="round" />
      {/* Ice cubes */}
      <rect x="29" y="48" width="10" height="10" rx="2" transform="rotate(-10 29 48)" stroke={color} strokeWidth="2.2" />
      <rect x="40" y="59" width="9" height="9" rx="2" transform="rotate(12 40 59)" stroke={color} strokeWidth="2.2" />
    </svg>
  );
}

/** Hand-drawn warm plate doodle for warm bites category */
export function WarmPlateSketch({ className = 'w-14 h-12', color = '#FC3845' }: SketchProps) {
  return (
    <svg viewBox="0 0 80 60" fill="none" className={className} aria-hidden="true">
      <path d="M28 10 C26 16 32 18 30 24" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M40 8 C38 14 44 16 42 22" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M52 10 C50 16 56 18 54 24" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M14 38 C18 26 62 26 66 38" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M8 42 H72 C68 50 12 50 8 42 Z" stroke={color} strokeWidth="2.4" strokeLinejoin="round" />
    </svg>
  );
}

/** Delicate hand-drawn botanical corner flourish matching rumbekeplatse.be's red CTA banner */
export function CornerFlourish({
  position,
  color = '#67242B',
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  color?: string;
}) {
  const rotationClass =
    position === 'tl'
      ? ''
      : position === 'tr'
        ? 'scale-x-[-1]'
        : position === 'bl'
          ? 'scale-y-[-1]'
          : 'scale-[-1]';

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={`w-16 h-16 md:w-20 md:h-20 pointer-events-none select-none ${rotationClass}`}
      aria-hidden="true"
    >
      {/* Double L-frame lines */}
      <path d="M8 86 V8 H86" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M14 74 V14 H74" stroke={color} strokeWidth="1" strokeLinecap="round" opacity="0.65" />
      {/* Botanical fan petals radiating from corner */}
      <path
        d="M14 14 C24 14 34 22 40 34 C28 32 18 24 14 14 Z"
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M14 14 C32 10 48 16 58 26"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M14 14 C10 32 16 48 26 58"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M24 38 C32 42 38 48 42 56"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M38 24 C42 32 48 38 56 42"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="24" cy="24" r="1.8" fill={color} />
      <circle cx="48" cy="18" r="1.4" fill={color} />
      <circle cx="18" cy="48" r="1.4" fill={color} />
    </svg>
  );
}

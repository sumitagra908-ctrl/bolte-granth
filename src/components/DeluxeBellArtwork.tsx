interface DeluxeBellArtworkProps {
  title: string;
}

export function DeluxeBellArtwork({ title }: DeluxeBellArtworkProps) {
  return (
    <div
      role="img"
      aria-label={title}
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#F5EFE2] via-[#EFE5D1] to-[#E6D7BE]"
    >
      {/* Subtle architectural stone shadow plane */}
      <div
        className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-b from-[#E0D2B8]/80 to-[#D8C7A8]"
        aria-hidden="true"
      />

      <svg
        viewBox="0 0 400 300"
        className="relative z-10 h-full w-full p-4"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Ground shadow */}
        <ellipse cx="200" cy="235" rx="112" ry="14" fill="#6A1B1A" fillOpacity="0.16" />

        {/* Wooden / Maroon Console Body */}
        <rect
          x="96"
          y="78"
          width="208"
          height="148"
          rx="18"
          fill="#6A1B1A"
          stroke="#D4AF37"
          strokeWidth="3.5"
        />
        {/* Inner brass bevel */}
        <rect
          x="106"
          y="88"
          width="188"
          height="128"
          rx="12"
          fill="#551413"
          stroke="#D4AF37"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />

        {/* Dual Speaker Grilles */}
        <circle cx="152" cy="152" r="34" fill="#3B0D0C" stroke="#D4AF37" strokeWidth="2.5" />
        <circle cx="152" cy="152" r="26" stroke="#D4AF37" strokeOpacity="0.45" strokeDasharray="3 4" strokeWidth="2" />
        <circle cx="152" cy="152" r="14" fill="#D4AF37" fillOpacity="0.2" stroke="#D4AF37" strokeWidth="1.5" />
        <circle cx="152" cy="152" r="5" fill="#D4AF37" />

        <circle cx="248" cy="152" r="34" fill="#3B0D0C" stroke="#D4AF37" strokeWidth="2.5" />
        <circle cx="248" cy="152" r="26" stroke="#D4AF37" strokeOpacity="0.45" strokeDasharray="3 4" strokeWidth="2" />
        <circle cx="248" cy="152" r="14" fill="#D4AF37" fillOpacity="0.2" stroke="#D4AF37" strokeWidth="1.5" />
        <circle cx="248" cy="152" r="5" fill="#D4AF37" />

        {/* Central Engraved Temple Bell Motif */}
        <path
          d="M200 100 C197 100 195 102 195 105 V111 C186 114 182 124 182 135 V142 L176 149 H224 L218 142 V135 C218 124 214 114 205 111 V105 C205 102 203 100 200 100 Z"
          fill="#D4AF37"
        />
        <circle cx="200" cy="152" r="4.5" fill="#F3E5B5" />

        {/* Brass Control Knobs at Bottom Center */}
        <circle cx="182" cy="196" r="8" fill="#E65100" stroke="#F3E5B5" strokeWidth="1.5" />
        <circle cx="200" cy="196" r="10.5" fill="#D4AF37" stroke="#FFFDF7" strokeWidth="1.5" />
        <circle cx="218" cy="196" r="8" fill="#D4AF37" fillOpacity="0.85" stroke="#F3E5B5" strokeWidth="1.5" />

        {/* Brass Base Feet */}
        <rect x="118" y="226" width="24" height="7" rx="3" fill="#B58E25" />
        <rect x="258" y="226" width="24" height="7" rx="3" fill="#B58E25" />

        {/* Subtle warm light ray crest */}
        <path
          d="M170 62 Q200 44 230 62"
          stroke="#D4AF37"
          strokeOpacity="0.65"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="200" cy="54" r="3" fill="#E65100" />
      </svg>
    </div>
  );
}

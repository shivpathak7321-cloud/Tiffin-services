interface BrandMarkProps {
  className?: string;
}

/**
 * Refined Three Hearts Kitchen emblem echoing the real printed tiffin poster:
 * minimal chef-hat / dabba arch, subtle fork-and-spoon motif, and the three
 * signature hearts — Care (Terracotta), Taste (Turmeric Gold), Hygiene (Sage).
 */
export function BrandMark({ className = 'w-9 h-9' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="44" height="44" rx="13" fill="#F4E4C1" fillOpacity="0.52" />
      <rect
        x="0.75"
        y="0.75"
        width="42.5"
        height="42.5"
        rx="12.25"
        stroke="#E4D4B5"
        strokeWidth="1.2"
      />
      {/* Graceful dabba lid / chef toque arch */}
      <path
        d="M12.5 22.5C12.5 17.2533 16.7533 13 22 13C27.2467 13 31.5 17.2533 31.5 22.5"
        stroke="#222530"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path d="M10 22.5H34" stroke="#222530" strokeWidth="1.65" strokeLinecap="round" />
      <circle cx="22" cy="10.4" r="1.5" fill="#C8563E" />
      {/* Tiny steam wisps hinting freshly cooked warmth */}
      <path d="M18.2 9.2L17.4 7.8" stroke="#D6A146" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
      <path d="M25.8 9.2L26.6 7.8" stroke="#3F695C" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
      {/* Three signature hearts: Care · Taste · Hygiene */}
      <path
        d="M14.7 32.8C14.7 32.8 11 30.2 11 27.7C11 26.4 12 25.5 13.1 25.5C13.8 25.5 14.3 25.8 14.7 26.4C15.1 25.8 15.6 25.5 16.3 25.5C17.4 25.5 18.4 26.4 18.4 27.7C18.4 30.2 14.7 32.8 14.7 32.8Z"
        fill="#C8563E"
      />
      <path
        d="M22 33.6C22 33.6 17.9 30.7 17.9 28C17.9 26.5 19 25.5 20.3 25.5C21.1 25.5 21.6 25.9 22 26.5C22.4 25.9 22.9 25.5 23.7 25.5C25 25.5 26.1 26.5 26.1 28C26.1 30.7 22 33.6 22 33.6Z"
        fill="#D6A146"
      />
      <path
        d="M29.3 32.8C29.3 32.8 25.6 30.2 25.6 27.7C25.6 26.4 26.6 25.5 27.7 25.5C28.4 25.5 28.9 25.8 29.3 26.4C29.7 25.8 30.2 25.5 30.9 25.5C32 25.5 33 26.4 33 27.7C33 30.2 29.3 32.8 29.3 32.8Z"
        fill="#3F695C"
      />
    </svg>
  );
}

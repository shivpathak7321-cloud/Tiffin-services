interface BrandMarkProps {
  className?: string;
}

/**
 * Minimal Three Hearts Kitchen emblem inspired by the real tiffin poster:
 * a soft chef-hat / dabba arch with three hearts representing Hygiene, Taste & Care.
 */
export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle rounded cream frame */}
      <rect width="40" height="40" rx="12" fill="#F4E4C1" fillOpacity="0.48" />
      {/* Minimal tiffin / chef lid arch */}
      <path
        d="M11 21C11 16.0294 15.0294 12 20 12C24.9706 12 29 16.0294 29 21"
        stroke="#262936"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M9 21H31" stroke="#262936" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="20" cy="10" r="1.4" fill="#D96B52" />
      {/* Three Hearts: Blush Terracotta (Care), Butter Gold (Taste), Sage Green (Hygiene) */}
      <path
        d="M13.5 30.2C13.5 30.2 10.2 27.9 10.2 25.7C10.2 24.5 11.1 23.7 12.1 23.7C12.7 23.7 13.2 24 13.5 24.5C13.8 24 14.3 23.7 14.9 23.7C15.9 23.7 16.8 24.5 16.8 25.7C16.8 27.9 13.5 30.2 13.5 30.2Z"
        fill="#D96B52"
      />
      <path
        d="M20 30.9C20 30.9 16.4 28.4 16.4 26C16.4 24.7 17.4 23.8 18.5 23.8C19.2 23.8 19.7 24.2 20 24.7C20.3 24.2 20.8 23.8 21.5 23.8C22.6 23.8 23.6 24.7 23.6 26C23.6 28.4 20 30.9 20 30.9Z"
        fill="#D6A146"
      />
      <path
        d="M26.5 30.2C26.5 30.2 23.2 27.9 23.2 25.7C23.2 24.5 24.1 23.7 25.1 23.7C25.7 23.7 26.2 24 26.5 24.5C26.8 24 27.3 23.7 27.9 23.7C28.9 23.7 29.8 24.5 29.8 25.7C29.8 27.9 26.5 30.2 26.5 30.2Z"
        fill="#4F776B"
      />
    </svg>
  );
}

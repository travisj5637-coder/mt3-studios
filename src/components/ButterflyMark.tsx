export default function ButterflyMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Left upper wing */}
      <path
        d="M30 32C22 20 10 12 6 18c-3.5 5 1 16 8 20 5 3 11 3 16 1"
        stroke="#22d3ee"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Left lower wing */}
      <path
        d="M30 38c-6 3-14 8-15 14-0.8 5 5 7 10 4 4.5-2.5 6.5-8 6-12"
        stroke="#f472b6"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Right upper wing */}
      <path
        d="M34 32c8-12 20-20 24-14 3.5 5-1 16-8 20-5 3-11 3-16 1"
        stroke="#f472b6"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Right lower wing */}
      <path
        d="M34 38c6 3 14 8 15 14 0.8 5-5 7-10 4-4.5-2.5-6.5-8-6-12"
        stroke="#34d399"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Body */}
      <path d="M32 24v24" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
      {/* Antennae */}
      <path
        d="M32 24c-1.5-4-4.5-7-8-8M32 24c1.5-4 4.5-7 8-8"
        stroke="#e2e8f0"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Antenna tips */}
      <circle cx="23" cy="15" r="1.8" fill="#22d3ee" />
      <circle cx="41" cy="15" r="1.8" fill="#34d399" />
    </svg>
  );
}
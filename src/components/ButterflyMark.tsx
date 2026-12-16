export default function ButterflyMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      {/* Left wings */}
      <path
        d="M32 34C26 24 14 14 8 18c-5 3.5-3 14 3 19 5 4 14 5 21 1"
        stroke="#22d3ee"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M32 40c-6 2-16 6-18 12-1.6 5 4 8 10 6 5.5-1.8 9-7 10-12"
        stroke="#f472b6"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Right wings */}
      <path
        d="M32 34c6-10 18-20 24-16 5 3.5 3 14-3 19-5 4-14 5-21 1"
        stroke="#34d399"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M32 40c6 2 16 6 18 12 1.6 5-4 8-10 6-5.5-1.8-9-7-10-12"
        stroke="#22d3ee"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Body */}
      <path d="M32 26v22" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
      {/* Antennae */}
      <path
        d="M32 26c-2-4-5-6-8-7M32 26c2-4 5-6 8-7"
        stroke="#e2e8f0"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
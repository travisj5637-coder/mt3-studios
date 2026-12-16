/**
 * Teal smoke/fire backdrop rendered with an animated SVG turbulence filter,
 * tinted to match the sound-wave colors (#05AD98 / #4AE5C0).
 */
export default function SmokeFire({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <svg className="h-full w-full" preserveAspectRatio="none">
        <defs>
          {/* Turbulent noise -> tinted teal, alpha driven by the noise itself */}
          <filter id="tealSmoke" x="-20%" y="-60%" width="140%" height="220%">
            <feTurbulence type="fractalNoise" baseFrequency="0.008 0.022" numOctaves="4" seed="7" result="noise">
              <animate
                attributeName="baseFrequency"
                dur="14s"
                values="0.008 0.022;0.012 0.03;0.008 0.022"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0.02
                      0 0 0 0 0.68
                      0 0 0 0 0.60
                      1.1 0 0 0 -0.45"
            />
            <feGaussianBlur stdDeviation="6" />
          </filter>
          {/* Brighter, hotter inner wisps */}
          <filter id="tealFire" x="-20%" y="-60%" width="140%" height="220%">
            <feTurbulence type="turbulence" baseFrequency="0.015 0.04" numOctaves="2" seed="3" result="noise">
              <animate
                attributeName="baseFrequency"
                dur="9s"
                values="0.015 0.04;0.02 0.055;0.015 0.04"
                repeatCount="indefinite"
              />
            </feTurbulence>
            <feColorMatrix
              in="noise"
              type="matrix"
              values="0 0 0 0 0.29
                      0 0 0 0 0.90
                      0 0 0 0 0.75
                      0.9 0 0 0 -0.5"
            />
            <feGaussianBlur stdDeviation="3" />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#tealSmoke)" opacity="0.5" />
        <rect width="100%" height="100%" filter="url(#tealFire)" opacity="0.35" />
      </svg>
      {/* Fade the smoke out at the top and bottom edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, hsl(0 0% 63%) 0%, transparent 30%, transparent 70%, hsl(0 0% 63%) 100%)",
        }}
      />
    </div>
  );
}
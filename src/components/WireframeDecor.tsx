export default function WireframeDecor() {
  return (
    <svg
      className="pointer-events-none absolute right-0 top-1/2 z-0 hidden h-[500px] w-[400px] -translate-y-1/2 opacity-25 lg:block"
      viewBox="0 0 400 500"
      fill="none"
      aria-hidden="true"
    >
      <ellipse
        cx="200"
        cy="250"
        rx="180"
        ry="220"
        stroke="#a67c35"
        strokeWidth="0.5"
      />

      <ellipse
        cx="200"
        cy="250"
        rx="140"
        ry="170"
        stroke="#a67c35"
        strokeWidth="0.5"
      />

      <ellipse
        cx="200"
        cy="250"
        rx="100"
        ry="120"
        stroke="#a67c35"
        strokeWidth="0.5"
      />

      <path
        d="M20 250 Q200 100 380 250 Q200 400 20 250"
        stroke="#a67c35"
        strokeWidth="0.5"
        fill="none"
      />

      <path
        d="M20 200 Q200 350 380 200"
        stroke="#a67c35"
        strokeWidth="0.5"
        fill="none"
      />

      <path
        d="M20 300 Q200 150 380 300"
        stroke="#a67c35"
        strokeWidth="0.5"
        fill="none"
      />

      <line
        x1="200"
        y1="30"
        x2="200"
        y2="470"
        stroke="#a67c35"
        strokeWidth="0.5"
      />

      <line
        x1="50"
        y1="250"
        x2="350"
        y2="250"
        stroke="#a67c35"
        strokeWidth="0.5"
      />
    </svg>
  );
}

export function WireframeGlobe() {
  return (
    <svg
      className="h-24 w-24 text-gold opacity-50"
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="50"
        cy="50"
        r="45"
        stroke="currentColor"
        strokeWidth="0.8"
      />

      <ellipse
        cx="50"
        cy="50"
        rx="45"
        ry="18"
        stroke="currentColor"
        strokeWidth="0.8"
      />

      <ellipse
        cx="50"
        cy="50"
        rx="18"
        ry="45"
        stroke="currentColor"
        strokeWidth="0.8"
      />

      <line
        x1="5"
        y1="50"
        x2="95"
        y2="50"
        stroke="currentColor"
        strokeWidth="0.8"
      />

      <path
        d="M50 5 Q75 50 50 95 Q25 50 50 5"
        stroke="currentColor"
        strokeWidth="0.8"
        fill="none"
      />
    </svg>
  );
}
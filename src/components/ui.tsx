import type { ReactNode, SVGProps } from "react";
import { flagUrl } from "@/lib/data";

export function Logo({
  className = "",
  gradientId = "express-logo-swoosh",
}: {
  className?: string;
  gradientId?: string;
}) {
  return (
    <svg
      viewBox="0.619 0.579 56.883 26.204"
      aria-label="Atlys"
      role="img"
      className={className}
    >
      <path
        fill="currentColor"
        d="m51.183 9.416 3.536-3.52h1.569c.247 0 .497-.055.73-.163l.152-.08a.564.564 0 0 0 .332-.517.56.56 0 0 0-.323-.513l-.17-.088a1.73 1.73 0 0 0-.721-.159h-1.569L51.184.856A.95.95 0 0 0 50.51.58h-.448a.19.19 0 0 0-.16.292l2.304 3.579c-.577.035-1.06.083-1.645.142l-.601.06-.883-1.33a.192.192 0 0 0-.16-.085h-.38a.192.192 0 0 0-.187.23l.372 1.669-.372 1.668a.19.19 0 0 0 .186.23h.382a.19.19 0 0 0 .159-.085l.881-1.33.603.061c.586.059 1.067.106 1.644.142L49.902 9.4a.19.19 0 0 0 .16.292h.447a.948.948 0 0 0 .674-.277ZM4.566 21.368c1.573 0 2.847-.692 3.596-1.666h.075l.2 1.384h2.771c-.124-.769-.174-1.87-.174-2.999v-4.512c0-2.717-1.124-5.255-5.02-5.255-1.923 0-3.496.539-4.395 1.103l.6 2.05c.823-.538 2.072-.923 3.27-.923 2.148 0 2.473 1.36 2.473 2.18v.205C3.467 12.909.745 14.498.745 17.65c0 1.897 1.373 3.717 3.82 3.717Zm.974-2.255c-.974 0-1.749-.564-1.749-1.795 0-1.897 2.073-2.384 4.246-2.333v1.718c0 .205-.025.461-.1.692-.275.897-1.174 1.718-2.397 1.718Zm12.71 2.23c.975 0 1.774-.128 2.223-.308l-.05-2.41a4.428 4.428 0 0 1-1.198.154c-1.174 0-1.574-.794-1.574-2.307v-5.511h2.922V8.602h-2.922V5.04l-2.996.743v2.82h-1.748v2.359h1.748v5.87c0 1.64.3 2.769.949 3.486.574.641 1.523 1.026 2.647 1.026Zm7.742-.257v-18.2h-3.096v18.2h3.096Zm3.522 5.666c.774-.103 2.022-.513 3.221-1.615 1.449-1.282 2.572-3.358 4.245-8.024l3.047-8.51h-3.296l-1.898 6.664c-.225.82-.45 1.744-.65 2.461h-.074a36.306 36.306 0 0 0-.675-2.435l-2.197-6.69h-3.372L32.31 20.06c.15.308.175.487.175.615 0 .154-.075.334-.2.564-.424.846-1.098 1.59-1.673 1.974-.624.462-1.273.744-1.798.872l.7 2.666Zm14.933-5.41c3.222 0 4.945-1.64 4.945-3.896-.025-1.845-1.049-2.999-3.246-3.82-1.549-.563-2.123-.948-2.123-1.742 0-.77.6-1.308 1.698-1.308 1.074 0 2.048.41 2.572.718l.6-2.23c-.7-.385-1.873-.744-3.222-.744-2.822 0-4.595 1.718-4.595 3.922-.025 1.462.974 2.795 3.346 3.64 1.499.539 1.998.975 1.998 1.82 0 .821-.6 1.385-1.948 1.385-1.098 0-2.422-.462-3.121-.897l-.6 2.281c.9.513 2.223.872 3.696.872Z"
      />
      <path
        d="M47.743 5.984V4.56H27.21v1.424h20.533Z"
        fill={`url(#${gradientId})`}
      />
      <defs>
        <linearGradient
          id={gradientId}
          gradientUnits="userSpaceOnUse"
          x1="63.576"
          x2="27.21"
          y1="5.272"
          y2="5.272"
        >
          <stop stopColor="#B165FD" />
          <stop offset="1" stopColor="#5057EA" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function Flag({
  code,
  className = "size-5",
}: {
  code: string;
  className?: string;
}) {
  return (
    <span
      className={`relative shrink-0 overflow-hidden rounded-full bg-[#E5E5EA] ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={flagUrl(code)}
        alt=""
        loading="lazy"
        className="absolute inset-y-0 left-1/2 h-full w-auto max-w-none -translate-x-1/2"
      />
    </span>
  );
}

type IconProps = SVGProps<SVGSVGElement>;

const base = (p: IconProps) => ({
  width: 16,
  height: 16,
  viewBox: "0 0 16 16",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...p,
});

export const ChevronDown = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m4 6 4 4 4-4" />
  </svg>
);
export const ArrowRight = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
);
export const ChevronRight = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m6 4 4 4-4 4" />
  </svg>
);
export const Menu = (p: IconProps) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <path d="M2.5 5h11M2.5 8h11M2.5 11h11" />
  </svg>
);
export const Close = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m4 4 8 8M12 4l-8 8" />
  </svg>
);
export const Check = (p: IconProps) => (
  <svg {...base(p)}>
    <path d="m3.5 8.5 3 3 6-7" />
  </svg>
);
export const Search = (p: IconProps) => (
  <svg {...base(p)}>
    <circle cx="7" cy="7" r="4.5" />
    <path d="m10.5 10.5 3 3" />
  </svg>
);
export const Video = (p: IconProps) => (
  <svg {...base({ width: 18, height: 18, ...p })}>
    <rect x="1.5" y="3.5" width="9.5" height="9" rx="2.2" />
    <path d="m11 6.8 2.7-1.9c.4-.3.8 0 .8.4v5.4c0 .4-.4.7-.8.4L11 9.2" />
  </svg>
);
export const MapPin = (p: IconProps) => (
  <svg {...base({ width: 20, height: 20, viewBox: "0 0 16 16", ...p })}>
    <path d="M8 14.2s4.5-3.9 4.5-7.4A4.5 4.5 0 0 0 3.5 6.8c0 3.5 4.5 7.4 4.5 7.4Z" />
    <circle cx="8" cy="6.6" r="1.7" />
  </svg>
);
export const Upload = (p: IconProps) => (
  <svg {...base({ width: 20, height: 20, ...p })}>
    <path d="M8 10.5V2.8M4.9 5.6 8 2.5l3.1 3.1" />
    <path d="M2.5 10v2a1.5 1.5 0 0 0 1.5 1.5h8a1.5 1.5 0 0 0 1.5-1.5v-2" />
  </svg>
);
export const Radar = (p: IconProps) => (
  <svg {...base({ width: 20, height: 20, ...p })}>
    <circle cx="8" cy="8" r="6" />
    <circle cx="8" cy="8" r="2.8" />
    <path d="M8 8 12 4" />
  </svg>
);
export const Clock = (p: IconProps) => (
  <svg {...base({ width: 20, height: 20, ...p })}>
    <circle cx="8" cy="8" r="6" />
    <path d="M8 4.6V8l2.2 1.4" />
  </svg>
);
export const Refresh = (p: IconProps) => (
  <svg {...base({ width: 20, height: 20, ...p })}>
    <path d="M13.3 6.2A5.5 5.5 0 0 0 3.2 5M2.7 9.8A5.5 5.5 0 0 0 12.8 11" />
    <path d="M13.5 2.5v3.7h-3.7M2.5 13.5V9.8h3.7" />
  </svg>
);
export const Tag = (p: IconProps) => (
  <svg {...base({ width: 20, height: 20, ...p })}>
    <path d="M8.6 2H13a1 1 0 0 1 1 1v4.4a1 1 0 0 1-.3.7l-5.6 5.6a1 1 0 0 1-1.4 0L2.3 9.3a1 1 0 0 1 0-1.4L7.9 2.3a1 1 0 0 1 .7-.3Z" />
    <circle cx="11" cy="5" r=".8" fill="currentColor" />
  </svg>
);
export const Plane = (p: IconProps) => (
  <svg {...base({ width: 20, height: 20, ...p })}>
    <path d="m2 9 12-6-3 11-3-4.5L2 9Z" />
  </svg>
);

export function TrustStar({ className = "size-4 lg:size-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden>
      <rect width="16" height="16" rx="2" fill="#00B67A" />
      <path
        fill="#fff"
        d="m8 2.9 1.4 3.2 3.4.2-2.6 2.2.9 3.4L8 9.9l-3.1 1.9.9-3.4L3.2 6.3l3.4-.2L8 2.9Z"
      />
    </svg>
  );
}

export function Section({
  id,
  className = "",
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={className}>
      {children}
    </section>
  );
}

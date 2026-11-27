"use client";

import { useId, type SVGProps } from "react";

type MarkProps = SVGProps<SVGSVGElement> & { size?: number };

/** Oracle-style oval mark — NetSuite identity cue */
export function NetSuiteMark({ size = 24, className, ...rest }: MarkProps) {
  const uid = useId().replace(/:/g, "");
  const g = `ns-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      {...rest}
    >
      <defs>
        <linearGradient id={g} x1="4" y1="6" x2="28" y2="26" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60A5FA" />
          <stop offset="1" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <rect
        x="3.5"
        y="8"
        width="25"
        height="16"
        rx="8"
        stroke={`url(#${g})`}
        strokeWidth="2.2"
      />
      <rect
        x="8"
        y="12.25"
        width="16"
        height="7.5"
        rx="3.75"
        fill={`url(#${g})`}
        opacity="0.22"
      />
      <path
        d="M10.2 16h11.6"
        stroke={`url(#${g})`}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="12.2" cy="16" r="1.15" fill="#93C5FD" />
      <circle cx="16" cy="16" r="1.15" fill="#A5B4FC" />
      <circle cx="19.8" cy="16" r="1.15" fill="#818CF8" />
    </svg>
  );
}

/** Odoo-style linked nodes mark */
export function OdooMark({ size = 24, className, ...rest }: MarkProps) {
  const uid = useId().replace(/:/g, "");
  const g = `od-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      {...rest}
    >
      <defs>
        <linearGradient id={g} x1="2" y1="8" x2="30" y2="24" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="0.55" stopColor="#3B82F6" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <path
        d="M7 16h4.2M13.8 16H18M20.8 16H25"
        stroke={`url(#${g})`}
        strokeWidth="1.7"
        strokeLinecap="round"
        opacity="0.85"
      />
      <circle cx="5.5" cy="16" r="3.1" stroke={`url(#${g})`} strokeWidth="1.8" />
      <circle cx="12" cy="16" r="3.1" stroke={`url(#${g})`} strokeWidth="1.8" />
      <circle cx="19.2" cy="16" r="3.1" stroke={`url(#${g})`} strokeWidth="1.8" />
      <circle cx="26.5" cy="16" r="3.1" stroke={`url(#${g})`} strokeWidth="1.8" />
      <circle cx="5.5" cy="16" r="1.05" fill="#7DD3FC" />
      <circle cx="12" cy="16" r="1.05" fill="#60A5FA" />
      <circle cx="19.2" cy="16" r="1.05" fill="#818CF8" />
      <circle cx="26.5" cy="16" r="1.05" fill="#A5B4FC" />
    </svg>
  );
}

/** Abstract ERP hub — interlocking modules */
export function ErpHubMark({ size = 24, className, ...rest }: MarkProps) {
  const uid = useId().replace(/:/g, "");
  const g = `erp-${uid}`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      {...rest}
    >
      <defs>
        <linearGradient id={g} x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#60A5FA" />
          <stop offset="1" stopColor="#4F46E5" />
        </linearGradient>
      </defs>
      <path
        d="M16 4.5 26 10v12L16 27.5 6 22V10L16 4.5Z"
        stroke={`url(#${g})`}
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M16 11.5 22 14.8v6.6L16 24.7 10 21.4v-6.6L16 11.5Z"
        fill={`url(#${g})`}
        opacity="0.2"
        stroke={`url(#${g})`}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="1.4" fill="#93C5FD" />
    </svg>
  );
}

/** Compact NetSuite wordmark for tech strip */
export function NetSuiteWordmark({ className, ...rest }: SVGProps<SVGSVGElement>) {
  const uid = useId().replace(/:/g, "");
  const g = `nsw-${uid}`;
  return (
    <svg
      viewBox="0 0 148 28"
      width={148}
      height={28}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      {...rest}
    >
      <defs>
        <linearGradient id={g} x1="0" y1="0" x2="40" y2="28" gradientUnits="userSpaceOnUse">
          <stop stopColor="#93C5FD" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <rect x="1" y="5" width="30" height="18" rx="9" stroke={`url(#${g})`} strokeWidth="2" />
      <rect x="7" y="10" width="18" height="8" rx="4" fill={`url(#${g})`} opacity="0.25" />
      <text
        x="40"
        y="19"
        fill="currentColor"
        fontFamily="var(--font-jakarta), system-ui, sans-serif"
        fontSize="14"
        fontWeight="700"
        letterSpacing="0.02em"
      >
        NetSuite
      </text>
    </svg>
  );
}

/** Compact Odoo wordmark for tech strip */
export function OdooWordmark({ className, ...rest }: SVGProps<SVGSVGElement>) {
  const uid = useId().replace(/:/g, "");
  const g = `odw-${uid}`;
  return (
    <svg
      viewBox="0 0 108 28"
      width={108}
      height={28}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
      {...rest}
    >
      <defs>
        <linearGradient id={g} x1="0" y1="8" x2="52" y2="20" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#818CF8" />
        </linearGradient>
      </defs>
      <circle cx="7" cy="14" r="4.2" stroke={`url(#${g})`} strokeWidth="1.7" />
      <circle cx="18" cy="14" r="4.2" stroke={`url(#${g})`} strokeWidth="1.7" />
      <circle cx="29" cy="14" r="4.2" stroke={`url(#${g})`} strokeWidth="1.7" />
      <circle cx="40" cy="14" r="4.2" stroke={`url(#${g})`} strokeWidth="1.7" />
      <path d="M11.2 14h2.6M22.2 14h2.6M33.2 14h2.6" stroke={`url(#${g})`} strokeWidth="1.4" />
      <text
        x="50"
        y="19"
        fill="currentColor"
        fontFamily="var(--font-jakarta), system-ui, sans-serif"
        fontSize="14"
        fontWeight="700"
        letterSpacing="0.04em"
      >
        Odoo
      </text>
    </svg>
  );
}

export function IconBadge({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-xl border border-electric/25 bg-gradient-to-br from-electric/15 via-ink-soft/80 to-electric-deep/20 p-2.5 text-electric-bright shadow-[0_0_24px_rgba(59,130,246,0.18)] ${className}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-xl bg-[radial-gradient(circle_at_30%_20%,rgba(96,165,250,0.25),transparent_55%)]"
      />
      <span className="relative">{children}</span>
    </div>
  );
}

/**
 * icons.tsx
 * ---------------------------------------------------------------------------
 * 9 reusable inline SVG icons (React + TypeScript).
 *
 * Design tokens (applied uniformly through <IconBase />):
 *   viewBox="0 0 24 24" · strokeWidth={2} · strokeLinecap="round"
 *   strokeLinejoin="round" · fill="none" · size={24} · color="currentColor"
 *
 * Usage:
 *   import { GithubIcon } from "@/components/icons";
 *   <GithubIcon className="h-5 w-5 text-slate-600" aria-label="GitHub" />
 * ---------------------------------------------------------------------------
 */

import type { ReactNode, SVGProps } from "react";

/**
 * Shared props for every icon in this file.
 * Extends the native <svg> props so `style`, `onClick`, `aria-label`,
 * `data-*`, etc. stay available — without ever needing `any`.
 */
export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  "width" | "height" | "color"
> {
  /** Rendered width & height. Defaults to `24`. */
  size?: number | string;
  /** Stroke color (and the single fill accent in LinkedInIcon). Defaults to `currentColor`. */
  color?: string;
  /** Extra classes — e.g. Tailwind: `"h-5 w-5 text-slate-500"`. */
  className?: string;
}

interface IconBaseProps extends IconProps {
  children: ReactNode;
}

/**
 * Internal wrapper that guarantees identical geometry/stroke/a11y
 * behaviour across all icons.
 */
function IconBase({
  size = 24,
  color = "currentColor",
  className,
  children,
  ...rest
}: IconBaseProps) {
  const ariaLabel = rest["aria-label"];

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      focusable="false"
      {...rest}
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    >
      {children}
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. HTMLIcon — sudut kurung siku `</>` (referensi visual: SVG Repo "HTML")   */
/* -------------------------------------------------------------------------- */
export function HTMLIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        display={"inline"}
        d={
          "M30.713,0.501L71.717,460.42l184.006,51.078l184.515-51.15L481.287,0.501H30.713z M395.754,109.646   l-2.567,28.596l-1.128,12.681h-0.187H256h-0.197h-79.599l5.155,57.761h74.444H256h115.723h15.201l-1.377,15.146l-13.255,148.506   l-0.849,9.523L256,413.854v0.012l-0.259,0.072l-115.547-32.078l-7.903-88.566h26.098h30.526l4.016,44.986l62.82,16.965l0.052-0.014   v-0.006l62.916-16.977l6.542-73.158H256h-0.197H129.771l-13.863-155.444l-1.351-15.131h141.247H256h141.104L395.754,109.646z"
        }
      />
    </IconBase>
  );
}


/* -------------------------------------------------------------------------- */
/* 2. ServerIcon — dua unit rack server (referensi: "server")                  */
/* -------------------------------------------------------------------------- */
export function ServerIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
      <line x1="6" y1="6" x2="6.01" y2="6" />
      <line x1="6" y1="18" x2="6.01" y2="18" />
    </IconBase>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. LayersIcon — tumpukan layer (referensi: "layers")                        */
/* -------------------------------------------------------------------------- */
export function LayersIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 12 12 17 22 12" />
      <polyline points="2 17 12 22 22 17" />
    </IconBase>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. CheckIcon — centang (referensi: "check")                                 */
/* -------------------------------------------------------------------------- */
export function CheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <polyline points="20 6 9 17 4 12" />
    </IconBase>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. ExternalLinkIcon — tautan keluar (referensi: "external-link")            */
/* -------------------------------------------------------------------------- */
export function ExternalLinkIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </IconBase>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. GitBranchIcon — percabangan git (referensi: "git-branch")               */
/* -------------------------------------------------------------------------- */
export function GitBranchIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <line x1="6" y1="3" x2="6" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </IconBase>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. MailIcon — amplop (referensi: "mail")                                    */
/* -------------------------------------------------------------------------- */
export function MailIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </IconBase>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. LinkedinIcon — monogram "in" dalam kotak rounded (referensi: "linkedin") */
/* -------------------------------------------------------------------------- */
export function LinkedinIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="2" y="2" width="20" height="20" rx="3" />
      {/* titik huruf "i" — dibuat sebagai garis pendek agar tetap murni stroke */}
      <line x1="7" y1="7" x2="7" y2="7.01" />
      <line x1="7" y1="11" x2="7" y2="17" />
      <path d="M12 17v-4.5a2.5 2.5 0 0 1 5 0V17" />
    </IconBase>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. GithubIcon — outline octocat (referensi: "github")                       */
/* -------------------------------------------------------------------------- */
export function GithubIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </IconBase>
  );
}

/* -------------------------------------------------------------------------- */
/* 9. GithubIcon — outline octocat (referensi: "github")                       */
/* -------------------------------------------------------------------------- */
export function TwitterIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path
        d={
          "M19.83 8.00001C19.83 8.17001 19.83 8.35001 19.83 8.52001C19.8393 10.0302 19.5487 11.5272 18.9751 12.9242C18.4014 14.3212 17.5562 15.5904 16.4883 16.6583C15.4204 17.7262 14.1512 18.5714 12.7542 19.1451C11.3572 19.7187 9.86017 20.0093 8.34999 20C6.15213 20.0064 3.9992 19.3779 2.14999 18.19C2.47999 18.19 2.78999 18.19 3.14999 18.19C4.96345 18.19 6.72433 17.5808 8.14999 16.46C7.30493 16.4524 6.48397 16.1774 5.80489 15.6744C5.12581 15.1714 4.62349 14.4662 4.36999 13.66C4.62464 13.7006 4.88213 13.7207 5.13999 13.72C5.49714 13.7174 5.85281 13.6738 6.19999 13.59C5.2965 13.4056 4.48448 12.9147 3.90135 12.2003C3.31822 11.486 2.99981 10.5921 2.99999 9.67001C3.55908 9.97841 4.18206 10.153 4.81999 10.18C4.25711 9.80767 3.79593 9.30089 3.47815 8.7055C3.16038 8.11011 2.99604 7.44489 2.99999 6.77001C3.00124 6.06749 3.18749 5.37769 3.53999 4.77001C4.55172 6.01766 5.81423 7.03889 7.24575 7.76757C8.67727 8.49625 10.2459 8.91613 11.85 9.00001C11.7865 8.69737 11.753 8.38922 11.75 8.08001C11.7239 7.25689 11.9526 6.44578 12.4047 5.75746C12.8569 5.06913 13.5104 4.53714 14.2762 4.23411C15.0419 3.93109 15.8826 3.87181 16.6833 4.06437C17.484 4.25693 18.2057 4.69195 18.75 5.31001C19.655 5.12822 20.5214 4.78981 21.31 4.31001C21.0088 5.24317 20.3754 6.0332 19.53 6.53001C20.3337 6.44316 21.1194 6.23408 21.86 5.91001C21.3116 6.71097 20.6361 7.41694 19.86 8.00001H19.83Z"
        }
      />
    </IconBase>
  );
}

import {
  Orbitron,
  Outfit,
  Playfair_Display,
  Sora,
  Space_Grotesk,
  Syne,
} from "next/font/google";
import type { LogoId } from "@/data/logo-cloud";
import { cn } from "@/lib/utils";

/**
 * Fictional customer wordmarks. Each one pairs a hand-drawn SVG mark with its
 * own typeface, the way real brands do. Everything draws in `currentColor`, so
 * the logos follow the theme and the hover color without separate files.
 */

const northwind = Space_Grotesk({ subsets: ["latin"], weight: ["700"] });
const parallax = Sora({ subsets: ["latin"], weight: ["600"] });
const vantage = Playfair_Display({ subsets: ["latin"], weight: ["600"] });
const helix = Outfit({ subsets: ["latin"], weight: ["500"] });
const orbitron = Orbitron({ subsets: ["latin"], weight: ["700"] });
const meridian = Syne({ subsets: ["latin"], weight: ["700"] });

function Mark({ children }: { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="size-5 shrink-0 sm:size-[22px]"
    >
      {children}
    </svg>
  );
}

function Wordmark({
  font,
  className,
  children,
}: {
  font: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span className={cn(font, "leading-none whitespace-nowrap", className)}>
      {children}
    </span>
  );
}

function Lockup({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-2">{children}</span>;
}

export const logoMarks: Record<LogoId, React.ReactNode> = {
  northwind: (
    <Lockup>
      <Mark>
        {/* Four-point compass star with a hollow center. */}
        <path
          fillRule="evenodd"
          fill="currentColor"
          stroke="none"
          d="M12 1.5 14.3 9.7 22.5 12 14.3 14.3 12 22.5 9.7 14.3 1.5 12 9.7 9.7Z M12 10.2a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 0 0 0-3.6Z"
        />
      </Mark>
      <Wordmark
        font={northwind.className}
        className="text-[17px] tracking-tight sm:text-lg"
      >
        Northwind
      </Wordmark>
    </Lockup>
  ),
  parallax: (
    <Lockup>
      <Mark>
        {/* Two offset rounded squares: one outlined, one solid. */}
        <rect x="2.5" y="3.5" width="13" height="13" rx="3.5" />
        <rect
          x="8.5"
          y="7.5"
          width="13"
          height="13"
          rx="3.5"
          fill="currentColor"
          stroke="none"
        />
      </Mark>
      <Wordmark
        font={parallax.className}
        className="text-[12px] tracking-[0.16em] uppercase sm:text-[13px]"
      >
        Parallax
      </Wordmark>
    </Lockup>
  ),
  vantage: (
    <Lockup>
      <Mark>
        {/* A peak cut into a chevron. */}
        <path
          fill="currentColor"
          stroke="none"
          d="M12 2.5 22 20.5H15.6L12 14 8.4 20.5H2Z"
        />
      </Mark>
      <Wordmark
        font={vantage.className}
        className="text-[19px] tracking-tight sm:text-[21px]"
      >
        Vantage
      </Wordmark>
    </Lockup>
  ),
  helix: (
    <Lockup>
      <Mark>
        {/* Double strand with a single rung. */}
        <path d="M7 2.5C7 8 17 8 17 12S7 16 7 21.5" />
        <path d="M17 2.5C17 8 7 8 7 12S17 16 17 21.5" />
        <path d="M8.5 12h7" strokeWidth={1.4} />
      </Mark>
      <Wordmark
        font={helix.className}
        className="text-[21px] tracking-tight sm:text-[23px]"
      >
        helix
      </Wordmark>
    </Lockup>
  ),
  orbitron: (
    <Lockup>
      <Mark>
        {/* Planet with a tilted orbit and a satellite. */}
        <circle cx="12" cy="12" r="3.4" fill="currentColor" stroke="none" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4.2"
          transform="rotate(-28 12 12)"
          strokeWidth={1.6}
        />
        <circle cx="19.2" cy="7.6" r="1.5" fill="currentColor" stroke="none" />
      </Mark>
      <Wordmark
        font={orbitron.className}
        className="text-[12px] tracking-[0.08em] uppercase sm:text-sm"
      >
        Orbitron
      </Wordmark>
    </Lockup>
  ),
  meridian: (
    <Lockup>
      <Mark>
        {/* Globe: outline, meridian and equator. */}
        <circle cx="12" cy="12" r="9.5" />
        <ellipse cx="12" cy="12" rx="4" ry="9.5" strokeWidth={1.5} />
        <path d="M2.5 12h19" strokeWidth={1.5} />
      </Mark>
      <Wordmark
        font={meridian.className}
        className="text-[16px] tracking-tight sm:text-[18px]"
      >
        Meridian
      </Wordmark>
    </Lockup>
  ),
};

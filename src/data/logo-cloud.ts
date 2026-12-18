/**
 * All logo cloud copy lives here so buyers can edit it in one place.
 *
 * The logos themselves are fictional wordmarks (see logos.tsx). To use real
 * customers, swap each entry's component in `logoMarks` for your own SVG or
 * <Image>. Keep the number of logos a multiple of 6 so the grid fills evenly
 * at 6, 3 and 2 columns.
 */

export const logoCloud = {
  eyebrow: "// trusted by",
  headline: {
    before: "Trusted by",
    highlight: "2,400+",
    after: "security teams",
  },
  description: "Watching 18M cloud resources across 60 countries.",
  logos: [
    { id: "northwind", name: "Northwind" },
    { id: "parallax", name: "Parallax" },
    { id: "vantage", name: "Vantage" },
    { id: "helix", name: "Helix" },
    { id: "orbitron", name: "Orbitron" },
    { id: "meridian", name: "Meridian" },
  ],
} as const;

export type LogoId = (typeof logoCloud.logos)[number]["id"];

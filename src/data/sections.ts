/**
 * The sites that make up The Path Integral, in menu order.
 *
 * A section with `href: "/<id>/"` gets a page here, listing its pieces.
 * Change it to the section's own address once that site is online.
 */
export interface Section {
  id: "ai" | "intuition" | "essays" | "projects";
  label: string;
  description: string;
  href: string;
}

export const sections: Section[] = [
  {
    id: "ai",
    label: "AI",
    description: "Practical AI engineering: skills, implementations, experiments and architectural decisions.",
    href: "/ai/", // then https://ai.thepathintegral.org/
  },
  {
    id: "intuition",
    label: "Intuition",
    description: "Mathematics, quantum computing, physics and computational science, explained interactively.",
    href: "/intuition/", // then https://intuition.thepathintegral.org/
  },
  {
    id: "essays",
    label: "Essays",
    description: "Independent essays.",
    href: "/essays/", // then https://essays.thepathintegral.org/
  },
  {
    id: "projects",
    label: "Projects",
    description: "Interactive tools you can run in your browser.",
    href: "https://projects.thepathintegral.org/",
  },
];

/**
 * Consulting is switched off for now. To bring it back, set this to true and
 * rename src/pages/_consulting.astro to consulting.astro.
 */
const showConsulting = false;

export const menu: { id: string; label: string; href: string }[] = [
  ...sections.map(({ id, label, href }) => ({ id, label, href })),
  ...(showConsulting ? [{ id: "consulting", label: "Consulting", href: "/consulting/" }] : []),
  { id: "about", label: "About", href: "/about/" },
];

/**
 * The sites that make up The Path Integral, in menu order. Each one lives at
 * https://<id>.thepathintegral.org/.
 *
 * Until a site is `online`, the menu opens a page here at /<id>/ that lists its
 * pieces. Once it is, the menu opens the site and /<id>/ forwards to it.
 */
export interface Section {
  id: "ai" | "intuition" | "essays" | "projects";
  label: string;
  description: string;
  online: boolean;
}

export const sections: Section[] = [
  {
    id: "ai",
    label: "AI",
    description: "Practical AI engineering: skills, implementations, experiments and architectural decisions.",
    online: false,
  },
  {
    id: "intuition",
    label: "Intuition",
    description: "Mathematics, quantum computing, physics and computational science, explained interactively.",
    online: true,
  },
  {
    id: "essays",
    label: "Essays",
    description: "Independent essays.",
    online: true,
  },
  {
    id: "projects",
    label: "Projects",
    description: "Interactive tools you can run in your browser.",
    online: true,
  },
];

export const siteUrl = ({ id }: Section) => `https://${id}.thepathintegral.org/`;

/**
 * Consulting is switched off for now. To bring it back, set this to true and
 * rename src/pages/_consulting.astro to consulting.astro.
 */
const showConsulting = false;

export const menu: { id: string; label: string; href: string }[] = [
  ...sections.map((section) => ({
    id: section.id,
    label: section.label,
    href: section.online ? siteUrl(section) : `/${section.id}/`,
  })),
  ...(showConsulting ? [{ id: "consulting", label: "Consulting", href: "/consulting/" }] : []),
  { id: "about", label: "About", href: "/about/" },
];

import type { Section } from "./sections";
import type { TopicId } from "./topics";

/** Work shown on the Home page: grouped by category. */
export interface Work {
  kind: "Project" | "Article" | "Tutorial" | "Video course" | "Podcast" | "Essay";
  title: string;
  /** "wall" and "curve" can be dragged; any other name is a file in src/assets/pictures. */
  picture?: string;
  /** The section page that lists the piece. */
  section: Section["id"];
  topics: TopicId[];
  /** Real Python pieces use the "Updated" date shown on their page. */
  date?: string;
  /** Company the piece was made for. Leave out for The Path Integral's own work. */
  madeFor?: string;
  /** Keeps the piece in this list but off the site. */
  hidden?: boolean;
  href: string;
}

/** An empty category shows "Coming soon" on the Home page. */
const allCategories: { name: string; works: Work[] }[] = [
  {
    name: "Videos",
    works: [
      {
        kind: "Video course",
        title: "Using the Claude API in Python",
        picture: "claude-api",
        section: "ai",
        topics: ["ai-engineering"],
        date: "Updated Sep 2026",
        madeFor: "Real Python",
        href: "https://realpython.com/courses/using-claude-api-python/",
      },
      {
        kind: "Video course",
        title: "Converting Documents With MarkItDown",
        picture: "markitdown",
        section: "ai",
        topics: ["ai-engineering"],
        date: "Updated Nov 2026",
        madeFor: "Real Python",
        href: "https://realpython.com/courses/converting-documents-markdown-markitdown/",
      },
      {
        kind: "Video course",
        title: "PyTorch vs TensorFlow",
        picture: "pytorch-tensorflow",
        section: "ai",
        topics: ["deep-learning"],
        madeFor: "Real Python",
        href: "https://realpython.com/courses/deep-learning-pytorch-tensorflow/",
      },
    ],
  },
  {
    name: "Blogs",
    works: [
      {
        kind: "Tutorial",
        title: "Prepare Audio Data With TorchAudio",
        picture: "torchaudio",
        section: "ai",
        topics: ["deep-learning"],
        date: "Updated Jun 2025",
        madeFor: "Real Python",
        href: "https://realpython.com/python-torchaudio/",
      },
      {
        kind: "Article",
        title: "VQE, explained",
        section: "intuition",
        topics: ["quantum-computing"],
        date: "Apr 2025",
        href: "/articles/vqe-explained/",
        hidden: true, // also set as draft in src/content/articles/vqe-explained.mdx
      },
      {
        kind: "Tutorial",
        title: "Quantum Computing Basics With Qiskit",
        picture: "qiskit",
        section: "intuition",
        topics: ["quantum-computing"],
        date: "Updated Dec 2025",
        madeFor: "Real Python",
        href: "https://realpython.com/quantum-computing-basics/",
      },
    ],
  },
  {
    name: "Projects",
    works: [
      {
        kind: "Project",
        title: "XAI for Structural Walls",
        picture: "wall",
        section: "projects",
        topics: ["explainable-ai", "machine-learning"],
        href: "https://xai-for-structure-walls.streamlit.app/",
      },
      {
        kind: "Project",
        title: "VQE Explorer",
        picture: "curve",
        section: "projects",
        topics: ["quantum-computing"],
        date: "Jun 2026",
        href: "https://projects.thepathintegral.org/vqe/",
      },
    ],
  },
  {
    name: "Essays",
    works: [],
  },
];

export const categories = allCategories.map((category) => ({
  ...category,
  works: category.works.filter((work) => !work.hidden),
}));

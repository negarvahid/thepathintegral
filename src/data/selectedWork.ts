import type { Section } from "./sections";
import type { TopicId } from "./topics";

/** Work shown on the Home page: grouped by category. */
export interface Work {
  kind: "Video" | "Blog" | "Project" | "Essay";
  title: string;
  /** One short sentence that says what it is. */
  about?: string;
  /** "wall" and "curve" can be dragged; any other name is a file in src/assets/pictures. */
  picture?: string;
  /** The section page that lists the piece. */
  section: Section["id"];
  /** The first one is shown as the label. */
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
        kind: "Video",
        title: "Using the Claude API in Python",
        about: "Use Claude in your own Python programs.",
        picture: "claude-api",
        section: "ai",
        topics: ["ai-engineering"],
        date: "Updated Sep 2026",
        madeFor: "Real Python",
        href: "https://realpython.com/courses/using-claude-api-python/",
      },
      {
        kind: "Video",
        title: "Converting Documents With MarkItDown",
        about: "Turn PDFs and Office files into Markdown.",
        picture: "markitdown",
        section: "ai",
        topics: ["ai-engineering"],
        date: "Updated Nov 2026",
        madeFor: "Real Python",
        href: "https://realpython.com/courses/converting-documents-markdown-markitdown/",
      },
      {
        kind: "Video",
        title: "PyTorch vs TensorFlow",
        about: "Compare two deep learning libraries.",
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
        kind: "Blog",
        title: "Prepare Audio Data With TorchAudio",
        about: "Load, trim and add noise to sound files.",
        picture: "torchaudio",
        section: "ai",
        topics: ["deep-learning"],
        date: "Updated Jun 2025",
        madeFor: "Real Python",
        href: "https://realpython.com/python-torchaudio/",
      },
      {
        kind: "Blog",
        title: "VQE, explained",
        section: "intuition",
        topics: ["quantum-computing"],
        date: "Apr 2025",
        href: "/articles/vqe-explained/",
        hidden: true, // also set as draft in src/content/articles/vqe-explained.mdx
      },
      {
        kind: "Blog",
        title: "Quantum Computing Basics With Qiskit",
        about: "Learn qubits and run circuits in Python.",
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
        about: "See how ML predicts a wall's strength.",
        picture: "wall",
        section: "projects",
        topics: ["explainable-ai", "machine-learning"],
        href: "https://xai-for-structure-walls.streamlit.app/",
      },
      {
        kind: "Project",
        title: "VQE Explorer",
        about: "Watch a quantum algorithm step by step.",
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

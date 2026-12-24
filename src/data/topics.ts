/** Topics visitors can combine on the Home page: major topics with subcategories. */
export const topics = [
  {
    name: "AI/ML Engineering",
    subtopics: [
      { id: "ai-engineering", label: "AI engineering" },
      { id: "deep-learning", label: "Deep learning" },
      { id: "machine-learning", label: "Machine learning" },
      { id: "explainable-ai", label: "Explainable AI" },
    ],
  },
  {
    name: "Deep Tech",
    subtopics: [
      { id: "quantum-computing", label: "Quantum computing" },
    ],
  },
] as const;

export type TopicId = (typeof topics)[number]["subtopics"][number]["id"];

export const topicLabel = (id: TopicId) =>
  topics.flatMap((topic) => [...topic.subtopics]).find((sub) => sub.id === id)!.label;

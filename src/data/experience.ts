export interface ExperienceItem {
  id: number
  title: string
  company: string
  period: string
  description: string
  technologies: string[]
  logo: string
}

export const experiences: ExperienceItem[] = [
  {
    id: 2,
    title: "Co-founder",
    company: "Zero Limit Apparel",
    period: "2024 - 2025",
    description:
      "As a co-founder of Zero Limit Apparel, I contributed to the brand's strategic direction, website and product development, marketing, and overall growth",
    technologies: ["Next.js", "React", "MongoDB", "Start-up Leadership"],
    logo: "/experience/zero-limit.png",
  },
  {
    id: 4,
    title: "AI Intern",
    company: "Blunder Bot Technologies",
    period: "June, 2025 - August, 2025",
    description:
      "Developed TaskWise, an AI-powered project management app with RAG, automated task division, team-lead selection, AI-driven reports, and sentiment analysis.",
    technologies: ["RAG", "NLP", "AI Reports", "Sentiment Analysis", "Python"],
    logo: "/experience/blunder-bot.png",
  },
  {
    id: 5,
    title: "Associate Software Engineer Intern",
    company: "Axtra Studios",
    period: "July, 2025 - November, 2025",
    description:
      "Worked on scalable software engineering projects applying AI and core CS concepts. Hands-on experience with JavaScript, LLMs, frontend, and backend development.",
    technologies: ["JavaScript", "LLM", "Frontend", "Backend"],
    logo: "/experience/axtrastudios.png",
  },
  {
    id: 6,
    title: "AI Engineer",
    company: "Devsinc",
    period: "January, 2026 - Present",
    description:
      "Designing and developing production-grade Agentic AI systems using AWS AgentCore, multi-agent orchestration, intelligent routing, and complex workflow automation. Built LLM-powered applications for restaurant discovery, meal logging, and sports intelligence, integrating real-time data retrieval, tool calling, and validation mechanisms. Specializing in scalable AI architectures, MCP integrations, agent evaluation, RAG, and advanced LLM engineering.",
    technologies: ["LLM", "Frontend", "Backend", "AI/ML"],
    logo: "/experience/devsinc.png",
  },
]

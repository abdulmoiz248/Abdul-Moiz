export interface SkillCategory {
  name: string
  keywords: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    name: "Full Stack Development",
    keywords: ["Next.js", "React", "NestJS", "Express.js", "FastAPI", "Django", "Node.js", "Tailwind CSS"],
  },
  {
    name: "Databases",
    keywords: ["MongoDB", "PostgreSQL", "SQLite", "MySQL", "MS SQL", "FAISS", "ChromaDB", "Qdrant"],
  },
  {
    name: "AI & Machine Learning",
    keywords: ["RAG", "LangChain", "LangGraph", "PyTorch", "TensorFlow", "OpenCV", "NLP", "CNNs"],
  },
  {
    name: "Data Structures & Algorithms",
    keywords: ["280+ LeetCode problems solved", "Problem Solving", "Complexity Analysis"],
  },
  {
    name: "Object Oriented Programming",
    keywords: ["Java", "C++", "Design Patterns", "SOLID Principles"],
  },
  {
    name: "AI Agents & MCP",
    keywords: ["Model Context Protocol (MCP)", "Multi-Agent Systems", "Gemini API", "Groq API", "OpenAI API"],
  },
  {
    name: "DevOps & Tools",
    keywords: ["Git", "Docker", "GitHub Actions", "Vercel", "Netlify", "Supabase", "Google OAuth", "Cloudinary"],
  },
]

export const programmingLanguages = ["TypeScript", "JavaScript", "Python", "Java", "C++", "SQL"]

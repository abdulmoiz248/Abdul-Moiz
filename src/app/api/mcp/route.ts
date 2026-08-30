import { createMcpHandler } from "mcp-handler"
import { z } from "zod"
import {
  getProjects,
  getProjectDetails,
  getExperience,
  getSkills,
  getEducation,
  getContactInfo,
  getHygieia,
} from "@/lib/chatTools"
import { SITE_URL } from "@/lib/seo"

export const runtime = "nodejs"

function json(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] }
}

const handler = createMcpHandler((server) => {
  server.registerTool(
    "get_projects",
    {
      title: "Get Projects",
      description:
        "Search Abdul Moiz's project portfolio. Returns title, description, tech stack, category, links, and the motivation/lessons-learned for each matching project. Projects are pre-sorted by resume impact (most impressive/production-grade first), so an empty query with a small limit returns his best work.",
      inputSchema: z.object({
        query: z
          .string()
          .optional()
          .describe(
            "Free-text search matched against project title, description, and tech stack (e.g. 'RAG', 'Next.js', 'fuel'). Omit to browse top projects."
          ),
        category: z
          .string()
          .optional()
          .describe("Filter by category: ai, web, ml, automation, dsa, oop, pf, or db. Omit for all categories."),
        limit: z.number().int().min(1).max(10).optional().describe("Max number of projects to return. Defaults to 5, max 10."),
      }),
    },
    async ({ query, category, limit }) => json(getProjects({ query, category, limit }))
  )

  server.registerTool(
    "get_project_details",
    {
      title: "Get Project Details",
      description:
        "Returns the full details of one specific project by title — including its full description (not the truncated summary from get_projects), tech stack, links, motivation, and lessons learned. Use after get_projects has identified which project the user means.",
      inputSchema: z.object({
        title: z
          .string()
          .describe("The project's title, or a close match (e.g. 'TechRadar', 'AI Resume Screener')."),
      }),
    },
    async ({ title }) => json(getProjectDetails({ title }))
  )

  server.registerTool(
    "get_hygieia",
    {
      title: "Get Hygieia",
      description:
        "Returns full details on Hygieia, Abdul Moiz's final year project: a microservice-based healthcare platform with AI diagnostics. Includes the problem/solution/aim, stats, tech stack, features, and system architecture. Use for any question specifically about Hygieia rather than get_projects, which only returns a shallow summary.",
      inputSchema: z.object({}),
    },
    async () => json(getHygieia())
  )

  server.registerTool(
    "get_experience",
    {
      title: "Get Experience",
      description:
        "Returns Abdul Moiz's professional work experience: job titles, companies, dates, and what he did at each, ordered most recent first.",
      inputSchema: z.object({}),
    },
    async () => json(getExperience())
  )

  server.registerTool(
    "get_skills",
    {
      title: "Get Skills",
      description:
        "Returns Abdul Moiz's technical skills grouped by category (Full Stack, Databases, AI/ML, DSA, OOP, AI Agents, DevOps) plus his programming languages.",
      inputSchema: z.object({}),
    },
    async () => json(getSkills())
  )

  server.registerTool(
    "get_education",
    {
      title: "Get Education",
      description: "Returns Abdul Moiz's education history including school, degree, and dates.",
      inputSchema: z.object({}),
    },
    async () => json(getEducation())
  )

  server.registerTool(
    "get_contact_info",
    {
      title: "Get Contact Info",
      description:
        "Returns how to contact or hire Abdul Moiz: email, location, social links (GitHub, LinkedIn, LeetCode, Instagram), and portfolio site. Use when someone wants to get in touch or hire him.",
      inputSchema: z.object({}),
    },
    async () => json(getContactInfo())
  )

  server.registerTool(
    "get_resume",
    {
      title: "Get Resume",
      description:
        "Returns a direct link to Abdul Moiz's resume PDF, for downloading, summarizing, or reviewing against a job description.",
      inputSchema: z.object({}),
    },
    async () =>
      json({
        url: `${SITE_URL}/resume/Abdul%20Moiz.pdf`,
        note: "Directly downloadable PDF resume.",
      })
  )
})

export { handler as GET, handler as POST }

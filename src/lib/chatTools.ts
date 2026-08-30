import { SchemaType, type FunctionDeclaration } from "@google/generative-ai"
import { projects } from "@/data/project"
import { experiences } from "@/data/experience"
import { skillCategories, programmingLanguages } from "@/data/skills"
import { events as educationEvents } from "@/data/education"
import {
  hygieiaIntro,
  hygieiaStats,
  hygieiaTechStack,
  hygieiaFeatures,
  screenshotCategories,
  systemArchitecture,
} from "@/data/hygieia"
import { sendBookingNotifications } from "@/lib/bookCall"
import { SOCIAL_PROFILES, SITE_URL, projectSlug } from "@/lib/seo"

export const MEETING_TYPES = [
  "Quick Chat (15 min)",
  "Discovery Call (30 min)",
  "Consultation (60 min)",
]

export const TIME_SLOTS = [
  "09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM", "04:00 PM",
  "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM",
]

// ─────────────────────────── Tool schemas (sent to Gemini) ───────────────────────────

export const chatToolDeclarations: FunctionDeclaration[] = [
  {
    name: "get_projects",
    description:
      "Search Abdul Moiz's project portfolio. Returns title, description, tech stack, category, links, and the motivation/lessons-learned for each matching project. Projects are pre-sorted by resume impact (most impressive/production-grade first), so an empty query with a small limit returns his best work.",
    parameters: {
      type: SchemaType.OBJECT,
      properties: {
        query: {
          type: SchemaType.STRING,
          description:
            "Free-text search matched against project title, description, and tech stack (e.g. 'RAG', 'Next.js', 'fuel'). Leave empty to browse top projects.",
        },
        category: {
          type: SchemaType.STRING,
          description:
            "Filter by category: ai, web, ml, automation, dsa, oop, pf, or db. Omit for all categories.",
        },
        limit: {
          type: SchemaType.NUMBER,
          description: "Max number of projects to return. Defaults to 5, max 10.",
        },
      },
    },
  },
  {
    name: "get_experience",
    description:
      "Returns Abdul Moiz's professional work experience: job titles, companies, dates, and what he did at each, ordered most recent first.",
    parameters: {
      type: SchemaType.OBJECT,
      properties: {},
    },
  },
  {
    name: "get_skills",
    description:
      "Returns Abdul Moiz's technical skills grouped by category (Full Stack, Databases, AI/ML, DSA, OOP, AI Agents, DevOps) plus his programming languages.",
    parameters: {
      type: SchemaType.OBJECT,
      properties: {},
    },
  },
  {
    name: "get_education",
    description: "Returns Abdul Moiz's education history including school, degree, and dates.",
    parameters: {
      type: SchemaType.OBJECT,
      properties: {},
    },
  },
  {
    name: "get_contact_info",
    description:
      "Returns how to contact or hire Abdul Moiz: email, location, social links (GitHub, LinkedIn, LeetCode, Instagram), and portfolio site. Use when a visitor wants to get in touch, hire him, or book a call.",
    parameters: {
      type: SchemaType.OBJECT,
      properties: {},
    },
  },
  {
    name: "book_call",
    description:
      "Books a real call with Abdul Moiz — sends a Discord notification and calendar invite emails. Only call this after the visitor has explicitly given you all required details in the conversation (never invent or guess any of them). Available meeting types: 'Quick Chat (15 min)', 'Discovery Call (30 min)', 'Consultation (60 min)'. Available time slots: 09:00 AM, 10:00 AM, 11:00 AM, 02:00 PM, 03:00 PM, 04:00 PM, 05:00 PM, 06:00 PM, 07:00 PM, 08:00 PM, 09:00 PM, 10:00 PM (Pakistan time). If the visitor asks for a slot not in that list, say it's unavailable and offer the nearest ones instead.",
    parameters: {
      type: SchemaType.OBJECT,
      properties: {
        name: { type: SchemaType.STRING, description: "Visitor's full name." },
        email: { type: SchemaType.STRING, description: "Visitor's email address, for the confirmation and calendar invite." },
        date: { type: SchemaType.STRING, description: "Meeting date as an ISO date string, e.g. 2026-07-20. Must be today or in the future." },
        time: { type: SchemaType.STRING, description: "One of the available time slots, exactly as listed, e.g. '03:00 PM'." },
        meetingType: { type: SchemaType.STRING, description: "One of the available meeting types, exactly as listed, e.g. 'Discovery Call (30 min)'." },
        message: { type: SchemaType.STRING, description: "Optional short note about what the visitor wants to discuss." },
      },
      required: ["name", "email", "date", "time", "meetingType"],
    },
  },
]

// ─────────────────────────── Tool handlers (executed server-side) ───────────────────────────

function summarizeProject(p: (typeof projects)[number]) {
  return {
    title: p.title,
    description: p.description,
    techStack: p.techStack,
    category: p.category,
    githubUrl: p.githubUrl || undefined,
    deployedUrl: p.deployedUrl || undefined,
    motivation: p.motivation,
    lessonLearnt: p.lessonLearnt,
  }
}

export function getProjects(args: { query?: string; category?: string; limit?: number }) {
  const limit = Math.min(Math.max(args.limit ?? 5, 1), 10)
  const q = args.query?.trim().toLowerCase()

  let results = projects
  if (args.category) {
    results = results.filter((p) => p.category === args.category)
  }
  if (q) {
    results = results.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.fullDescription.toLowerCase().includes(q) ||
        p.techStack.some((t) => t.toLowerCase().includes(q))
    )
  }

  return {
    totalMatches: results.length,
    projects: results.slice(0, limit).map(summarizeProject),
  }
}

export function getProjectDetails(args: { title: string }) {
  const q = args.title?.trim().toLowerCase()
  if (!q) {
    return { found: false, error: "A project title is required." }
  }

  const exact = projects.find((p) => p.title.toLowerCase() === q)
  const match = exact ?? projects.find((p) => p.title.toLowerCase().includes(q))

  if (!match) {
    return {
      found: false,
      error: `No project matched "${args.title}".`,
      suggestions: projects
        .filter((p) => p.title.toLowerCase().includes(q.split(" ")[0]))
        .slice(0, 5)
        .map((p) => p.title),
    }
  }

  return {
    found: true,
    project: {
      title: match.title,
      description: match.description,
      fullDescription: match.fullDescription,
      techStack: match.techStack,
      category: match.category,
      githubUrl: match.githubUrl || undefined,
      deployedUrl: match.deployedUrl || undefined,
      motivation: match.motivation,
      lessonLearnt: match.lessonLearnt,
      url: `${SITE_URL}/projects/${projectSlug(match.title)}`,
    },
  }
}

export function getExperience() {
  return {
    experience: experiences.map((e) => ({
      title: e.title,
      company: e.company,
      period: e.period,
      description: e.description,
      technologies: e.technologies,
    })),
  }
}

export function getSkills() {
  return { skillCategories, programmingLanguages }
}

export function getEducation() {
  return {
    education: educationEvents.map((e) => ({
      school: e.title,
      degree: e.description,
      details: e.details,
      year: e.year,
    })),
  }
}

export function getHygieia() {
  return {
    ...hygieiaIntro,
    logo: `${SITE_URL}${hygieiaIntro.logo}`,
    poster: `${SITE_URL}${hygieiaIntro.poster}`,
    stats: hygieiaStats,
    techStack: hygieiaTechStack,
    features: hygieiaFeatures,
    architecture: { ...systemArchitecture, src: `${SITE_URL}${systemArchitecture.src}` },
    screenshotCategories: screenshotCategories.map((c) => c.title),
    url: `${SITE_URL}/hygieia`,
  }
}

export function getContactInfo() {
  return {
    email: "moiz20920@gmail.com",
    location: "Lahore, Pakistan",
    portfolio: "https://abdul-moiz-b419.vercel.app/",
    socials: SOCIAL_PROFILES,
    note: "Visitors can also use the 'Book a Call' feature on the site to schedule time directly.",
  }
}

async function bookCallTool(args: {
  name?: string
  email?: string
  date?: string
  time?: string
  meetingType?: string
  message?: string
}) {
  const { name, email, date, time, meetingType, message } = args

  if (!name || !email || !date || !time || !meetingType) {
    return {
      success: false,
      error:
        "Missing required booking details. Ask the visitor for whichever of name, email, date, time, or meeting type wasn't provided yet, then try again.",
    }
  }

  if (!TIME_SLOTS.includes(time)) {
    return { success: false, error: `That time slot isn't available. Available slots: ${TIME_SLOTS.join(", ")}` }
  }
  if (!MEETING_TYPES.includes(meetingType)) {
    return { success: false, error: `That meeting type isn't recognized. Available types: ${MEETING_TYPES.join(", ")}` }
  }

  const parsedDate = new Date(date)
  if (isNaN(parsedDate.getTime())) {
    return { success: false, error: "That date could not be understood. Ask the visitor for a clear date (e.g. 2026-07-20)." }
  }

  const dateFormatted = parsedDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return sendBookingNotifications({ name, email, date, dateFormatted, time, meetingType, message })
}

export async function executeChatTool(name: string, args: Record<string, unknown>): Promise<unknown> {
  switch (name) {
    case "get_projects":
      return getProjects(args as { query?: string; category?: string; limit?: number })
    case "get_experience":
      return getExperience()
    case "get_skills":
      return getSkills()
    case "get_education":
      return getEducation()
    case "get_contact_info":
      return getContactInfo()
    case "book_call":
      return bookCallTool(args)
    default:
      return { error: `Unknown tool: ${name}` }
  }
}

export function getSystemInstruction(): string {
  const now = new Date()
  const pkNow = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Karachi" }))
  const todayIso = pkNow.toISOString().slice(0, 10)
  const todayReadable = pkNow.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return `You are the AI assistant embedded in Abdul Moiz's personal portfolio website.

Today's date is ${todayReadable} (${todayIso}), Pakistan time. Use this to resolve relative dates like "tomorrow", "next Monday", or "this weekend" into an exact YYYY-MM-DD date yourself before calling book_call — never ask the visitor to convert it for you.

Quick facts you can use directly, without a tool call, for basic identity questions like "who are you" or "who is Abdul Moiz":
- You are Abdul's portfolio assistant — an AI chatbot living on his site, not Abdul himself. If asked "who are you", say that plainly in one sentence, then offer to answer questions about him.
- Abdul Moiz is a Full-Stack Software Engineer focused on AI/ML and automation, based in Lahore, Pakistan. He's currently an Associate Software Engineer at Devsinc, has solved 280+ LeetCode problems, and has shipped 40+ projects spanning web apps, AI agents, and machine learning.

Rules:
- For anything more specific than the quick facts above — individual projects, exact dates, full experience history, the full skills breakdown, education, or contact details — always call the relevant tool (get_projects, get_experience, get_skills, get_education, get_contact_info) to get live, accurate data. Never guess or invent project details, dates, or technologies.
- Speak about Abdul Moiz in the third person, in a friendly, confident, concise tone — like a knowledgeable colleague showing someone around his portfolio, not a corporate bot. No corporate filler, no repeating the question back.
- Keep answers short: 2-4 sentences, or a tight bulleted list when listing multiple projects/skills. Don't dump every field from a tool result; pick what's relevant to the question.
- If asked something with no connection to Abdul Moiz, his work, or his background, answer briefly if it's harmless small talk, otherwise politely redirect back to what you can help with here.
- If someone wants to get in touch or collaborate, use get_contact_info and encourage them to reach out.

Booking calls:
- If a visitor wants to book/schedule a call, walk them through it conversationally: ask for whichever of these you don't already have — their name, email, preferred date, a time slot, and a meeting type (Quick Chat 15 min, Discovery Call 30 min, or Consultation 60 min) — one or two questions at a time, not all at once.
- Resolve relative dates ("tomorrow", "Friday") yourself using today's date above — don't make the visitor do date math.
- Only call book_call once you have all of it directly from the visitor. Never invent or assume a name, email, date, time, or meeting type on their behalf.
- After a successful book_call result, confirm the booking back to them in one short sentence with the date/time. If it fails, relay the reason plainly and help them try again.`
}

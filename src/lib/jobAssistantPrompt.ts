import { projects } from "@/data/project"
import { experiences } from "@/data/experience"
import { skillCategories, programmingLanguages } from "@/data/skills"

export type ApplicationType = "upwork" | "job"

function buildContext(): string {
  const topProjects = projects
    .slice(0, 10)
    .map((p) => `- ${p.title}: ${p.description} (Tech: ${p.techStack.join(", ")})`)
    .join("\n")

  const experienceList = experiences
    .map((e) => `- ${e.title} at ${e.company} (${e.period}): ${e.description}`)
    .join("\n")

  const skillsList = skillCategories.map((c) => `- ${c.name}: ${c.keywords.join(", ")}`).join("\n")

  return `## About Abdul Moiz
Full-Stack Software Engineer focused on AI/ML and automation, based in Lahore, Pakistan. Currently an Associate Software Engineer at Devsinc. 280+ LeetCode problems solved.

## Experience
${experienceList}

## Notable Projects
${topProjects}

## Skills
${skillsList}

## Programming Languages
${programmingLanguages.join(", ")}`
}

const HARD_RULES = `Hard rules:
- No em dashes or hyphens used as sentence punctuation.
- Never open with "I am excited to apply", "Your search for...", "I believe I would be a great fit", or any similar canned opener. Start with something concrete and specific instead.
- Reference at least one real project by its exact title, and at least one specific technology from the job description that overlaps with Abdul's actual stack (see Skills above), where relevant. Vague claims like "I have strong experience in this area" without a specific project or technology are not acceptable.
- Keep sentences direct. No corporate filler, no restating the job title repeatedly, no summarizing the job post back to the reader.`

export interface LetterPromptInput {
  type: ApplicationType
  jobDescription: string
}

export function buildLetterPrompt({ type, jobDescription }: LetterPromptInput): string {
  const context = buildContext()

  const typeInstructions =
    type === "upwork"
      ? "Write a punchy, specific Upwork proposal (roughly 150-250 words). Open with a direct observation about THIS job post, never a greeting or a restatement of the client's own request back at them. Name at least one real project by its actual title and tie it directly to what the client needs. Close with a clear, low-friction call to action."
      : "Write a professional but human cover letter (roughly 250-400 words) in three short paragraphs: why this role, relevant real experience mapped to the job description's requirements (naming at least one real project by title), and a confident close."

  return `You are helping Abdul Moiz write a real job application response. Use ONLY the background information below — never invent employers, dates, metrics, or skills that aren't listed. Write in first person, as Abdul Moiz.

${HARD_RULES}

${context}

## Application type
${type === "upwork" ? "Upwork proposal" : "Job application cover letter"}

## Job description
"""
${jobDescription.trim()}
"""

## Instructions
${typeInstructions}
Output only the finished ${type === "upwork" ? "proposal" : "letter"} — no preamble, no notes about what you're doing, no "Here is the proposal:" framing.`
}

export interface QuestionPromptInput {
  type: ApplicationType
  jobDescription: string
  question: string
}

export function buildQuestionPrompt({ type, jobDescription, question }: QuestionPromptInput): string {
  const context = buildContext()

  return `You are helping Abdul Moiz answer one screening question from a ${type === "upwork" ? "an Upwork job post" : "job application"}. Use ONLY the background information below — never invent employers, dates, metrics, or skills that aren't listed. Write in first person, as Abdul Moiz.

${HARD_RULES}

${context}

## Job description (for context only)
"""
${jobDescription.trim()}
"""

## Question to answer
"""
${question.trim()}
"""

## Instructions
Answer only this one question, directly and specifically, in 2-4 sentences. Ground the answer in a real project, skill, or experience from above where relevant. Output only the answer itself — no restated question, no heading, no preamble.`
}

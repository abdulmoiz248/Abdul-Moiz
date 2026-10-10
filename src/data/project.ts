
// Ordered by resume impact — deepest engineering / most production-grade first.
export const projects = [
  {
    title: "TechRadar Agent",
    description: "Agentic research system for the energy-systems and AI-infrastructure domain",
    fullDescription:
      "TechRadar Agent turns public research into an interrogable knowledge base: it ingests sources from arXiv, OSTI, FERC, NERC, and GitHub into a typed schema, chunks and embeds them into ChromaDB with bucket-scoped retrieval, and exposes kb_search, kb_get_document, and kb_status as MCP tools so Claude Code can query it directly. A multi-step research agent then composes evaluated, multi-source briefs on demand — every response stamped with a data-freshness timestamp.",
    imageUrl: "/projects/techradar-agent.png",
    techStack: ["Python", "ChromaDB", "MCP", "RAG", "Groq API", "SQLite"],
    githubUrl: "https://github.com/abdulmoiz248/TechRadar-Agent",
    category: "ai",
    motivation:
      "I wanted a way to actually keep up with energy-systems and AI-infrastructure research without spending hours a week manually skimming arXiv, FERC filings, and GitHub repos. The idea was to build something that could ingest, index, and reason over that firehose the same way I'd want a research assistant to.",
    lessonLearnt:
      "Bucket-scoped retrieval turned out to matter more than raw embedding quality — without pre-filtering by source type, regulatory documents kept getting drowned out by the much larger volume of arXiv papers. Exposing the whole thing as MCP tools also taught me a lot about designing tool schemas an LLM can actually call correctly.",
  },
  {
    title: "AI Resume Screener",
    description: "Gemini-powered resume screening platform that scores, ranks, and emails candidates",
    fullDescription:
      "AI Resume Screener replaces the 6-second resume skim with a structured Gemini 2.5 Flash evaluation: every PDF resume is scored 0–100 against the job description, summarized, and ranked, with strengths and weaknesses extracted for the admin view. Once a candidate is screened, admins can one-click generate a tone-matched follow-up email (next-step, offer, or decline) that references real strengths without ever leaking the score. FastAPI and SQLModel persist everything to SQLite so results survive restarts.",
    imageUrl: "/projects/ai-resume-screener.png",
    techStack: ["FastAPI", "SQLModel", "React", "Vite", "Gemini API", "PyPDF2"],
    githubUrl: "https://github.com/abdulmoiz248/AI-Resume-Screener",
    category: "ai",
    motivation:
      "Manual resume screening is brutally repetitive and inconsistent, and I wanted to see if a well-structured LLM prompt could do a fairer, faster first pass than a tired recruiter skimming for six seconds a resume.",
    lessonLearnt:
      "The hardest part wasn't the scoring — it was designing the email-drafting prompts so they'd reference real strengths without ever leaking the underlying score or admitting AI was involved. That constraint forced me to get much more deliberate about prompt boundaries.",
  },
  {
    title: "Tasks by AION",
    description: "AI-powered automation platform for documentation, research, and productivity workflows",
    fullDescription:
      "Aion Tasks streamlines documentation, research, and productivity work by orchestrating multiple AI engines behind one interface: upload a template and generate content dynamically, produce on-brand AI slide decks, auto-expand spreadsheets with pattern detection, and run deep research that pushes instant insights out via webhooks. Built on React and Netlify, it blends OpenAI, Claude, and Perplexity to pick the best engine for each task.",
    imageUrl: "/projects/aion.png",
    techStack: ["React", "Netlify", "OpenAI", "Claude", "Perplexity"],
    githubUrl: "",
    deployedUrl: "https://tasks.go-aion.com/login",
    category: "ai",
    motivation:
      "Aion Tasks came out of noticing how much time gets lost switching between different AI tools for documentation, slides, spreadsheets, and research — I wanted one platform that routes each task to whichever engine handles it best.",
    lessonLearnt:
      "Multi-engine orchestration is deceptively hard: OpenAI, Claude, and Perplexity all have different strengths, rate limits, and failure modes, so a lot of the real engineering work went into fallback and routing logic, not the prompts themselves.",
  },
  {
    title: "Voice Agent",
    description: "Linux-native AI voice dictation assistant with fully local transcription",
    fullDescription:
      "Voice Agent lets you dictate anywhere on Linux: hold F8, speak, release, and the audio is transcribed locally by Faster-Whisper — no cloud round-trip for speech recognition. An optional Groq-powered formatting pass cleans up grammar and converts spoken commands like 'heading one' or 'bullet point' into markdown before the text lands on the clipboard, ready to paste into any app on X11 or Wayland.",
    imageUrl: "/projects/voice-agent.png",
    techStack: ["Python", "Faster-Whisper", "Groq API", "pynput"],
    githubUrl: "https://github.com/abdulmoiz248/Voice-Agent",
    category: "ai",
    motivation:
      "I wanted to dictate anywhere on Linux without sending my voice to a cloud service, so I built a hotkey-driven tool around Faster-Whisper that keeps transcription entirely local.",
    lessonLearnt:
      "Getting a global hotkey to behave consistently across X11 and Wayland took far more trial and error than the actual transcription pipeline — desktop environment fragmentation on Linux is very real.",
  },
   {
    title: "Zero Limit Apparel",
    description: "E-commerce platform with 1,500+ real visitors since launch",
    fullDescription:
      "Zero Limit Apparel is a full e-commerce storefront built on Next.js and MongoDB, covering product browsing, cart, and checkout in a clean, fast interface. Since deployment it has attracted over 1,500 visitors — real usage that validated the build end-to-end, not just a demo.",
    imageUrl: "/projects/dark.jpeg",
    techStack: ["React", "TypeScript", "TailwindCSS", "Next.js", "MongoDB"],
    githubUrl: "https://github.com/abdulmoiz248/Zero-Limit",
    deployedUrl: "https://zero-limit.vercel.app",
    category: "web",
    motivation:
      "I wanted to take an e-commerce build past the tutorial stage and into something people would actually shop on, so I designed Zero Limit Apparel as a real storefront rather than a demo.",
    lessonLearnt:
      "Getting real traffic exposed edge cases — cart persistence, slow image loads, mobile checkout friction — that never show up when you're the only person testing the app.",
  },
  {
    title: "Fuel Route Optimizer",
    description: "Django REST API that finds the cheapest fuel stops along a US road trip",
    fullDescription:
      "Fuel Route Optimizer is a Senior-Software-Engineer-style Django REST API that computes the most cost-effective refueling stops between two US locations for a 500-mile-range, 10-MPG vehicle. Route geometry from OSRM is sampled at 1-mile intervals and pruned with a dynamic 25-mile bounding-box corridor search against composite-indexed station data, keeping queries sub-millisecond even across a 2,700-mile route — all documented with full OpenAPI/Swagger.",
    imageUrl: "/projects/fuel-route-optimizer.png",
    techStack: ["Django", "Django REST Framework", "OSRM", "Nominatim", "SQLite"],
    githubUrl: "https://github.com/abdulmoiz248/Fuel-Price-Estimator",
    category: "web",
    motivation:
      "This started as a practice run at writing production-grade Django — I wanted to prove I could design an API with real algorithmic constraints, like spatial pruning and corridor search, instead of just CRUD endpoints.",
    lessonLearnt:
      "Naive brute-force station lookups over a multi-thousand-mile route would have been far too slow; building the dynamic bounding-box corridor search taught me how much query performance comes down to giving the database the right indexes and filters up front, not just writing efficient application code.",
  },
  {
    title: "Fynix",
    description: "All-in-one personal finance, investing, and accounting app built for clarity and control",
    fullDescription:
      "Fynix consolidates a household's entire financial picture into one dashboard: smart-categorized transactions, real-time PSX portfolio tracking, mutual fund performance analysis, and automated dividend/tax calculations sit alongside invoice management, budget planning, recurring payment automation, and full double-entry accounting — ledgers, journals, balance sheets, and income statements included. Built with Next.js and TypeScript for a fast, single-page feel across every module.",
    imageUrl: "/projects/fynix.png",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
    githubUrl: "https://github.com/abdulmoiz248/Fynix",
    deployedUrl: "https://fynix-seven.vercel.app/",
    category: "web",
    motivation:
      "I was tracking my own PSX portfolio, budgets, and invoices across three different spreadsheets and apps, and got tired of it — Fynix is the single dashboard I wished existed.",
    lessonLearnt:
      "Building real accounting features like ledgers, journals, and balance sheets forced me to actually understand double-entry bookkeeping, not just approximate it — the domain knowledge ended up being harder than the code.",
  },
  {
    title: "BetterEveryday",
    description: "Personal growth OS with streak tracking, skill/project workflows, and AI weekly reviews",
    fullDescription:
      "BetterEveryday operationalizes the idea that small daily actions compound: users log reflections through tokenized check-in links, track skills and projects through their lifecycle, and get a weekly AI-generated 'brutal review' scored on depth, consistency, and variety of effort. A skill-gap engine cross-references check-ins, project updates, and optional GitHub/LeetCode activity to surface avoidance patterns — all running on Supabase Postgres with row-level security and GitHub Actions cron automation.",
    imageUrl: "/projects/better-everyday.png",
    techStack: ["Next.js", "Supabase", "TypeScript", "Gemini API", "GitHub Actions"],
    githubUrl: "https://github.com/abdulmoiz248/Better-Everyday",
    category: "web",
    motivation:
      "I kept starting habit trackers and abandoning them within a week, so I built BetterEveryday to hold myself accountable with something a plain checklist app couldn't do: an AI that reviews my week honestly instead of just congratulating me for showing up.",
    lessonLearnt:
      "Tuning the weekly review prompt to be genuinely useful rather than either falsely encouraging or needlessly harsh took several iterations — the 'brutal but fair' tone is much harder to hit consistently than either extreme.",
  },
  {
    title: "ProtoML",
    description: "Multi-agent system that discovers, scores, and summarizes new ML papers",
    fullDescription:
      "ProtoML automates the process of keeping up with ML research: Groq and Gemini agents pull new papers from arXiv, score and debate which ones matter, then process the PDFs into semantic embeddings and structured, readable summaries. Results land in Discord automatically, turning a manual literature review into a standing pipeline.",
    imageUrl: "/projects/protoml.png",
    techStack: ["Python", "arXiv API", "Groq API", "Gemini API", "Sentence Transformers", "PDF Processing"],
    githubUrl: "https://github.com/abdulmoiz248/ProtoML",
    category: "ml",
    motivation:
      "I wanted to stop missing relevant ML papers buried in the daily arXiv flood, so I built a pipeline that reads and triages them for me instead of the other way around.",
    lessonLearnt:
      "Letting two different LLM agents debate which papers matter produced noticeably better curation than a single scoring pass — disagreement between models turned out to be a useful signal, not just noise to average away.",
  },
 
  {
    title: "Creator Analytics Dashboard",
    description: "Real-time YouTube creator analytics dashboard for brand partnership teams",
    fullDescription:
      "Creator Analytics Dashboard answers the question brand partnership teams actually ask — which creators are worth the budget. Pick a niche, and a FastAPI backend pulls live channel and video stats from the YouTube Data API, computes engagement rate, extracts contact emails by regex, and flags red flags like suspicious subscriber counts or 90-day inactivity. A React + Recharts dashboard makes the results sortable and drillable, all for roughly 100 quota units per topic fetch.",
    imageUrl: "/projects/creator-analytics-dashboard.png",
    techStack: ["FastAPI", "React", "TypeScript", "SQLite", "YouTube Data API", "Recharts"],
    githubUrl: "https://github.com/abdulmoiz248/Creator-Analytics-Dashboard",
    category: "web",
    motivation:
      "A friend on a brand partnerships team described manually checking dozens of YouTube channels by hand for every campaign, and I realized that was a solvable data problem, not a people problem.",
    lessonLearnt:
      "YouTube's quota system forced real tradeoffs — I couldn't just fetch everything, so I had to think carefully about which API calls actually moved the needle on signal quality per quota unit spent.",
  },
  {
    title: "Weather Forecast Tracker",
    description: "Dockerized service that tracks how NWS forecasts drift over time",
    fullDescription:
      "Weather Forecast Tracker polls the weather.gov API on a schedule and stores a complete 72-hour forecast snapshot for each configured location on every cycle, instead of overwriting the last one. A FastAPI layer exposes a forecast-range query that shows exactly how much the predicted temperature for a given hour swung between polls — useful for measuring forecast reliability, not just reading today's weather.",
    imageUrl: "/projects/weather-forecast-tracker.png",
    techStack: ["Python", "FastAPI", "SQLAlchemy", "APScheduler", "Docker"],
    githubUrl: "https://github.com/abdulmoiz248/Weather-Forecast-Tracker",
    category: "web",
    motivation:
      "I was curious how much NWS forecasts actually change as the target hour approaches, and there was no easy way to see that — most weather apps just overwrite yesterday's forecast.",
    lessonLearnt:
      "Storing full snapshots instead of just the latest value turned out to be the entire point of the project — the moment I started keeping history, previously invisible forecast drift became obvious.",
  },
  {
    title: "Predator-Prey Simulation",
    description: "Parallelized ecosystem simulation with live visualization and AI-written reports",
    fullDescription:
      "An interactive predator-prey ecosystem simulation with a parallelized Python backend and a Next.js/TypeScript frontend streaming state over Socket.io in real time. Results compile into a PDF report with dynamic graphs and an AI-generated summary via the Gemini API — a parallel-computing coursework project that grew into a full-stack app.",
    imageUrl: "/projects/pdc.png",
    techStack: ["React", "TypeScript", "TailwindCSS", "Next.js", "Fast Api", "Multi Processing", "Socket.io"],
    githubUrl: "https://github.com/abdulmoiz248/Predator-Prey-Simulation",
    category: "web",
    motivation:
      "This was originally a parallel-computing coursework assignment, but I didn't want it to end as a script that prints numbers to a terminal — I wanted to actually watch the ecosystem evolve in real time.",
    lessonLearnt:
      "Streaming simulation state over Socket.io while the backend is doing heavy multiprocessing taught me a lot about not blocking the event loop — the visualization layer has very different performance requirements than the simulation core.",
  },
  {
    title: "Fear Insight",
    description: "Faith-driven streetwear brand blending fashion, storytelling, and clean commerce UX",
    fullDescription:
      "Fear Insight is a live streetwear storefront that pairs premium apparel with spiritual, self-expressive brand messaging. Built on Next.js, TailwindCSS, and Supabase, it prioritizes a seamless browse-to-checkout flow and meaningful copy over generic product-grid templates.",
    imageUrl: "/projects/fearinsight.png",
    techStack: ["Next.js", "TailwindCSS", "TypeScript", "Supabase"],
    githubUrl: "",
    deployedUrl: "https://fearinsight.com/",
    category: "web",
    motivation:
      "Fear Insight's founder wanted a storefront that felt like the brand's message, not a generic template — the brief was as much about tone and typography as it was about checkout flow.",
    lessonLearnt:
      "Working on a client project taught me to separate 'what looks good to me' from 'what serves the brand' — a lot of my first-draft design instincts got overridden by what actually matched the brand voice.",
  },
  {
    title: "Nexa Link",
    description: "Real-time chat app with instant messaging and group conversations",
    fullDescription:
      "Nexa Link is a real-time messaging platform built with a NestJS + Socket.io backend and a React/TypeScript frontend, supporting live one-on-one and group chats with instant delivery.",
    imageUrl: "/projects/nexalink.png",
    techStack: ["React", "TypeScript", "TailwindCSS", "Next.js", "NestJs", "Socket.io"],
    githubUrl: "https://github.com/abdulmoiz248/NexaLink-Frontend",
    category: "web",
    motivation:
      "I wanted hands-on experience with real-time systems beyond toy examples, so I built a full chat app instead of just a Socket.io demo.",
    lessonLearnt:
      "Handling reconnects and message ordering under flaky connections is where most of the real complexity lives — the happy path of real-time messaging is easy; the edge cases are not.",
  },
  {
    title: "Finance Flow Pro",
    description: "Full-stack personal finance app with dashboards, invoicing, and goal tracking",
    fullDescription:
      "Finance Flow Pro is a vibe-coded personal finance app covering spending dashboards, summaries, invoice generation, and goal tracking, with full dark/light theming. Built on Next.js and the Vercel AI SDK with MongoDB for persistence.",
    imageUrl: "/projects/finance.png",
    techStack: ["Next.js", "TypeScript", "Tailwind", "Vercel AI SDK", "MongoDB"],
    githubUrl: "https://github.com/abdulmoiz248/Finance-Flow-Pro",
    category: "web",
    motivation:
      "I wanted to experiment with AI-assisted, 'vibe coded' development on a non-trivial app and see how far I could get building a full finance tool primarily by iterating with an AI pair programmer.",
    lessonLearnt:
      "AI-assisted development sped up scaffolding dramatically but made me more disciplined about reviewing generated code line by line — trusting output blindly is where bugs sneak in.",
  },
  {
    title: "Haani's Couture",
    description: "Client storefront for a women's ready-to-wear pret brand with nationwide delivery",
    fullDescription:
      "Haani's Couture is a live e-commerce storefront for a Pakistani fashion brand selling original digitally printed, stitched ready-to-wear pret for women. Built on Next.js, it showcases collections in a clean, premium interface and supports ordering with nationwide delivery across Pakistan.",
    imageUrl: "/projects/haaniscouture.png",
    techStack: ["Next.js", "TypeScript", "TailwindCSS"],
    githubUrl: "",
    deployedUrl: "https://haaniscouture.com",
    category: "web",
    motivation:
      "The brand needed an online home that matched the premium feel of its collections, so customers across Pakistan could browse and order without relying on social media DMs.",
    lessonLearnt:
      "Delivering for a fashion client showed me how much product photography, typography, and spacing drive trust in a storefront — the brand experience matters as much as the checkout logic.",
  },
  {
    title: "NoteMind",
    description: "RAG-powered assistant that turns your notes into an answerable knowledge base",
    fullDescription:
      "NoteMind applies Retrieval-Augmented Generation to personal notes: a FastAPI + LangChain backend OCRs and embeds your notes into FAISS, then answers questions grounded in that indexed content via Gemini — turning a pile of notes into something you can actually query.",
    imageUrl: "/projects/notemind.png",
    techStack: ["Python", "FastAPI", "LangChain", "FAISS", "OCR", "Gemini"],
    githubUrl: "https://github.com/abdulmoiz248/NoteMind",
    category: "web",
    motivation:
      "My notes were scattered and unsearchable in any meaningful way, so I built a RAG pipeline that lets me ask questions against my own notes instead of scrolling through them.",
    lessonLearnt:
      "Chunking strategy mattered far more than model choice for answer quality — bad chunk boundaries produced confidently wrong answers no matter how good the underlying LLM was.",
  },
  {
    title: "Insightify",
    description: "AI-powered GitHub activity tracker with daily and monthly analytics",
    fullDescription:
      "Insightify runs on GitHub Actions to track your coding activity every day: it fetches commits, calculates coding hours, tracks languages used, and generates AI insights with Gemini. Daily progress lands in Discord, and a full monthly report with auto-generated charts arrives by email — a fully automated productivity mirror.",
    imageUrl: "/projects/insightify.png",
    techStack: ["Python", "GitHub Actions", "Gemini AI", "Discord API", "Matplotlib", "PyGithub"],
    githubUrl: "https://github.com/abdulmoiz248/Insightify",
    category: "automation",
    motivation:
      "I wanted an honest, automatic record of my coding activity instead of trusting my own memory of how productive a week was.",
    lessonLearnt:
      "Turning raw commit data into insight required filtering out noise — merge commits, dependency bumps, formatting-only changes — before the 'coding hours' metric meant anything.",
  },
  {
    title: "Rewise",
    description: "AI revision bot that turns Notion notes into spaced-repetition MCQs",
    fullDescription:
      "Rewise closes the loop between note-taking and actually remembering the material: it picks one Notion note at a time using spaced-repetition logic weighted by review history and confidence, generates 5–10 challenging MCQs with Gemini and LangChain, and sends them to Discord for distraction-free daily recall. Answered questions get archived back into Notion with explanations, and a live dashboard tracks overdue notes and confidence trends.",
    imageUrl: "/projects/rewise.png",
    techStack: ["Python", "Notion API", "Google Gemini", "LangChain", "GitHub Actions"],
    githubUrl: "https://github.com/abdulmoiz248/Rewise",
    category: "automation",
    motivation:
      "I kept writing detailed Notion notes and then never reviewing them, so I built Rewise to force spaced repetition on content I was otherwise going to forget.",
    lessonLearnt:
      "Generating genuinely challenging MCQs — not just fill-in-the-blank restatements of the note — needed much more prompt engineering than I expected; the first version was too easy to be useful for real recall testing.",
  },
  {
    title: "Joblyst",
    description: "Automated job hunting assistant tailored to Pakistan's job market",
    fullDescription:
      "Joblyst scrapes local career pages and LinkedIn, matches postings against your CV with sentence-transformer embeddings, filters by location (e.g., Lahore or remote), and delivers curated daily job alerts to Discord — generating tailored cover letters on demand to speed up applications.",
    imageUrl: "/projects/joblyst.png",
    techStack: ["Python", "BeautifulSoup", "Sentence Transformers", "Github Actions"],
    githubUrl: "https://github.com/abdulmoiz248/Joblyst",
    category: "automation",
    motivation:
      "Job hunting in Pakistan means checking a dozen scattered career pages by hand, so I built Joblyst to do that scanning and matching for me.",
    lessonLearnt:
      "Scraper reliability was the real bottleneck, not the matching logic — sites change their markup often enough that the scraping layer needed far more maintenance and error handling than I initially budgeted for.",
  },
  {
    title: "Scenario Lab",
    description: "AI-driven simulation engine that spins up subagents to model outcomes",
    fullDescription:
      "Scenario Lab turns a single prompt into a populated simulation: it spawns multiple subagents, runs them through a defined scenario, and reports back what happens to each one. Built with LangChain and PyTorch, it's designed for exploring second-order effects and surfacing AI-generated insight on situations that are hard to reason about from a single perspective.",
    imageUrl: "/projects/scenario-lab.png",
    techStack: ["Python", "Pytorch", "LangChain"],
    githubUrl: "https://github.com/abdulmoiz248/Scenario-Lab",
    category: "ai",
    motivation:
      "I wanted to explore whether spinning up multiple subagents to simulate a scenario could surface non-obvious second-order effects that a single-pass LLM prompt would miss.",
    lessonLearnt:
      "Agent-to-agent interactions are unpredictable in interesting ways — small prompt changes to one subagent could cascade into very different outcomes for the others, which made evaluation harder than building the simulation itself.",
  },
  {
    title: "SubSignal",
    description: "AI startup-idea scanner that mines Reddit and ranks the best ideas to Discord",
    fullDescription:
      "SubSignal scans top startup-focused subreddits daily, uses GROQ to filter each community down to its single most promising idea, then runs Gemini over the shortlist to validate market potential, feasibility, and competitive advantage. Ranked, formatted insights land straight in Discord — built for founders and indie hackers who want signal, not another feed to scroll.",
    imageUrl: "/projects/subsignal.png",
    techStack: ["Python", "GROQ API", "Gemini API", "Reddit API", "Discord Webhooks", "GitHub Actions"],
    githubUrl: "https://github.com/abdulmoiz248/SubSignal",
    category: "ai",
    motivation:
      "I wanted a way to filter startup-idea noise on Reddit down to the handful of posts actually worth a founder's attention, instead of scrolling ten subreddits a day.",
    lessonLearnt:
      "A two-stage pipeline — a cheap filter, then an expensive validation pass — turned out to be much more cost-effective than running the expensive model over everything, since most posts get eliminated by the first pass alone.",
  },
  {
    title: "Updates Bot",
    description: "Discord bot that turns raw daily notes and git commits into formatted updates",
    fullDescription:
      "Updates Bot removes the friction from daily status reporting: drop a raw update and Gemini reformats it into a clean Discord post, or let the bot read your GitHub commits automatically at 7 AM and post them for you. GitHub tokens are stored securely via Supabase, and the whole thing runs on Vercel for zero-maintenance daily reporting.",
    imageUrl: "/projects/updates-bot.png",
    techStack: ["Next.js", "Vercel", "Gemini AI", "Supabase", "TypeScript"],
    githubUrl: "https://github.com/abdulmoiz248/updates-bot",
    deployedUrl: "https://updates-bot.vercel.app/",
    category: "ai",
    motivation:
      "Writing daily internship updates by hand felt like busywork, so I automated the boring formatting step and let the bot pull straight from my actual commits.",
    lessonLearnt:
      "Storing GitHub tokens securely and handling API rate limits properly turned out to be a bigger engineering concern than the AI formatting itself — the 'simple' automation had real security surface area.",
  },
  {
    title: "GPTWrapped",
    description: "A Spotify-Wrapped-style year-in-review for your ChatGPT history",
    fullDescription:
      "GPT Wrapped turns a raw ChatGPT data export into a shareable, Spotify-Wrapped-style experience: it classifies your usage personality (Code Wizard, Creative Mind, Data Detective...), surfaces your longest streak, busiest times, favorite topics, and conversation depth, then renders it all as swipeable, downloadable slides via html2canvas.",
    imageUrl: "/projects/gpt-wrapped.png",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "React", "html2canvas"],
    githubUrl: "https://github.com/abdulmoiz248/Gpt-Wrap",
    deployedUrl: "https://gpt-wrap.vercel.app/",
    category: "web",
    motivation:
      "Spotify Wrapped made me want the same kind of reflective, shareable summary for how I actually use ChatGPT, so I built the tool I wished existed.",
    lessonLearnt:
      "Parsing arbitrary ChatGPT export JSON reliably was messier than expected — the export format has enough inconsistency across accounts and time periods that defensive parsing mattered more than the analytics logic itself.",
  },
  {
    title: "Partial Cross-Entropy Segmentation",
    description: "Research notebook on point-supervised segmentation with a U-Net",
    fullDescription:
      "A research-style notebook studying semantic segmentation when only sparse point labels are available instead of full masks. A custom Partial Focal Cross-Entropy loss trains on labeled pixels only, and four controlled experiments sweep point-label density, focal-loss gamma, U-Net depth, and semi-supervised pseudo-labeling — all evaluated against full ground-truth masks with a fixed, reproducible seed.",
    imageUrl: "/projects/partial-cross-entropy-segmentation.png",
    techStack: ["Python", "PyTorch", "U-Net", "scikit-learn"],
    githubUrl: "https://github.com/abdulmoiz248/Partial-Cross-Entropy-Segmentation",
    category: "ml",
    motivation:
      "Full pixel-level annotation for segmentation datasets is expensive and slow to produce, so I wanted to measure exactly how much accuracy you sacrifice — and how you can partially claw it back — when you only have sparse point labels.",
    lessonLearnt:
      "The focal loss gamma parameter had a much bigger effect on point-label performance than model depth did — tuning the loss function mattered more than making the network bigger, which ran counter to my initial assumption.",
  },
  {
    title: "Docgent",
    description: "AI document generator for assignments, reports, and invoices",
    fullDescription:
      "Docgent is an AI-powered writing assistant that produces professional, ready-to-submit Word documents — assignments, reports, and invoices — from a prompt, using Gemini and Grok to draft and structure content on a Next.js + TypeScript frontend.",
    imageUrl: "/projects/docgent.png",
    techStack: ["Next.js", "TypeScript", "Gemini API", "Grok"],
    githubUrl: "https://github.com/abdulmoiz248/Docgent",
    category: "web",
    motivation:
      "I was tired of formatting the same kinds of reports and invoices from scratch every time, so I built a tool that turns a prompt straight into a submittable Word document.",
    lessonLearnt:
      "Getting consistent Word document formatting out of an LLM's text output required a lot more structure in the prompt than free-form generation — I ended up constraining the model's output format much more tightly than I expected to need.",
  },
  {
    title: "Github-Agent",
    description: "AI agent that writes and pushes README files for your repos",
    fullDescription:
      "Github-Agent inspects a repository, detects its tech stack and core functionality, and generates a detailed, accurate README.md that it pushes back to GitHub automatically — built to keep documentation consistent across projects without the manual writing tax.",
    imageUrl: "/projects/agent.png",
    techStack: ["NextJs", "React", "TypeScript", "Gemini Api"],
    githubUrl: "https://github.com/abdulmoiz248/Github-Agent",
    category: "web",
    motivation:
      "I have too many repos with missing or stale READMEs, and writing them by hand is the kind of task I always deprioritize — so I built an agent to do it for me.",
    lessonLearnt:
      "Getting the agent to correctly infer a project's purpose from its file structure alone, without me writing a summary first, took more iteration on the analysis prompt than I expected.",
  },
  {
    title: "PDF Quiz App",
    description: "Ask your own PDFs questions and get instant, grounded answers",
    fullDescription:
      "PDF Quiz App turns any uploaded PDF into an interactive quiz surface: a Python document-QA backend built on HuggingFace models answers MCQ-style questions grounded in the document's actual content, served through a Next.js/Tailwind frontend.",
    imageUrl: "/projects/quiz-app.png",
    techStack: ["Next.js", "Tailwind", "Python", "HuggingFace"],
    githubUrl: "https://github.com/abdulmoiz248/Quiz-App",
    category: "web",
    motivation:
      "Studying from long PDFs is slow, and I wanted a way to quiz myself on the actual content instead of just re-reading it passively.",
    lessonLearnt:
      "Keeping generated questions grounded in the source document — instead of the model hallucinating plausible-sounding but wrong questions — was the main engineering challenge, not the UI.",
  },
  {
    title: "Broken Bone Detection",
    description: "Deep learning pipeline for classifying X-ray bone fractures",
    fullDescription:
      "A TensorFlow computer-vision pipeline trained on labeled X-ray data to classify bone fractures, with OpenCV preprocessing and Matplotlib-driven evaluation metrics to validate model performance.",
    imageUrl: "/projects/broken-bone.png",
    techStack: ["Python", "TensorFlow", "OpenCV", "Matplotlib"],
    githubUrl: "https://github.com/abdulmoiz248/Broken-Bone-Detection",
    category: "ml",
    motivation:
      "I wanted hands-on experience applying computer vision to a real diagnostic problem instead of another generic image classifier, so I picked X-ray fracture detection.",
    lessonLearnt:
      "Preprocessing quality mattered enormously — inconsistent X-ray contrast and cropping hurt accuracy more than any architecture change I tried, which pushed me to invest more time in OpenCV preprocessing than model tuning.",
  },
  {
    title: "Personal Assistant",
    description: "Discord-based assistant for email automation, finance tracking, and daily reminders",
    fullDescription:
      "A smart Discord assistant that automates email handling, tracks income and expenses into monthly statements, sends daily LeetCode challenges to keep coding skills sharp, and reminds you about upcoming deadlines and birthdays — built with Next.js, TypeScript, and Nodemailer.",
    imageUrl: "/projects/assistant.png",
    techStack: ["Next.js", "TypeScript", "Nodemailer"],
    githubUrl: "https://github.com/abdulmoiz248/Ai-Assistant-",
    category: "web",
    motivation:
      "I wanted a single Discord bot that handled the small recurring admin tasks in my life — email, expense tracking, reminders — instead of juggling separate apps for each.",
    lessonLearnt:
      "Building around Discord as the interface instead of a custom UI turned out to be a great constraint — it forced me to keep every feature simple enough to work as a chat command.",
  },
  {
    title: "GPT Emailer Extension",
    description: "Chrome extension that drafts and sends context-aware emails from ChatGPT",
    fullDescription:
      "A Chrome extension that bridges ChatGPT and Gmail: it generates context-aware email drafts directly from a ChatGPT conversation and sends them via Nodemailer without leaving the browser.",
    imageUrl: "/projects/gpt-email.png",
    techStack: ["React", "TypeScript", "TailwindCSS", "Next.js", "Nodemailer"],
    githubUrl: "https://github.com/abdulmoiz248/Gpt-Emailer-Extension",
    category: "web",
    motivation:
      "I was already using ChatGPT to draft emails and then manually copying them into Gmail, so I built the extension to close that gap directly in the browser.",
    lessonLearnt:
      "Chrome extension permissions and content-script injection had a steeper learning curve than the email-generation logic — browser extension development has its own quirks that regular web development doesn't prepare you for.",
  },
  {
    title: "BakeBot",
    description: "AI baking assistant that chats you through recipes and technique",
    fullDescription:
      "BakeBot is a conversational baking assistant built with LangChain and an Express.js backend, giving a React frontend to ask baking questions and get recipe-aware, step-by-step guidance in a chat interface.",
    imageUrl: "/projects/bake-bot.png",
    techStack: ["React", "Express.js", "Langchain", "JavaScript"],
    githubUrl: "https://github.com/abdulmoiz248/Bake-Bot",
    category: "web",
    motivation:
      "Baking recipes rarely explain the 'why' behind a technique, and I wanted a chat assistant that could answer the follow-up questions a static recipe never does.",
    lessonLearnt:
      "Getting LangChain to maintain useful context across a multi-turn baking conversation — remembering what recipe you're on, what substitutions you've already made — needed more explicit state management than I expected from an out-of-the-box chain.",
  },
  {
    title: "E-Commerce System (MS SQL Project)",
    description: "Full-featured e-commerce database with inventory, orders, and BI",
    fullDescription:
      "A relational e-commerce backend built in MS SQL covering inventory, orders, and payments, with additional views and queries built out for business-intelligence-style analytics — modeled and diagrammed in Lucidchart.",
    imageUrl: "/projects/e-com-sql.png",
    techStack: ["MS SQL", "Lucide Chart"],
    githubUrl: "https://github.com/abdulmoiz248/MS-SQL-Project",
    category: "db",
    motivation:
      "This was a database-design-focused coursework project, and I wanted to go beyond a bare schema into something with real BI-style queries and views on top.",
    lessonLearnt:
      "Normalization tradeoffs became very concrete here — a fully normalized schema made some of the analytics queries painfully slow, which taught me why selective denormalization exists in real systems.",
  },
  {
    title: "Acne Detection",
    description: "Computer vision pipeline that identifies and classifies acne lesions",
    fullDescription:
      "A PyTorch and OpenCV pipeline that detects and classifies acne lesions in photographs — applying object-detection techniques to a real dermatological use case.",
    imageUrl: "/projects/acne-detection.png",
    techStack: ["Python", "Pytorch", "OpenCV"],
    githubUrl: "https://github.com/abdulmoiz248/Acne-Detection",
    category: "ml",
    motivation:
      "I wanted to apply object detection to a real dermatological use case rather than another generic classification dataset.",
    lessonLearnt:
      "Class imbalance between clear skin and lesion regions skewed early results badly — addressing it properly mattered more to final accuracy than any hyperparameter tuning.",
  },
  {
    title: "Dental Detection",
    description: "Computer vision pipeline that identifies dental issues from X-rays",
    fullDescription:
      "A PyTorch and OpenCV pipeline that identifies and classifies dental issues in X-ray photographs, mirroring the acne-detection approach for a different diagnostic domain.",
    imageUrl: "/projects/dental-detection.png",
    techStack: ["Python", "Pytorch", "OpenCV"],
    githubUrl: "https://github.com/abdulmoiz248/Dental-Xray-Detection",
    category: "ml",
    motivation:
      "After building the acne detection pipeline, I wanted to see how the same detection approach transferred to a very different imaging domain — dental X-rays.",
    lessonLearnt:
      "X-ray images needed a different preprocessing pipeline than photographs — reusing the acne-detection approach directly didn't work until I adjusted for the different contrast and noise characteristics of X-ray imagery.",
  },
  {
    title: "Customer Churn Prediction",
    description: "Neural network that predicts which customers are about to leave",
    fullDescription:
      "A PyTorch neural network trained on historical customer data to predict churn likelihood, giving businesses a ranked view of which customers are at risk before they leave.",
    imageUrl: "/projects/customer-churn.png",
    techStack: ["Python", "Pytorch", "NN"],
    githubUrl: "https://github.com/abdulmoiz248/Customer-Churn-Detection",
    category: "ml",
    motivation:
      "Churn prediction is a classic applied ML problem, and I wanted a from-scratch PyTorch implementation to really understand what a production churn model has to account for.",
    lessonLearnt:
      "Feature engineering — recency, frequency, and engagement trends — moved the needle far more than model architecture; a simple network with good features outperformed a more complex one with raw features.",
  },
  {
    title: "Fashion MNIST Classification",
    description: "Deep learning classifier for the Fashion MNIST dataset",
    fullDescription:
      "A PyTorch and OpenCV image classification pipeline trained to categorize fashion items in the Fashion MNIST dataset — a foundational deep-learning exercise in convolutional classification.",
    imageUrl: "/projects/fm.png",
    techStack: ["Python", "Pytorch", "OpenCV"],
    githubUrl: "https://github.com/abdulmoiz248/Fashion-Mnist",
    category: "ml",
    motivation:
      "This was a foundational exercise to build convolutional classification intuition from the ground up before tackling harder computer-vision problems.",
    lessonLearnt:
      "Even on a 'solved' dataset like Fashion MNIST, small architecture and augmentation choices had a surprisingly large effect on accuracy — a good reminder that fundamentals matter even on toy problems.",
  },
  {
    title: "Question Answering System",
    description: "NLP pipeline that answers user queries using an LSTM model",
    fullDescription:
      "A PyTorch LSTM-based question-answering system that processes natural language queries and returns relevant answers, built as a hands-on exploration of sequence models before transformer-based QA.",
    imageUrl: "/projects/qa.png",
    techStack: ["Python", "Pytorch", "LSTM"],
    githubUrl: "https://github.com/abdulmoiz248/Question-Answering-System",
    category: "ml",
    motivation:
      "I wanted to understand sequence models from first principles by building an LSTM-based QA system before reaching for transformer-based approaches.",
    lessonLearnt:
      "LSTMs struggle to retain context over longer passages — watching that limitation firsthand made the motivation behind attention mechanisms and transformers click in a way reading about them never did.",
  },
  {
    title: "Next Word Prediction",
    description: "LSTM language model that predicts the next word in a sequence",
    fullDescription:
      "A PyTorch LSTM model trained to predict the next word given a sequence of input text — a core language-modeling exercise in sequential prediction.",
    imageUrl: "/projects/next-word.png",
    techStack: ["Python", "Pytorch", "LSTM"],
    githubUrl: "https://github.com/abdulmoiz248/Next-Word-Predictor",
    category: "ml",
    motivation:
      "Next-word prediction is the simplest possible entry point into language modeling, and I wanted to build one from scratch to understand the mechanics underneath tools like autocomplete.",
    lessonLearnt:
      "Training stability was more finicky than expected — gradient clipping and learning rate scheduling made a bigger difference to convergence than I anticipated for a model this small.",
  },
  {
    title: "COMSATS CGPA Calculator",
    description: "Deployed GPA/CGPA calculator tailored to COMSATS' grading scheme",
    fullDescription:
      "A lightweight, deployed CGPA/GPA calculator built for COMSATS students, with per-semester progress bars and a responsive vanilla HTML/CSS/JS UI — no framework overhead for a tool that needs to load instantly.",
    imageUrl: "/projects/cgpa-calculator.png",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/abdulmoiz248/COMSATS-CGPA-Calculator",
    deployedUrl: "https://abdulmoiz248.github.io/COMSATS-CGPA-Calculator/",
    category: "web",
    motivation:
      "Every semester I saw classmates doing CGPA math by hand or in a shared spreadsheet, so I built a tool tailored to COMSATS' exact grading scheme.",
    lessonLearnt:
      "Keeping it framework-free was a deliberate choice — for a tool this simple, vanilla HTML/CSS/JS loaded faster and was easier for other students to fork and tweak than a full framework setup would have been.",
  },
  {
    title: "FOOBER",
    description: "Ride-hailing-style food app connecting ordering, pickup, and dine-in",
    fullDescription:
      "FOOBER integrates food ordering with rider pickup and a dine-in handoff in one flow, built in Java/JavaFX as a DSA-and-OOP-heavy coursework project — proof that a full multi-actor delivery flow can be modeled cleanly with core data structures.",
    imageUrl: "/projects/Foober.jpeg",
    techStack: ["Java", "Javafx", "DSA", "OOP"],
    githubUrl: "https://github.com/abdulmoiz248/FOOBER",
    category: "web",
    motivation:
      "This DSA coursework project needed a realistic multi-actor system, so I modeled a food-delivery flow — ordering, rider pickup, dine-in — instead of a toy example.",
    lessonLearnt:
      "Picking the right data structure for each actor, like queues for orders and stacks for notifications, forced me to think about access patterns first and implementation second — which is the habit the assignment was actually trying to teach.",
  },
  {
    title: "Twiiter Clone",
    description: "DSA coursework project rebuilding core Twitter mechanics from scratch",
    fullDescription:
      "A Twitter clone built to demonstrate core data structures in practice: user IDs via linked list, tweets via queue, notifications via stack, and file handling for persistence — all in Java/JavaFX.",
    imageUrl: "/projects/twiiter.png",
    techStack: ["Java", "JavaFx"],
    githubUrl: "https://github.com/abdulmoiz248/Twitter-clone?tab=readme-ov-file#twitter-clone-project",
    category: "dsa",
    motivation:
      "I wanted to see how far core data structures alone could get you toward a recognizable social app, without a database or ORM to lean on.",
    lessonLearnt:
      "File-based persistence exposed just how much a real database quietly handles for you — concurrency, indexing, querying — that I had to reimplement by hand here, even in miniature.",
  },
  {
    title: "Sudoku Solver with GUI",
    description: "Interactive Sudoku solver, generator, and playable board in JavaFX",
    fullDescription:
      "A JavaFX Sudoku app that both solves and generates puzzles, wrapped in a clean playable UI — covering constraint-solving logic alongside real desktop GUI work.",
    imageUrl: "/projects/sudoku.png",
    techStack: ["Java", "JavaFX"],
    githubUrl: "https://github.com/abdulmoiz248/Sudoku",
    category: "web",
    motivation:
      "I wanted to pair a constraint-solving algorithm with an actual playable interface instead of leaving the solver as a console script.",
    lessonLearnt:
      "Generating valid, uniquely-solvable puzzles was harder than solving them — the generator needed its own correctness checks to avoid producing boards with multiple solutions.",
  },
  {
    title: "Cui Skill Bank",
    description: "Console app that matches employees by complementary skills",
    fullDescription:
      "Cui Skill Bank is a console-based Java OOP project where employees register skills they have and skills they want to learn, and staff match people with complementary skill sets. A director dashboard surfaces match statistics, and a query system lets employees raise questions staff can resolve — a small but complete ecosystem for skill development.",
    imageUrl: "/projects/skill-bank.png",
    techStack: ["Java", "OOP"],
    githubUrl: "https://github.com/abdulmoiz248/Cui-Skill-Bank",
    category: "oop",
    motivation:
      "This was my first real OOP assignment, and I wanted the system to model something with genuine multi-role interaction — employees, staff, and a director — rather than a single-actor CRUD app.",
    lessonLearnt:
      "Designing clean class boundaries between the employee, staff, and director roles taught me more about encapsulation than any lecture had — getting the responsibilities right up front saved a lot of rework later.",
  },
  {
    title: "BMI Calculator with JavaFX",
    description: "JavaFX BMI tracker with historical logging and category breakdowns",
    fullDescription:
      "A JavaFX BMI calculator that categorizes results into standard health ranges and logs every calculation to a file, with a tabular view for tracking BMI trends over time — built to demonstrate OOP and file-handling fundamentals.",
    imageUrl: "/projects/bmi-calculator.jpeg",
    techStack: ["Java", "JavaFX", "File Handling", "OOP"],
    githubUrl: "https://github.com/abdulmoiz248/BMI-Calculator",
    category: "oop",
    motivation:
      "I wanted a small, complete project to practice OOP and file handling together rather than in isolation — a BMI tracker with history was a natural fit.",
    lessonLearnt:
      "Persisting and re-displaying historical records in a tabular JavaFX view took more UI-layer work than the BMI calculation logic itself, which was a useful reminder that most app complexity lives in state and display, not the core algorithm.",
  },
  {
    title: "Careem Backend System",
    description: "C++ backend simulating core ride-hailing logic end-to-end",
    fullDescription:
      "A C++ console application simulating Careem's backend: user registration and login, pickup/drop-off selection, distance-and-time-based fare calculation, and driver/vehicle allocation — a full request-to-ride flow built on file handling and programming fundamentals.",
    imageUrl: "/projects/careem.png",
    techStack: ["C++", "File Handling"],
    githubUrl: "https://github.com/abdulmoiz248/Careem-Backend",
    category: "pf",
    motivation:
      "I wanted to simulate a real ride-hailing backend's core logic in C++ to practice translating a business flow into structured, file-backed code.",
    lessonLearnt:
      "Fare calculation looked trivial on paper but had more edge cases than expected once distance, time, and allocation logic all had to interact correctly — programming fundamentals problems are rarely as simple as they first appear.",
  },
  {
    title: "LeetCode Solutions",
    description: "Curated solutions to every LeetCode problem I've attempted",
    fullDescription:
      "A growing collection of efficient, attempted LeetCode solutions across Java, JavaScript, and Python, organized for quick reference and comparison across languages.",
    imageUrl: "/projects/leetcode.jpeg",
    techStack: ["Java", "JavaScript", "Python", "DSA"],
    githubUrl: "https://github.com/abdulmoiz248/LeetCode-Attempts",
    category: "dsa",
    motivation:
      "Consistent LeetCode practice was the most direct way to sharpen my DSA fundamentals, and keeping solutions in one repo let me track how my approach to the same problem types improved over time.",
    lessonLearnt:
      "Solving the same category of problem in Java, JavaScript, and Python highlighted how much language choice affects idiomatic solutions — the 'best' approach isn't always portable across languages.",
  },
  {
    title: "AI Tic Tac Toe",
    description: "Tic Tac Toe with a Gemini-powered opponent that actually plays to win",
    fullDescription:
      "A browser Tic Tac Toe game where the opponent's moves are generated by the Gemini API instead of a hardcoded minimax table — a small experiment in swapping classic game AI for an LLM-driven one.",
    imageUrl: "/projects/tic.png",
    techStack: ["JavaScript", "HTML", "CSS", "Gemini API"],
    githubUrl: "https://github.com/abdulmoiz248/Tick-Tac-Toe?tab=readme-ov-file#tic-tac-toe-game-with-gemini-api",
    category: "web",
    motivation:
      "Tic Tac Toe already has a solved-game AI in minimax, so I wanted to see what happens when you swap that out for an LLM opponent instead — a small experiment in AI reasoning versus classical game theory.",
    lessonLearnt:
      "An LLM-driven opponent is a genuinely different kind of 'AI' than minimax — it's more exploitable in some ways and surprisingly resilient in others, which made for a more interesting comparison than I expected going in.",
  },
]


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
    motivation: "",
    lessonLearnt: "",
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
  },
]

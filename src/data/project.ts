
export const projects = [
 
  {
    title: "Tasks by AION",
    description: "AI-Powered Automation Platform",
    fullDescription:
      "Aion Tasks is an AI-powered automation platform built to streamline documentation, research, and productivity workflows. The system allows users to upload document templates and dynamically generate content using AI, create on-brand AI-generated slide decks, intelligently expand spreadsheets with pattern detection, and run advanced research that delivers instant insights via webhooks. It integrates multiple AI engines to deliver faster, smarter task execution with a focus on automation at scale.",
    imageUrl: "/projects/aion.png",
    techStack: ["React", "Netlify", "OpenAI", "Claude", "Perplexity"],
    githubUrl: "",
    deployedUrl: "https://tasks.go-aion.com/login",
    category: "ai",
   motivation:"",
   lessonLearnt:""
  },
  {
    title: "Zero Limit Apparel",
    description: "E-Commerce Platform",
    fullDescription:
      "Zero Limit Apparel is an e-commerce platform project I developed, which involves building a seamless online shopping experience. The website is deployed using Next.js and MongoDB, providing users with an intuitive interface for browsing and purchasing products. Since deployment, the site has attracted over 1,500 visitors, demonstrating its functionality and reach",
    imageUrl: "/projects/dark.jpeg",
    techStack: ["React", "TypeScript", "TailwindCSS", "Next.js", "MongoDB"],
    githubUrl: "https://github.com/abdulmoiz248/Zero-Limit",
    deployedUrl: "https://zero-limit.vercel.app",
    category: "web",
  },
  
  {
    title: "Personal Assistant",
    description:
      "Your Ultimate Discord Personal Assistant – Automate Tasks, Manage Finances, and Boost Productivity",
    fullDescription: `A smart Discord-based assistant designed to streamline productivity and daily management. It automates email handling, tracks income and expenses, and generates monthly income statements. The assistant also sends daily LeetCode challenges to keep coding skills sharp and provides task reminders for events, deadlines, and birthdays.`,
    imageUrl: "/projects/assistant.png",
    techStack: ["Next.js", "TypeScript", "Nodemailer"],
    githubUrl: "https://github.com/abdulmoiz248/Ai-Assistant-",
    category: "web",
  },
  {

  title: "Fear Insight",
  description: "Premium Streetwear Apparel Brand",
  fullDescription:
    "Fear Insight is a faith‑driven streetwear brand, offering premium quality clothing that blends fashion with spiritual inspiration and bold self‑expression. The platform allows users to browse and shop a curated collection of apparel. Built with Next.js and backed by modern web tech, the store emphasises quality fabrics, meaningful brand messaging, and a seamless shopping experience.",
  imageUrl: "/projects/fearinsight.png",
  techStack: ["Next.js", "TailwindCSS", "TypeScript", "Supabase"], 
  githubUrl: "",         // not publicly shared
  deployedUrl: "https://fearinsight.com/",
  category: "web"
}
,
{
  "title": "ProtoML",
  "description": "Automated ML Research Paper Analysis with Multi-Agent System",
  "fullDescription": "ProtoML is an intelligent system leveraging Groq and Gemini AI agents to automatically discover, analyze, and summarize the latest machine learning research papers from arXiv. It features multi-agent scoring, debates for paper selection, PDF processing, semantic embeddings, structured report generation, and Discord integration for automated notifications.",
  "imageUrl": "/projects/protoml.png",
  "techStack": ["Python",  "arXiv API", "Groq API", "Gemini API", "Sentence Transformers", "PDF Processing"],
  "githubUrl": "https://github.com/abdulmoiz248/ProtoML",
  "category": "ml"
}
,
  {
    title: "Predator-Prey Simulation",
    description: "Parallel Computing Project",
    fullDescription:
      "Built an interactive, parallelized ecosystem simulation using Python (backend) and TypeScript (frontend). Integrated real-time visualization, PDF report generation with dynamic graphs, and AI-powered summary using Gemini API.",
    imageUrl: "/projects/pdc.png",
    techStack: ["React", "TypeScript", "TailwindCSS", "Next.js", "Fast Api", "Multi Processing", "Socket.io"],
    githubUrl: "https://github.com/abdulmoiz248/Predator-Prey-Simulation",
    category: "web",
  },
  {
  "title": "Fynix",
  "description": "All-in-one personal finance, investing, and accounting app built for clarity and control.",
  "fullDescription": "Fynix is a modern finance management platform built with Next.js that lets you track everything at a glance. It covers daily transactions with smart categorization, real-time Pakistan Stock Exchange (PSX) portfolio tracking, mutual fund performance analysis, and automated dividend calculations with tax insights. Fynix also includes invoice management with reminders, budget planning with deep analytics, recurring payment automation, smart notifications for financial events, and complete accounting books including ledgers, journals, balance sheets, and income statements — all in one clean dashboard.",
  "imageUrl": "/projects/fynix.png",
  "techStack": ["Next.js", "TypeScript", "Tailwind CSS", "Node.js"],
  "githubUrl": "https://github.com/abdulmoiz248/Fynix",
  deployedUrl: "https://fynix-seven.vercel.app/",
  "category": "web"
}
,
  {
  title: "Insightify",
  description: "AI-powered GitHub activity analytics and insights platform",
  fullDescription:
    "An intelligent automated tracking system that monitors your GitHub coding activity daily and provides comprehensive analytics. It automatically fetches commits, calculates coding hours, tracks languages used, and generates AI-powered insights using Google Gemini. The platform delivers beautiful daily progress notifications via Discord and monthly comprehensive reports via email with auto-generated charts. Built with Python and GitHub Actions for complete automation, it helps developers understand their productivity patterns and maintain coding streaks.",
  imageUrl: "/projects/insightify.png",
  techStack: ["Python", "GitHub Actions", "Gemini AI", "Discord API", "Matplotlib", "PyGithub"],
  githubUrl: "https://github.com/abdulmoiz248/Insightify",
  category: "automation",
},
{
  title: "Joblyst",
  description: "Automated AI-powered job hunting and resume matching for Pakistan",
  fullDescription:
    "Job Hunt Assistant is an intelligent automation tool that streamlines the job search process for Pakistani developers. It automatically scrapes multiple local career pages and LinkedIn to find relevant job opportunities based on your CV. The system matches job requirements with your resume, filters remote and location-based roles (e.g., Lahore or remote), and delivers daily curated job alerts directly to Discord. When required, it also generates tailored cover letters to speed up applications, enabling a low-effort, high-consistency job hunting workflow.",
  imageUrl: "/projects/joblyst.png",
  techStack: [
    "Python",
    "BeautifulSoup",
  "Sentence Transformers",
  "Github Actions",
  ],
  githubUrl: "https://github.com/abdulmoiz248/Joblyst",
  category: "automation",
}
,
{
  title: "Rewise",
  description: "AI-powered smart revision bot for automated active recall from Notion notes",
  fullDescription:
    "Rewise is an intelligent revision automation system that transforms your Notion notes into interview-level MCQs using AI. It intelligently selects one note at a time using spaced repetition logic based on review history and confidence scores. The system generates 5–10 challenging, non-trivial MCQs, sends questions to Discord for distraction-free daily revision, and archives full questions with answers and explanations back into Notion. A live analytics dashboard tracks review frequency, overdue notes, confidence trends, and overall learning progress. Built for consistent, high-quality active recall without manual effort.",
  imageUrl: "/projects/rewise.png",
  techStack: [
    "Python",
    "Notion API",
    "Google Gemini",
    "LangChain",
    "GitHub Actions",
  ],
  githubUrl: "https://github.com/abdulmoiz248/Rewise",
  category: "automation",
}
,
   {
    title: "Github-Agent",
    description: "AI Agents that generate and push readme files for my repos",
    fullDescription:
      "An intelligent AI-powered agent designed to analyze GitHub repositories and streamline project management. It automatically detects the tech stack and core functionality of any project, generates a detailed README.md file, and publishes it on GitHub. The agent simplifies documentation, ensures consistency across projects, and saves developers significant time.",
    imageUrl: "/projects/agent.png",
    techStack: ["NextJs", "React", "TypeScript", "Gemini Api"],
    githubUrl: "https://github.com/abdulmoiz248/Github-Agent",
    category: "web",
  },
  {
    title: "LeetCode Solutions",
    description: "Solution of all my leetcode attempted questions",
    fullDescription:
      "LeetCode Solutions is a curated collection of my attempted problems on LeetCode, showcasing efficient solutions in Java, JavaScript, and Python.",
    imageUrl: "/projects/leetcode.jpeg",
    techStack: ["Java", "JavaScript", "Python", "DSA"],
    githubUrl: "https://github.com/abdulmoiz248/LeetCode-Attempts",
    category: "dsa",
  },
  {
  "title": "GPTWrapped",
  "description": "ChatGPT Year in Review",
  "fullDescription": "GPT Wrapped is a Next.js application that analyzes your ChatGPT conversation history and generates a beautiful, shareable 'Wrapped' experience—similar to Spotify Wrapped. Upload your ChatGPT export and discover personalized insights including your usage personality type (Code Wizard, Creative Mind, Data Detective, etc.), longest usage streak, most active times and days, conversation depth, top discussion topics, and much more. The app features a beautiful gradient interface with swipeable slides, comprehensive analytics, and the ability to download and share your Wrapped as an image. Built for ChatGPT users who want to visualize and celebrate their AI journey throughout the year.",
  "imageUrl": "/projects/gpt-wrapped.png",
  "techStack": ["Next.js", "TypeScript", "Tailwind CSS", "React", "html2canvas"],
  "githubUrl": "https://github.com/abdulmoiz248/Gpt-Wrap",
  "deployedUrl": "https://gpt-wrap.vercel.app/",
  "category": "web"
},
 {
  "title": "Acne Detection",
  "description": "AI-powered acne detection pipeline",
  "fullDescription": "Acne Detection is a machine learning-based application that uses computer vision to identify and classify acne lesions in photographs.",
  "imageUrl": "/projects/acne-detection.png",
  "techStack": ["Python", "Pytorch", "OpenCV"],
  "githubUrl": "https://github.com/abdulmoiz248/Acne-Detection",
  "category": "ml"
}
,
 {
  "title": "Dental Detection",
  "description": "AI-powered dental detection pipeline",
  "fullDescription": "Dental Detection is a machine learning-based application that uses computer vision to identify and classify dental issues in photographs.",
  "imageUrl": "/projects/dental-detection.png",
  "techStack": ["Python", "Pytorch", "OpenCV", ],
  "githubUrl": "https://github.com/abdulmoiz248/Dental-Xray-Detection",
  "category": "ml"
},
 {
  "title": "Fashion MNIST Classification",
  "description": "AI-powered fashion image classification pipeline",
  "fullDescription": "Fashion MNIST Classification is a machine learning-based application that uses deep learning to classify fashion items in the MNIST dataset.",
  "imageUrl": "/projects/fm.png",
  "techStack": ["Python", "Pytorch", "OpenCV", ],
  "githubUrl": "https://github.com/abdulmoiz248/Fashion-Mnist",
  "category": "ml"
},
 {
  "title": "Question Answering System",
  "description": "AI-powered question answering pipeline",
  "fullDescription": "The Question Answering System is a machine learning-based application that uses natural language processing to provide accurate answers to user queries.",
  "imageUrl": "/projects/qa.png",
  "techStack": ["Python", "Pytorch", "LSTM" ],
  "githubUrl": "https://github.com/abdulmoiz248/Question-Answering-System",
  "category": "ml"
},
{
  "title": "Next Word Prediction",
  "description": "AI-powered next word prediction pipeline",
  "fullDescription": "Next Word Prediction is a machine learning-based application that uses natural language processing to predict the next word in a sequence.",
  "imageUrl": "/projects/next-word.png",
  "techStack": ["Python", "Pytorch", "LSTM" ],
  "githubUrl": "https://github.com/abdulmoiz248/Next-Word-Predictor",
  "category": "ml"
},




{
  "title": "Scenario Lab",
  "description": "A simulation engine by AI agents",
  "fullDescription": "Scenario Lab is an AI-driven simulation engine that creates dynamic, interactive scenarios based on user prompts. It create multiple subagents and simulate what will happen to them under certain scenario and give insights about the scenario.",
  "imageUrl": "/projects/scenario-lab.png",
  "techStack": ["Python", "Pytorch", "LangChain" ],
  "githubUrl": "https://github.com/abdulmoiz248/Scenario-Lab",
  "category": "ai"
},

  {
    title: "Docgent",
    description: "Smart document generator for assignments, reports, and invoices",
    fullDescription:
      "Docgent is an AI-powered document generation assistant built to create professional Word documents like assignments, reports, and invoices.",
    imageUrl: "/projects/docgent.png",
    techStack: ["Next.js", "TypeScript", "Gemini API", "Grok"],
    githubUrl: "https://github.com/abdulmoiz248/Docgent",
    category: "web",
  },
  {
    title: "NoteMind",
    description: "RAG-powered intelligent note assistant",
    fullDescription:
      "NoteMind is a smart note assistant built using Retrieval-Augmented Generation (RAG).",
    imageUrl: "/projects/notemind.png",
    techStack: ["Python", "FastAPI", "LangChain", "FAISS", "OCR", "Gemini"],
    githubUrl: "https://github.com/abdulmoiz248/NoteMind",
    category: "web",
  },
  {
  "title": "SubSignal",
  "description": "AI-powered startup idea analyzer that discovers, validates, and ranks the best business ideas from Reddit — delivered straight to Discord.",
  "fullDescription": "SubSignal is an automated AI-driven startup idea analysis system that scans top Reddit communities for fresh ideas, filters the most promising ones using GROQ, and performs deep validation and ranking with Gemini. Every day, it fetches top posts from startup-focused subreddits, intelligently selects the best idea per community, evaluates market potential, feasibility, competitive advantage, and future outlook, then sends beautifully formatted, ranked insights directly to Discord. Designed for founders, indie hackers, and builders who want signal over noise.",
  "imageUrl": "/projects/subsignal.png",
  "techStack": ["Python", "GROQ API", "Gemini API", "Reddit API", "Discord Webhooks", "GitHub Actions"],
  "githubUrl": "https://github.com/YOUR_USERNAME/SubSignal",
  "category": "ai"
}
,
  {
  
  title: "Updates Bot",
  description: "AI-Powered Discord Update Automation",
  fullDescription:
    "Updates Bot is a Discord automation tool I built to streamline daily internship updates. Instead of manually formatting messages, you can drop your raw update and the bot leverages Gemini AI to craft a perfectly formatted post. Additionally, it stores your GitHub access token securely and automatically reads your daily git commit messages at 7 AM, sending them as updates to the designated Discord channel. Currently deployed on Vercel, the bot is built for efficiency, automation, and stress-free daily reporting.",
  imageUrl: "/projects/updates-bot.png",
  techStack: ["Next.js", "Vercel", "Gemini AI", "Supabase", "TypeScript"],
  githubUrl: "https://github.com/abdulmoiz248/updates-bot",
  deployedUrl: "https://updates-bot.vercel.app/",
  category: "ai"
},
{
  "title": "Customer Churn Prediction",
  "description": "AI-powered customer churn prediction pipeline",
  "fullDescription": "Customer Churn Prediction is a machine learning-based application that uses historical data to predict the likelihood of a customer discontinuing their service.",
  "imageUrl": "/projects/customer-churn.png",
  "techStack": ["Python", "Pytorch", "NN" ],
  "githubUrl": "https://github.com/abdulmoiz248/Customer-Churn-Detection",
  "category": "ml"
},

  {
    title: "Twiiter Clone",
    description: "DSA Semester Project implementing various data structures",
    fullDescription:
      "User IDs via linked list, tweets via queue, notifications via stack, file handling for persistence.",
    imageUrl: "/projects/twiiter.png",
    techStack: ["Java", "JavaFx"],
    githubUrl: "https://github.com/abdulmoiz248/Twitter-clone?tab=readme-ov-file#twitter-clone-project",
    category: "dsa",
  },
  {
    title: "FOOBER",
    description: "Your Food, Your Way, Your Ride!!",
    fullDescription:
      "Integrated food ordering with rider pickup to dine-in experience.",
    imageUrl: "/projects/Foober.jpeg",
    techStack: ["Java", "Javafx", "DSA", "OOP"],
    githubUrl: "https://github.com/abdulmoiz248/FOOBER",
    category: "web",
  },
  {
    title: "GPT Emailer Extension",
    description: "A Chrome Extension that generates and send emails using chatgpt website",
    fullDescription:
      "Generate and send context-aware emails via Gmail using ChatGPT.",
    imageUrl: "/projects/gpt-email.png",
    techStack: ["React", "TypeScript", "TailwindCSS", "Next.js", "Nodemailer"],
    githubUrl: "https://github.com/abdulmoiz248/Gpt-Emailer-Extension",
    category: "web",
  },
  {
    title: "Nexa Link",
    description: "A Chatting App",
    fullDescription:
      "Real-time messaging and group chats.",
    imageUrl: "/projects/nexalink.png",
    techStack: ["React", "TypeScript", "TailwindCSS", "Next.js", "NestJs", "Socket.io"],
    githubUrl: "https://github.com/abdulmoiz248/NexaLink-Frontend",
    category: "web",
  },
  {
    title: "Finance Flow Pro",
    description: "A vibe coded full-stack personal finance app with dashboards, invoices & goal tracking",
    fullDescription:
      "Dashboards, summaries, invoice gen, and goals with dark/light modes.",
    imageUrl: "/projects/finance.png",
    techStack: ["Next.js", "TypeScript", "Tailwind", "Vercel AI SDK", "MongoDB"],
    githubUrl: "https://github.com/abdulmoiz248/Finance-Flow-Pro",
    category: "web",
  },
  {
    title: "Broken Bone Detection",
    description: "ML-based X-ray bone fracture classification system",
    fullDescription:
      "Deep learning on labeled X-rays with metrics.",
    imageUrl: "/projects/broken-bone.png",
    techStack: ["Python", "TensorFlow", "OpenCV", "Matplotlib"],
    githubUrl: "https://github.com/abdulmoiz248/Broken-Bone-Detection",
    category: "ml",
  },
  {
    title: "PDF Quiz App",
    description: "Ask MCQs from your own PDFs and get instant answers",
    fullDescription:
      "Frontend in Next.js, backend in Python using document QA.",
    imageUrl: "/projects/quiz-app.png",
    techStack: ["Next.js", "Tailwind", "Python", "HuggingFace"],
    githubUrl: "https://github.com/abdulmoiz248/Quiz-App",
    category: "web",
  },
  {
    title: "COMSATS CGPA Calculator",
    description: "A GPA/CGPA calculator tailored for COMSATS students",
    fullDescription:
      "CGPA/GPA tools with progress bars and responsive UI.",
    imageUrl: "/projects/cgpa-calculator.png",
    techStack: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/abdulmoiz248/COMSATS-CGPA-Calculator",
    deployedUrl: "https://abdulmoiz248.github.io/COMSATS-CGPA-Calculator/",
    category: "web",
  },
  {
    title: "E-Commerce System (MS SQL Project)",
    description: "Full-featured e-commerce DBMS project with inventory, orders, payments & analytics",
    fullDescription:
      "Relational backend with BI features.",
    imageUrl: "/projects/e-com-sql.png",
    techStack: ["MS SQL", "Lucide Chart"],
    githubUrl: "https://github.com/abdulmoiz248/MS-SQL-Project",
    category: "db",
  },
  {
    title: "BakeBot",
    description: "AI-powered baking assistant built with Langchain & React",
    fullDescription:
      "Chat-driven baking assistant with React frontend.",
    imageUrl: "/projects/bake-bot.png",
    techStack: ["React", "Express.js", "Langchain", "JavaScript"],
    githubUrl: "https://github.com/abdulmoiz248/Bake-Bot",
    category: "web",
  },
  {
    title: "Sudoku Solver with GUI",
    description: "Interactive Sudoku solver with JavaFX",
    fullDescription:
      "Solver, generator, and playable UI.",
    imageUrl: "/projects/sudoku.png",
    techStack: ["Java", "JavaFX"],
    githubUrl: "https://github.com/abdulmoiz248/Sudoku",
    category: "web",
  },
  {
  "title": "BMI Calculator with JavaFX",
  "description": "JavaFX-based BMI calculator with file handling and OOP principles for tracking health data visually.",
  "fullDescription": "The BMI Calculator with JavaFX is a GUI-based Java application that allows users to calculate their Body Mass Index by entering height and weight. Built to demonstrate strong Object-Oriented Programming and file handling concepts, the app categorizes BMI results into standard health ranges and stores historical records in a file. Users can view past BMI calculations in a clean, tabular interface, making it easy to track health trends over time through an intuitive JavaFX UI.",
  "imageUrl": "/projects/bmi-calculator.jpeg",
  "techStack": ["Java", "JavaFX", "File Handling", "OOP"],
  "githubUrl": "https://github.com/abdulmoiz248/BMI-Calculator",
  "category": "oop"
}
,
  {
  "title": "Cui Skill Bank",
  "description": "Console-based Java application for employee skill registration, matching, and management — built as a first OOP assignment.",
  "fullDescription": "The Employee Skill Registration System is a console-based Java application developed as an introductory Object-Oriented Programming project. It allows employees to register their existing skills and specify the skills they want to learn, while staff members analyze registrations to match employees based on complementary skill sets. The system also includes a director dashboard that presents employee data, skill matches, and overall statistics. Additionally, it supports community activities and a query submission system where employees can raise questions that staff members handle, making it a complete mini ecosystem for skill development and collaboration.",
  "imageUrl": "/projects/skill-bank.png",
  "techStack": ["Java", "OOP"],
  "githubUrl": "https://github.com/abdulmoiz248/Cui-Skill-Bank",
  "category": "oop"
}
,
{
  "title": "Careem Backend System",
  "description": "C++ console-based backend system simulating core ride-hailing features with file handling.",
  "fullDescription": "The Careem Backend System is a C++ console application that simulates the core backend logic of a ride-hailing service. Built to demonstrate programming fundamentals and file handling, the system supports user registration and secure login, pickup and drop-off location selection, fare calculation based on distance and time, and intelligent driver and vehicle allocation. It provides a complete flow from account creation to ride request, showcasing backend-style logic in a structured and practical way.",
  "imageUrl": "/projects/careem.png",
  "techStack": ["C++", "File Handling"],
  "githubUrl": "https://github.com/abdulmoiz248/Careem-Backend",
  "category": "pf"
}
,
  {
    title: "AI Tic Tac Toe",
    description: "AI-powered Tic Tac Toe game using Gemini API",
    fullDescription:
      "Web game with smart AI opponent.",
    imageUrl: "/projects/tic.png",
    techStack: ["JavaScript", "HTML", "CSS", "Gemini API"],
    githubUrl: "https://github.com/abdulmoiz248/Tick-Tac-Toe?tab=readme-ov-file#tic-tac-toe-game-with-gemini-api",
    category: "web",
  },
  {
    title: "TechRadar Agent",
    description: "Agentic research system for the energy-systems and AI-infrastructure domain",
    fullDescription:
      "TechRadar Agent ingests public sources into a typed knowledge base, indexes them with bucket-scoped RAG, exposes an MCP tool server for Claude Code, and generates multi-step research briefs with evaluation. It pulls from arXiv, OSTI, FERC, NERC, and GitHub, chunking and embedding into ChromaDB with SQLite metadata, and surfaces kb_search, kb_get_document, and kb_status tools over MCP for direct use inside Claude Code.",
    imageUrl: "/projects/techradar-agent.png",
    techStack: ["Python", "ChromaDB", "MCP", "RAG", "Groq API", "SQLite"],
    githubUrl: "https://github.com/abdulmoiz248/TechRadar-Agent",
    category: "ai",
  },
  {
    title: "Fuel Route Optimizer",
    description: "Django REST API that computes the most cost-effective fuel stops along a US travel route",
    fullDescription:
      "A Django REST Framework API that plans optimal refueling stops between two US locations for a vehicle with a 500-mile range and 10 MPG consumption. It geocodes via Nominatim and routes via OSRM, then runs an O(N) greedy corridor-search over spatially-indexed fuel station data to minimize total fuel cost, returning route geometry, stop-by-stop cost breakdowns, and full OpenAPI/Swagger documentation.",
    imageUrl: "/projects/fuel-route-optimizer.png",
    techStack: ["Django", "Django REST Framework", "OSRM", "Nominatim", "SQLite"],
    githubUrl: "https://github.com/abdulmoiz248/Fuel-Price-Estimator",
    category: "web",
  },
  {
    title: "Weather Forecast Tracker",
    description: "Dockerized service that tracks how NWS hourly forecasts change over time",
    fullDescription:
      "A Dockerized Python service that polls the weather.gov (NWS) API on a schedule and stores a full 72-hour snapshot of hourly forecast data for configured locations on every cycle. A FastAPI REST layer exposes location and health endpoints plus a forecast-range query that reveals how far predicted temperatures for a given hour drifted across successive polls.",
    imageUrl: "/projects/weather-forecast-tracker.png",
    techStack: ["Python", "FastAPI", "SQLAlchemy", "APScheduler", "Docker"],
    githubUrl: "https://github.com/abdulmoiz248/Weather-Forecast-Tracker",
    category: "web",
  },
  {
    title: "AI Resume Screener",
    description: "AI-powered resume screening platform that ranks candidates and drafts outreach emails",
    fullDescription:
      "An AI resume screening platform powered by Google Gemini 2.5 Flash. Candidates apply through a public job portal; admins run one-click AI screening that scores, summarizes, and ranks every resume against the job description, then generate personalized next-step, offer, or decline emails referencing the candidate's actual strengths — without ever revealing the score. Built with a FastAPI + SQLModel backend and a React + Vite admin dashboard.",
    imageUrl: "/projects/ai-resume-screener.png",
    techStack: ["FastAPI", "SQLModel", "React", "Vite", "Gemini API", "PyPDF2"],
    githubUrl: "https://github.com/abdulmoiz248/AI-Resume-Screener",
    category: "ai",
  },
  {
    title: "Partial Cross-Entropy Segmentation",
    description: "Research notebook on point-supervised semantic segmentation with a U-Net",
    fullDescription:
      "A research-style notebook demonstrating point-supervised semantic segmentation on synthetic remote-sensing imagery using a configurable U-Net and a Partial Focal Cross-Entropy loss that trains only on sparse point annotations. It runs controlled experiments across point-label density, focal loss gamma, network depth, and semi-supervised pseudo-labeling, with full evaluation plots and a reproducible fixed seed.",
    imageUrl: "/projects/partial-cross-entropy-segmentation.png",
    techStack: ["Python", "PyTorch", "U-Net", "scikit-learn"],
    githubUrl: "https://github.com/abdulmoiz248/Partial-Cross-Entropy-Segmentation",
    category: "ml",
  },
  {
    title: "Creator Analytics Dashboard",
    description: "Real-time YouTube creator analytics dashboard for brand partnership teams",
    fullDescription:
      "A real-time analytics dashboard that discovers top-performing YouTube creators by niche using the YouTube Data API, computes engagement rates from live channel and video stats, extracts outreach emails, and flags anomalies like suspicious subscriber counts or inactivity. A FastAPI backend with APScheduler-driven fetches feeds a React + Recharts dashboard for sorting, filtering, and drilling into creator profiles.",
    imageUrl: "/projects/creator-analytics-dashboard.png",
    techStack: ["FastAPI", "React", "TypeScript", "SQLite", "YouTube Data API", "Recharts"],
    githubUrl: "https://github.com/abdulmoiz248/Creator-Analytics-Dashboard",
    category: "web",
  },
  {
    title: "Voice Agent",
    description: "Linux-native AI voice dictation assistant with fully local transcription",
    fullDescription:
      "A privacy-focused voice dictation tool for Linux that lets you dictate text anywhere in the OS. Hold a hotkey, speak, release, and the audio is transcribed locally via Faster-Whisper, cleaned up, and copied to the clipboard — with optional Groq-powered AI formatting that turns spoken commands into markdown. Works across X11 and Wayland with zero cloud dependency for speech recognition.",
    imageUrl: "/projects/voice-agent.png",
    techStack: ["Python", "Faster-Whisper", "Groq API", "pynput"],
    githubUrl: "https://github.com/abdulmoiz248/Voice-Agent",
    category: "ai",
  },
  {
    title: "BetterEveryday",
    description: "Personal growth OS with streak tracking, skill/project workflows, and AI weekly reviews",
    fullDescription:
      "BetterEveryday is a personal growth operating system built to turn small daily actions into compounding progress. Users log daily check-ins via tokenized links, track skills and projects through their lifecycle, and receive weekly AI-generated 'brutal review' feedback computed from depth, consistency, and variety metrics — with optional GitHub and LeetCode signal integration for skill-gap analysis. Automated via GitHub Actions cron jobs on top of Supabase Auth and Postgres with row-level security.",
    imageUrl: "/projects/better-everyday.png",
    techStack: ["Next.js", "Supabase", "TypeScript", "Gemini API", "GitHub Actions"],
    githubUrl: "https://github.com/abdulmoiz248/Better-Everyday",
    category: "web",
  },
]
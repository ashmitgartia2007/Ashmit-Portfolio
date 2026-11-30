import type {
  AchievementItem,
  CertificateItem,
  FutureExploration,
  JourneyMilestone,
  ProfileLens,
  Project,
  SkillCategory,
} from "../types/portfolio";

export const SITE_META = {
  brandTitle: "ASHMIT: THE SERIES",
  fullName: "Ashmit Gartia",
  headline: "ASHMIT GARTIA.",
  positioning: "Aspiring AI/ML Engineer | Software Developer",
  tagline: "Building Intelligence. Creating Impact.",
  heroDescription:
    "I'm a BCA student passionate about Artificial Intelligence, Machine Learning and Software Development. I enjoy building practical applications, exploring emerging technologies and transforming ideas into meaningful digital experiences.",
  availabilityStatus: "Open to Learning, Collaboration & Internship Opportunities",
  showAvailabilityStatus: true,
  // Retrieved from Ashmit's public GitHub portfolio repositories (My-Portfolio_1 & Portfolio---02).
  // Update this value directly if you prefer a different contact email.
  email: "ashmitgartia87@gmail.com",
  emailNote: "Editable in src/data/portfolio.ts (sourced from public GitHub portfolio repos)",
  githubUrl: "https://github.com/ashmitgartia2007",
  linkedinUrl: "https://www.linkedin.com/in/ashmit-gartia-898b1b373/",
  profileImages: {
    primary: "/images/profile/profile.jpeg",
    secondary: "/images/profile/mypic.jpeg",
  },
  education: {
    institution: "Amity University Raipur",
    degree: "Bachelor of Computer Applications (BCA)",
    duration: "2025–2028",
    cgpa: "8.42 / 10",
    cgpaVerificationNote:
      "Displayed on LinkedIn profile; pending official university transcript verification before final publication.",
  },
  interests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Software Development",
    "Data Science",
    "Generative AI",
    "Large Language Models",
    "AI Agents",
    "Full-Stack Development",
  ],
  aboutParagraphs: [
    "I'm Ashmit Gartia, a BCA student at Amity University Raipur. I'm passionate about Artificial Intelligence, Machine Learning and Software Development.",
    "I enjoy learning by building practical applications and exploring how emerging technologies can solve real-world problems.",
    "My journey includes programming, machine learning fundamentals, NLP, deep learning, web development and Generative AI.",
    "My focus is to continuously improve my technical foundations, build meaningful products and develop strong problem-solving skills.",
  ],
  learningPhilosophy:
    "Learn by shipping real systems, validate assumptions against code and data, and iterate steadily from fundamentals to intelligent applications.",
};

export const PROFILE_LENSES: ProfileLens[] = [
  {
    id: "recruiter",
    code: "PROFILE 01",
    label: "Recruiter",
    title: "RECRUITER",
    description: "Explore my projects, skills, education and achievements.",
    focusMessage:
      "Prioritising flagship AI/ML & full-stack builds, verified credentials, technical foundations, and direct contact.",
    recommendedSection: "#projects",
    ctaLabel: "Jump to Flagship Projects",
  },
  {
    id: "developer",
    code: "PROFILE 02",
    label: "Developer",
    title: "DEVELOPER",
    description: "Explore my development journey, technologies and GitHub repositories.",
    focusMessage:
      "Highlighting system architecture, tech stacks, engineering challenges, and public GitHub source repositories.",
    recommendedSection: "#projects",
    ctaLabel: "Inspect Architecture & Repos",
  },
  {
    id: "explorer",
    code: "PROFILE 03",
    label: "Explorer",
    title: "EXPLORER",
    description: "Discover my interests, learning journey and ambitions.",
    focusMessage:
      "Focusing on my story at Amity University Raipur, learning progression, and upcoming multi-agent explorations.",
    recommendedSection: "#journey",
    ctaLabel: "Explore Learning & Vision",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "nexora",
    episodeCode: "EPISODE 01 · BUSINESS INTELLIGENCE",
    title: "NEXORA",
    subtitle: "Business Data Intelligence Platform",
    category: "AI / ML",
    tags: ["AI / ML", "Full-Stack"],
    tier: "flagship",
    shortDescription:
      "A business data intelligence platform focused on transforming business data into actionable insights, forecasting, anomaly detection, and simulation.",
    techStack: [
      "Business Analytics",
      "Forecasting",
      "Anomaly Detection",
      "AI Advisor",
      "What-If Simulation",
    ],
    githubUrl: null,
    referenceUrl: {
      label: "LinkedIn Profile Reference",
      url: "https://www.linkedin.com/in/ashmit-gartia-898b1b373/",
    },
    liveDemoUrl: null,
    screenshots: [],
    screenshotFolder: "/images/projects/nexora/",
    featured: true,
    caseStudy: {
      overview:
        "NEXORA is conceived as a business data intelligence platform designed to turn raw operational and financial datasets into structured, decision-ready analytics for stakeholders.",
      problemStatement:
        "Growing businesses and teams often keep revenue, operational, and performance metrics fragmented across spreadsheets without unified forecasting, anomaly alerting, or scenario modeling.",
      whyIBuiltIt:
        "To explore how applied machine learning, anomaly detection, and conversational AI advisors can sit directly on top of clean executive dashboards for faster decision support.",
      myContribution: [
        "Product concept architecture and analytics workflow definition across revenue, profitability, and forecasting modules.",
        "Designing the decision-intelligence experience combining dashboards, anomaly signals, and what-if simulation.",
      ],
      features: [
        "Business analytics dashboards (reported)",
        "Revenue and profitability insights (reported)",
        "Time-series forecasting workflows (reported)",
        "Automated anomaly detection (reported)",
        "AI-powered business advisor (reported)",
        "Interactive what-if scenario simulation (reported)",
      ],
      architecture: {
        summary:
          "Layered intelligence workflow moving from business data ingestion into analytical dashboards, forecasting/anomaly modules, and an AI advisor interface. Public source repository and screenshots are pending publication.",
        layers: [
          {
            name: "Presentation & Dashboards",
            detail: "Executive KPI views for revenue, profitability, and interactive what-if scenario controls.",
          },
          {
            name: "Analytics & ML Layer",
            detail: "Forecasting pipelines and anomaly detection logic over structured business metrics.",
          },
          {
            name: "AI Advisor Layer",
            detail: "Natural-language guidance translating analytical findings into recommended actions.",
          },
        ],
      },
      challenges: [
        "Aligning forecasting and anomaly outputs with clear, non-technical business explanations.",
        "Public repository and verified visual screenshots are not yet linked on GitHub and are pending upload.",
      ],
      futureImprovements: [
        "Publish public repository documentation and verified application screenshots.",
        "Expand multi-source CSV/database connectors with role-based executive exports.",
      ],
      verificationNote:
        "Note: No public NEXORA repository was found under github.com/ashmitgartia2007 at build time. Reported features are documented transparently without inventing a repository link, screenshots, or fabricated metrics.",
    },
  },
  {
    id: "agrovision",
    episodeCode: "EPISODE 02 · MULTILINGUAL AGRI-AI",
    title: "AgroVision",
    subtitle: "AI-Powered Smart Agriculture (Agri-Insight)",
    category: "AI / ML",
    tags: ["AI / ML", "Full-Stack", "Computer Vision"],
    tier: "flagship",
    shortDescription:
      "A multilingual React + TypeScript smart agriculture platform integrating Google Gemini AI for satellite farm image analysis, NDVI & soil moisture insights, weather intelligence, and 24/7 farmer chat.",
    techStack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "DaisyUI",
      "Recharts",
      "Google Gemini API",
    ],
    githubUrl: "https://github.com/ashmitgartia2007/AgroVision-",
    liveDemoUrl: null,
    screenshots: [
      {
        src: "/images/projects/agrovision/dashboard-overview.png",
        alt: "AgroVision farm overview dashboard showing NDVI and soil moisture upload interface",
        caption: "Farm Overview — NDVI, Soil Moisture & Satellite Upload",
      },
      {
        src: "/images/projects/agrovision/satellite-analysis.png",
        alt: "AgroVision 30-day NDVI trend visualization chart",
        caption: "Historical Trends — 30-Day NDVI & Soil Moisture Chart",
      },
      {
        src: "/images/projects/agrovision/weather-details.png",
        alt: "AgroVision weather dashboard showing temperature, UV index, wind, and humidity",
        caption: "Weather Intelligence — Regional Forecast & Gauges",
      },
      {
        src: "/images/projects/agrovision/ai-insights.png",
        alt: "AgroVision Gemini AI assessment and strategic nutrient recommendations",
        caption: "AI Insights — Gemini Multimodal Crop Assessment",
      },
    ],
    screenshotFolder: "/images/projects/agrovision/",
    featured: true,
    caseStudy: {
      overview:
        "AgroVision (Agri-Insight in the app interface) is a multilingual smart-farming dashboard built with React 19, TypeScript, and Google's @google/genai SDK (gemini-2.5-flash) to make crop health analysis, weather interpretation, and agricultural guidance accessible to Indian farmers.",
      problemStatement:
        "Agricultural telemetry, satellite vegetation imagery, and weather forecasts are often locked behind complex English-only interfaces that are difficult for regional farmers to interpret quickly.",
      whyIBuiltIt:
        "Developed as an ISRO Hackathon project concept to pair intuitive visual metrics (NDVI, soil moisture, weather gauges) with multilingual AI reasoning in English, Hindi, and Marathi.",
      myContribution: [
        "Built the modular React + TypeScript frontend across Overview, Trends, Weather, AI Insights, and Chat Assistant views.",
        "Implemented custom I18nContext translation support for English, Hindi (हिन्दी), and Marathi (मराठी).",
        "Integrated @google/genai structured JSON schema prompts for satellite image analysis, weather forecasting, and contextual farm recommendations.",
      ],
      features: [
        "Multilingual UI switcher supporting English, Hindi, and Marathi",
        "Satellite farm image upload & Gemini multimodal plant-health analysis",
        "NDVI average radial gauge & soil moisture tracking",
        "30-day historical NDVI and soil moisture trend charts via Recharts",
        "Detailed weather dashboard with UV index, wind, humidity, and air pressure gauges",
        "Floating 24/7 Agri Assistant conversational chat drawer",
      ],
      architecture: {
        summary:
          "Client-side React 19 + TypeScript SPA powered by context-driven localization (I18nContext), farm telemetry polling (farmService), Recharts visualizations, and structured JSON generation via Gemini 2.5 Flash.",
        layers: [
          {
            name: "UI & Localization Layer",
            detail: "React 19 components styled with Tailwind CSS + DaisyUI, wrapped in I18nContext (en / hi / mr).",
          },
          {
            name: "Service Layer",
            detail: "farmService.ts for farm status polling, weatherService.ts, and geminiService.ts for structured AI outputs.",
          },
          {
            name: "AI Engine",
            detail: "@google/genai using gemini-2.5-flash with responseSchema constraints for reliable JSON parsing.",
          },
        ],
      },
      challenges: [
        "Enforcing consistent structured JSON schemas from generative models across three different output languages.",
        "Designing dense agricultural telemetry (NDVI, moisture, weather metrics) so it stays readable on smaller screens.",
      ],
      futureImprovements: [
        "Move Gemini API calls behind a dedicated backend proxy to avoid client-side key exposure in production.",
        "Connect live satellite APIs (e.g., Sentinel-2 NDVI feeds) and real-time regional weather endpoints.",
      ],
      verificationNote:
        "Verified directly against AgroVision- source code (App.tsx, package.json, services/geminiService.ts, README.md) and 4 authentic screenshots from the repository.",
    },
  },
  {
    id: "resume-screener",
    episodeCode: "EPISODE 03 · APPLIED NLP",
    title: "AI Resume Screening System",
    subtitle: "NLP Resume & Job Description Matcher",
    category: "NLP",
    tags: ["NLP", "AI / ML"],
    tier: "flagship",
    shortDescription:
      "A Python and Flask NLP application that parses PDF and DOCX resumes, preprocesses text with NLTK, and computes weighted TF-IDF cosine similarity and skill match scores.",
    techStack: [
      "Python",
      "Flask",
      "NLTK",
      "Scikit-learn",
      "TF-IDF",
      "Cosine Similarity",
      "PyPDF2",
      "python-docx",
    ],
    githubUrl: "https://github.com/ashmitgartia2007/AI-Rsume-Screening-System",
    liveDemoUrl: "https://ai-rsume-screening-system.onrender.com",
    liveDemoNote: "Hosted on Render free tier — initial load may take ~30s to wake up.",
    screenshots: [
      {
        src: "/images/projects/resume-screener/Home.png",
        alt: "AI Resume Screening & Job Matching home screen",
        caption: "Home Interface — Resume Upload & Job Description Form",
      },
      {
        src: "/images/projects/resume-screener/ResumeUpload.png",
        alt: "Sample PDF resume attached with full job description input",
        caption: "Input State — PDF Resume & Job Requirements",
      },
      {
        src: "/images/projects/resume-screener/Result.png",
        alt: "Match Result displaying 77.78% candidate score",
        caption: "Scoring Output — 77.78% Match Classification",
      },
    ],
    screenshotFolder: "/images/projects/resume-screener/",
    featured: true,
    caseStudy: {
      overview:
        "An end-to-end Flask web application that automates initial resume-to-job-description screening by extracting text from PDF/DOCX documents, normalizing language with NLTK, and scoring alignment via TF-IDF and skill intersection.",
      problemStatement:
        "Manual resume screening is repetitive and time-consuming when comparing dozens of candidate documents against specific job descriptions.",
      whyIBuiltIt:
        "To build a practical, transparent NLP pipeline using classical IR methods (TF-IDF + Cosine Similarity) combined with explicit technical skill extraction before stepping up to heavier transformer embeddings.",
      myContribution: [
        "Implemented PDF and DOCX text extraction and cleaning in resume_parser.py.",
        "Built the hybrid scoring engine in matcher.py combining TF-IDF cosine similarity (40% weight) and skill-set overlap (60% weight).",
        "Created the Flask web server (app.py) and responsive HTML/CSS upload and result interface.",
      ],
      features: [
        "PDF and DOCX resume file parsing (PyPDF2 & python-docx)",
        "Text normalization and cleaning with NLTK",
        "TF-IDF vectorization & Cosine Similarity scoring via Scikit-learn",
        "Weighted hybrid score (40% textual similarity + 60% matched skills when JD skills are detected)",
        "Tiered match classification: Great (≥85%), Good (≥70%), Average (≥40%), Poor (<40%)",
      ],
      architecture: {
        summary:
          "Server-rendered Flask pipeline handling multipart file uploads, document parsing, NLP preprocessing, vector matching, and template rendering.",
        layers: [
          {
            name: "Web Layer (Flask)",
            detail: "app.py routes ('/' and '/match') handling PDF/DOCX uploads and rendering templates/index.html.",
          },
          {
            name: "Document & NLP Parser",
            detail: "resume_parser.py extracting raw text from .pdf/.docx and normalizing tokens via NLTK.",
          },
          {
            name: "Matching Engine",
            detail: "matcher.py running TfidfVectorizer + cosine_similarity alongside curated skill extraction.",
          },
        ],
      },
      challenges: [
        "Handling edge cases where short or empty inputs produce empty TF-IDF vocabularies.",
        "Balancing raw keyword overlap with broader job description phrasing using weighted scoring.",
      ],
      futureImprovements: [
        "Upgrade semantic similarity using sentence-transformer embeddings (e.g., BERT / MiniLM).",
        "Add missing-skill gap breakdown and multi-resume batch ranking.",
      ],
      verificationNote:
        "Verified from app.py, matcher.py, README.md, and 3 authentic screenshots inside screenshots/ in the repository.",
    },
  },
  {
    id: "dermascan",
    episodeCode: "EPISODE 04 · COMPUTER VISION",
    title: "DermaScan",
    subtitle: "Skin Image Classification Prototype",
    category: "Computer Vision",
    tags: ["Computer Vision", "AI / ML"],
    tier: "flagship",
    shortDescription:
      "A Flask and TensorFlow/Keras deep learning prototype exploring multi-class skin image classification with file upload and webcam capture support.",
    techStack: [
      "Python",
      "Flask",
      "TensorFlow / Keras",
      "ResNet50 / CNN",
      "NumPy",
      "HTML / CSS / JS",
      "Bootstrap",
    ],
    githubUrl: "https://github.com/ashmitgartia2007/Dermascan-Skin-Disease-Detection",
    liveDemoUrl: null,
    disclaimer:
      "Educational Project Prototype Only — DermaScan is an academic deep learning exploration and is NOT a clinically validated medical diagnostic tool.",
    screenshots: [
      {
        src: "/images/projects/dermascan/skin_disease_types.png",
        alt: "DermaScan catalog page displaying 9 skin condition categories",
        caption: "Reference Catalog — 9 Categorized Skin Classes",
      },
      {
        src: "/images/projects/dermascan/predict_1.png",
        alt: "DermaScan upload and webcam capture interface",
        caption: "Inference UI — File Upload & Webcam Capture",
      },
      {
        src: "/images/projects/dermascan/predict_3.png",
        alt: "DermaScan prediction modal showing image classification output",
        caption: "Prediction Modal — Prototype Output Display",
      },
    ],
    screenshotFolder: "/images/projects/dermascan/",
    featured: true,
    caseStudy: {
      overview:
        "DermaScan is an educational deep learning web prototype built with Python, Flask, and TensorFlow/Keras that classifies uploaded or webcam-captured skin images across nine visual categories.",
      problemStatement:
        "Exploring how convolutional neural networks can be packaged behind a simple, responsive web interface for image preprocessing and multi-class inference.",
      whyIBuiltIt:
        "To practice end-to-end computer vision deployment—connecting dataset organization, Keras model training notebooks, image preprocessing, and Flask inference routes.",
      myContribution: [
        "Built the multi-page Flask application (index, about, diseases, prediction, contact) and image upload pipeline.",
        "Trained and integrated a 9-class TensorFlow/Keras image classifier (README documents ResNet50 architecture; app.py loads model.h5 with 224×224 preprocessing).",
        "Added both image upload and browser camera capture options in the prediction view.",
      ],
      features: [
        "9-class skin image classification pipeline via TensorFlow/Keras",
        "Image file upload and webcam capture interface",
        "Educational catalog describing all 9 dataset classes",
        "Dynamic prediction result modal with uploaded image preview",
      ],
      architecture: {
        summary:
          "Flask server loading a serialized Keras model (model.h5, fetched via gdown if absent locally), preprocessing 224×224 RGB uploads with Keras preprocess_input, and returning argmax class labels.",
        layers: [
          {
            name: "Frontend Templates",
            detail: "Bootstrap-styled HTML/CSS/JS pages for educational browsing and upload/camera capture.",
          },
          {
            name: "Flask Inference Route",
            detail: "/predict endpoint handling secure_filename storage, 224×224 resizing, and array normalization.",
          },
          {
            name: "Keras Model Layer",
            detail: "Serialized CNN model (model.h5) mapping logits to 9 skin condition labels.",
          },
        ],
      },
      challenges: [
        "Keeping preprocessing consistent between notebook training (80model_code.ipynb) and Flask inference (app.py imports mobilenet_v2.preprocess_input while README notes ResNet50).",
        "Managing large model weights in repository hosting using dynamic download fallback.",
      ],
      futureImprovements: [
        "Unify training and inference preprocessing modules and display calibrated confidence scores with Grad-CAM heatmaps.",
        "Add prominent in-app clinical disclaimers and human-in-the-loop guidance.",
      ],
      verificationNote:
        "Verified from Dermascan-Skin-Disease-Detection source (app.py, README.md) and 3 screenshots from static/Images/. Educational prototype only; not clinically validated.",
    },
  },
  {
    id: "campusos",
    episodeCode: "EPISODE 05 · FULL-STACK & IOT ML",
    title: "CampusOS",
    subtitle: "Smart University Campus Management System",
    category: "Full-Stack",
    tags: ["Full-Stack", "AI / ML"],
    tier: "flagship",
    shortDescription:
      "An NTCC full-stack smart campus platform combining Next.js 16, TypeScript, FastAPI, WebSockets, and Scikit-learn models for load forecasting and anomaly detection.",
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "FastAPI",
      "SQLAlchemy",
      "WebSockets",
      "Scikit-learn",
    ],
    githubUrl: "https://github.com/ashmitgartia2007/CampusOS",
    liveDemoUrl: null,
    liveDemoNote:
      "Public live deployment URL not listed in repository; Vercel dashboard links are intentionally omitted.",
    screenshots: [],
    screenshotFolder: "/images/projects/campusos/",
    featured: true,
    caseStudy: {
      overview:
        "CampusOS AI is a full-stack Smart University Campus Management System developed for a Non-Teaching Credit Course (NTCC) submission. It pairs a 11-module Next.js 16 TypeScript dashboard with a Python FastAPI backend, real-time WebSocket telemetry, and Scikit-learn ML inference.",
      problemStatement:
        "University campus utilities—electricity, microgrid solar, water distribution, HVAC, and waste operations—are typically monitored in silos without unified forecasting or anomaly detection.",
      whyIBuiltIt:
        "To architect a comprehensive full-stack system bridging modern React/Next.js frontend engineering, REST + WebSocket APIs, relational persistence, and practical ML models.",
      myContribution: [
        "Built the Next.js 16 + TypeScript + Tailwind CSS v4 multi-page campus operations interface across 11 domain modules.",
        "Implemented the Python FastAPI backend with SQLAlchemy 2.0 ORM, Alembic migrations, JWT RBAC, and WebSocket telemetry broadcasting (/ws/telemetry).",
        "Integrated Scikit-learn HistGradientBoostingRegressor (load forecasting) and IsolationForest (anomaly detection) inference pipelines.",
      ],
      features: [
        "Campus Command Center with live KPIs, 24h load curves, and emergency setback controls",
        "Smart Energy & Microgrid routing and Time-of-Use dispatch modes",
        "Water Distribution monitoring & acoustic leak isolation simulation",
        "Smart Waste fill tracking & route optimization views",
        "Predictive Maintenance work orders & What-If Scenario Simulator in AI Analytics Hub",
        "Role-Based Access Control (Admin, Operator, Viewer) and ESG CSV/JSON/printable exports",
      ],
      architecture: {
        summary:
          "Decoupled Next.js 16 client communicating via JSON/JWT REST APIs and ws:// WebSockets with a FastAPI service backed by SQLAlchemy (PostgreSQL/SQLite fallback) and Joblib-loaded Scikit-learn models.",
        layers: [
          {
            name: "Frontend (Next.js 16)",
            detail: "App Router pages (/energy, /water, /waste, /buildings, /rooms, /environment, /maintenance, /analytics, /reports, /settings) with Recharts.",
          },
          {
            name: "Backend (FastAPI)",
            detail: "Modular routes, Pydantic schemas, SQLAlchemy 2.0 ORM, Alembic migrations, and WebSocketManager.",
          },
          {
            name: "ML Inference (Scikit-learn)",
            detail: "HistGradientBoostingRegressor & IsolationForest models serialized as .joblib artifacts.",
          },
        ],
      },
      challenges: [
        "Coordinating real-time WebSocket telemetry updates with deterministic simulation fallback when the backend is offline.",
        "Structuring 11 domain modules cleanly with shared UI primitives, command palette, and RBAC guards.",
      ],
      futureImprovements: [
        "Publish verified public deployment URL and capture high-resolution screenshots for the case study gallery.",
        "Connect physical MQTT/LoRaWAN IoT sensor streams in place of synthetic telemetry generators.",
      ],
      verificationNote:
        "Verified directly from CampusOS repository (README.md, package.json, backend/README.md, src/app/). Public Vercel URL is unverified so no live demo link is fabricated.",
    },
  },
  {
    id: "weather-api",
    episodeCode: "EPISODE 06 · LEARNING BUILD",
    title: "Weather API Project",
    subtitle: "Frontend & Real-Time API Integration",
    category: "Learning",
    tags: ["Learning", "Full-Stack"],
    tier: "learning",
    shortDescription:
      "A focused JavaScript learning project demonstrating asynchronous Fetch API integration, error handling, and live weather lookup by city name.",
    techStack: ["HTML5", "CSS3", "JavaScript", "WeatherAPI", "Vercel"],
    githubUrl: "https://github.com/ashmitgartia2007/Weather-API-Project",
    liveDemoUrl: "https://waether-api-project.vercel.app/",
    screenshots: [],
    screenshotFolder: "/images/projects/weather/",
    featured: true,
    caseStudy: {
      overview:
        "A lightweight frontend learning project built with vanilla HTML, CSS, and JavaScript to practice consuming external REST APIs and rendering live meteorological responses in the browser.",
      problemStatement:
        "Learning how to handle asynchronous network requests, loading states, URL encoding, and API error responses cleanly in vanilla JavaScript without frameworks.",
      whyIBuiltIt:
        "To build core web fundamentals around async/await fetch calls, DOM manipulation, and static deployment on Vercel.",
      myContribution: [
        "Implemented input validation, loading-state button locking, and async fetch error handling in script.js.",
        "Deployed the live static build to Vercel.",
      ],
      features: [
        "City-based real-time weather search",
        "Displays temperature (°C), weather condition, city, and country",
        "Empty-input guard and graceful API error feedback",
      ],
      architecture: {
        summary: "Static single-page frontend calling WeatherAPI JSON endpoint over HTTPS via browser Fetch API.",
        layers: [
          {
            name: "UI Layer",
            detail: "Minimal HTML/CSS search input and result container.",
          },
          {
            name: "Async Fetch Logic",
            detail: "URL-encoded query handling, loading lock, and JSON response parsing in script.js.",
          },
        ],
      },
      challenges: [
        "Handling invalid city names and network failures without breaking the UI state.",
      ],
      futureImprovements: [
        "Proxy API calls through a serverless function so API keys are never exposed in client-side code.",
        "Add 5-day forecast cards and geolocation auto-detect.",
      ],
      verificationNote:
        "Verified from Weather-API-Project/README.md, script.js, and live HTTP 200 verification of https://waether-api-project.vercel.app/.",
    },
  },
  {
    id: "truthlens",
    episodeCode: "BONUS REPO · NLP CLASSIFICATION",
    title: "TruthLens",
    subtitle: "Fake News Detection System",
    category: "NLP",
    tags: ["NLP", "AI / ML", "Full-Stack"],
    tier: "additional",
    shortDescription:
      "A React + Vite + Tailwind + Recharts web application exploring fake news analysis, detection history, and model performance visualization.",
    techStack: ["React", "JavaScript", "Vite", "Tailwind CSS", "Recharts", "Lucide React"],
    githubUrl: "https://github.com/ashmitgartia2007/Truthlens---Fake-News-Detection-System",
    liveDemoUrl: null,
    screenshots: [],
    screenshotFolder: "/images/projects/nexora/",
    featured: false,
    caseStudy: {
      overview:
        "TruthLens is a multi-page React + Vite application built to present an interactive news verification dashboard, detection results, history log, and model evaluation charts.",
      problemStatement:
        "Exploring intuitive UX patterns for explaining automated credibility/fake-news analysis results to everyday readers.",
      whyIBuiltIt:
        "To combine NLP/ML classification concepts with modern interactive data visualization in React.",
      myContribution: [
        "Built dashboard, news detection, result breakdown, history, and model performance views in React + Tailwind CSS.",
      ],
      features: [
        "Interactive news text analyzer UI",
        "Detection result breakdown & history tracking",
        "Model performance charts with Recharts",
      ],
      architecture: {
        summary: "Client-side React + Vite application structured across dedicated analysis and analytics pages.",
        layers: [
          {
            name: "React Pages",
            detail: "Dashboard, NewsDetection, DetectionResult, History, ModelPerformance, and AboutProject.",
          },
          {
            name: "Analyzer Utility",
            detail: "Client-side text heuristic and scoring pipeline in src/utils/fakeNewsAnalyzer.js.",
          },
        ],
      },
      challenges: [
        "Presenting credibility signals clearly without overstating heuristic confidence.",
      ],
      futureImprovements: [
        "Connect a live Python/FastAPI transformer inference backend for real-world fact checking.",
      ],
      verificationNote:
        "Verified from public GitHub repository Truthlens---Fake-News-Detection-System (package.json and src/ structure).",
    },
  },
  {
    id: "unisphere",
    episodeCode: "BONUS REPO · SOFTWARE ENGINEERING",
    title: "UniSphere",
    subtitle: "University Course Management System",
    category: "Full-Stack",
    tags: ["Full-Stack"],
    tier: "additional",
    shortDescription:
      "A Next.js 16 + TypeScript + Supabase role-based university portal demo built for a Software Engineering project across Student, Faculty, Department, and Admin roles.",
    techStack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "Supabase", "PostgreSQL"],
    githubUrl: "https://github.com/ashmitgartia2007/UniSphere---Course-Management-System",
    liveDemoUrl: null,
    screenshots: [],
    screenshotFolder: "/images/projects/campusos/",
    featured: false,
    caseStudy: {
      overview:
        "UniSphere is a Software Engineering academic demo modeling a complete multi-role university portal—covering Student, Faculty, Department/Dean, and Super Admin workflows backed by Supabase PostgreSQL migrations and RLS policies.",
      problemStatement:
        "Academic portals often separate attendance, marks, timetables, fee receipts, and approvals into clunky legacy interfaces.",
      whyIBuiltIt:
        "Built as a Software Engineering course project to practice multi-role RBAC design, relational SQL schemas, and clean Next.js App Router architecture.",
      myContribution: [
        "Designed four dedicated role portals (Student, Faculty, Department, Admin) and printable academic document views.",
        "Authored initial Supabase PostgreSQL migrations, RLS policies, functions/triggers, and seed data.",
      ],
      features: [
        "Student dashboard, attendance tracker, timetable, assignments, exam admit cards, and results",
        "Faculty attendance marker, assessment marks entry, and mentee tracking",
        "Department curriculum mapping & approvals workflow",
        "Supabase SQL migrations with Row-Level Security policies",
      ],
      architecture: {
        summary: "Next.js 16 App Router frontend integrated with Supabase client and PostgreSQL SQL migration scripts.",
        layers: [
          {
            name: "Role Portals",
            detail: "Segmented App Router routes under /portal/student, /portal/faculty, /portal/department, /portal/admin.",
          },
          {
            name: "Database & RLS",
            detail: "4 SQL migration files covering schema, RLS policies, triggers, and seed data.",
          },
        ],
      },
      challenges: [
        "Modeling role transitions and Row-Level Security across four institutional personas.",
      ],
      futureImprovements: [
        "Complete live authentication deployment and automated end-to-end Playwright coverage.",
      ],
      verificationNote:
        "Verified from UniSphere---Course-Management-System README.md, package.json, and supabase/migrations/.",
    },
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    subtitle: "Core languages for problem-solving, backend systems, and data workflows",
    items: [
      { name: "Python", stage: "Project Experience", note: "Flask APIs, ML pipelines, NLP & DL prototypes" },
      { name: "C++", stage: "Practising", note: "Core programming & problem-solving fundamentals" },
      { name: "JavaScript", stage: "Project Experience", note: "Frontend DOM, async APIs & React ecosystems" },
      { name: "SQL", stage: "Practising", note: "Relational schemas, queries & PostgreSQL migrations" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    subtitle: "Responsive interfaces, component systems, and type-safe web engineering",
    items: [
      { name: "HTML", stage: "Project Experience", note: "Semantic structure & accessibility" },
      { name: "CSS", stage: "Project Experience", note: "Responsive layouts & custom styling" },
      { name: "React", stage: "Project Experience", note: "Multi-view dashboards & stateful SPAs" },
      { name: "TypeScript", stage: "Project Experience", note: "Typed architectures in Vite & Next.js" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    subtitle: "Server-side routing, ML inference endpoints, and API integration",
    items: [
      { name: "Flask", stage: "Project Experience", note: "Used in Resume Screener & DermaScan" },
      { name: "REST APIs", stage: "Project Experience", note: "JSON endpoints, FastAPI & external APIs" },
    ],
  },
  {
    id: "ai-ml",
    title: "AI / Machine Learning",
    subtitle: "From classical ML and NLP to deep learning and generative AI workflows",
    items: [
      { name: "Machine Learning fundamentals", stage: "Project Experience", note: "Classification, regression & evaluation" },
      { name: "NLP", stage: "Project Experience", note: "NLTK preprocessing, TF-IDF & cosine similarity" },
      { name: "TensorFlow / Keras", stage: "Project Experience", note: "Image classification models & inference" },
      { name: "Scikit-learn", stage: "Project Experience", note: "TfidfVectorizer, IsolationForest & HistGradientBoosting" },
      { name: "Generative AI", stage: "Practising", note: "Gemini API multimodal & structured outputs" },
      { name: "LLM concepts", stage: "Learning", note: "Prompting, RAG architectures & agent workflows" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    subtitle: "Version control, developer environment, and deployment platforms",
    items: [
      { name: "Git", stage: "Project Experience", note: "Branching, commits & repository workflows" },
      { name: "GitHub", stage: "Project Experience", note: "Public project hosting & documentation" },
      { name: "VS Code", stage: "Project Experience", note: "Primary daily engineering workspace" },
      { name: "Vercel", stage: "Project Experience", note: "Frontend deployment & preview builds" },
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "hackathon-2025",
    title: "Internal Hackathon Finalist 2025",
    organisation: "Amity University Raipur (ISIH 2025)",
    date: "2025",
    description:
      "Selected as a finalist in the Internal Smart India Hackathon (ISIH) 2025, developing practical problem-solving prototypes under team sprint constraints.",
    verificationStatus: "Reported — Pending Link",
  },
  {
    id: "c3-ai-ambassador",
    title: "C3 AI Student Ambassador",
    organisation: "C3 AI Campus Community",
    date: "2025–2026",
    description:
      "Representing enterprise AI learning initiatives and fostering student engagement around applied artificial intelligence concepts.",
    verificationStatus: "Reported — Pending Link",
    evidenceUrl: "https://www.linkedin.com/in/ashmit-gartia-898b1b373/",
    evidenceLabel: "LinkedIn Profile",
  },
  {
    id: "gfg-involvement",
    title: "GeeksforGeeks Campus Involvement",
    organisation: "GeeksforGeeks",
    date: "2025–2026",
    description:
      "Active participation in GeeksforGeeks coding, problem-solving practice, and technical community events.",
    verificationStatus: "Reported — Pending Link",
    evidenceUrl: "https://www.linkedin.com/in/ashmit-gartia-898b1b373/",
    evidenceLabel: "LinkedIn Profile",
  },
  {
    id: "campus-coordination",
    title: "Student Coordination & Campus Activities",
    organisation: "Amity University Raipur",
    date: "2025–2026",
    description:
      "Contributing to student coordination, peer tech sessions, and collaborative campus initiatives alongside BCA coursework.",
    verificationStatus: "Reported — Pending Link",
  },
  {
    id: "nexora-dev",
    title: "NEXORA Project Development",
    organisation: "Independent / LinkedIn Featured Build",
    date: "2026",
    description:
      "Architected the NEXORA Business Data Intelligence concept focusing on analytics dashboards, forecasting, anomaly detection, and AI-assisted what-if simulation.",
    verificationStatus: "Reported — Pending Link",
    evidenceUrl: "https://www.linkedin.com/in/ashmit-gartia-898b1b373/",
    evidenceLabel: "LinkedIn Profile",
  },
];

// CERTIFICATE IMAGE RULES:
// Only set `image` to a real file path that actually exists inside `public/images/certificates/...`.
// When an image is placed in the corresponding folder, update `image: "/images/certificates/<folder>/<filename>"`.
export const CERTIFICATES: CertificateItem[] = [
  {
    id: "google-genai",
    title: "Introduction to Generative AI",
    issuer: "Google Cloud Skills Boost",
    issueDate: "Verified Credential ID",
    credentialId: "19466644",
    image: null,
    editableImagePath: "/images/certificates/google-genai/certificate.png",
    verificationNote:
      "Credential ID 19466644 provided. Public profile verification URL pending direct link; original certificate image pending upload.",
  },
  {
    id: "google-llm",
    title: "Introduction to Large Language Models (LLMs)",
    issuer: "Google Cloud Skills Boost",
    issueDate: "Verified Credential ID",
    credentialId: "19468111",
    image: null,
    editableImagePath: "/images/certificates/google-llm/certificate.png",
    verificationNote:
      "Credential ID 19468111 provided. Public profile verification URL pending direct link; original certificate image pending upload.",
  },
  {
    id: "google-responsible-ai",
    title: "Introduction to Responsible AI",
    issuer: "Google Cloud Skills Boost",
    issueDate: "Verified Credential ID",
    credentialId: "19468649",
    image: null,
    editableImagePath: "/images/certificates/google-responsible-ai/certificate.png",
    verificationNote:
      "Credential ID 19468649 provided. Public profile verification URL pending direct link; original certificate image pending upload.",
  },
  {
    id: "ccna-cyber-ops",
    title: "Cisco CCNA Cyber Ops",
    issuer: "PyNet Labs",
    issueDate: "Date pending verification",
    image: null,
    editableImagePath: "/images/certificates/ccna/certificate.png",
    verificationNote: "Listed on LinkedIn credentials; original certificate image pending upload.",
  },
  {
    id: "adira-journalism-ai",
    title: "Digital Journalism Using AI",
    issuer: "ADIRA",
    issueDate: "Date pending verification",
    image: null,
    editableImagePath: "/images/certificates/adira/certificate.png",
    verificationNote: "Listed on LinkedIn credentials; original certificate image pending upload.",
  },
  {
    id: "kaggle-python",
    title: "Python Coder Badge",
    issuer: "Kaggle",
    issueDate: "Date pending verification",
    image: null,
    editableImagePath: "/images/certificates/kaggle/certificate.png",
    verificationNote: "Kaggle badge listed; original badge/certificate image pending upload.",
  },
  {
    id: "deloitte-forage",
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte (Forage)",
    issueDate: "Date pending verification",
    image: null,
    editableImagePath: "/images/certificates/deloitte/certificate.png",
    verificationNote: "Listed on LinkedIn credentials; original certificate image pending upload.",
  },
  {
    id: "newton-school",
    title: "Newton School Workshop",
    issuer: "Newton School",
    issueDate: "Date pending verification",
    image: null,
    editableImagePath: "/images/certificates/newton-school/certificate.png",
    verificationNote: "Workshop credential listed; original certificate image pending upload.",
  },
  {
    id: "my-bharat-budget-quest",
    title: "My Bharat Budget Quest 2026",
    issuer: "Ministry of Youth Affairs & Sports, Government of India",
    issueDate: "2026",
    image: null,
    editableImagePath: "/images/certificates/my-bharat/certificate.png",
    verificationNote: "National civic participation credential; original certificate image pending upload.",
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "bca-start",
    phase: "STAGE 01",
    title: "BCA Education — Amity University Raipur",
    description:
      "Started my Bachelor of Computer Applications (2025–2028), building core academic foundations in computing, logic, and software engineering.",
    tags: ["2025–2028", "Computer Applications", "Foundations"],
  },
  {
    id: "python-core",
    phase: "STAGE 02",
    title: "Python Programming",
    description:
      "Adopted Python as my primary language for scripting, data processing, backend APIs, and machine learning experimentation.",
    tags: ["Python", "Data Handling", "Scripting"],
  },
  {
    id: "cpp-dsa",
    phase: "STAGE 03",
    title: "C++ & Problem-Solving",
    description:
      "Practising algorithmic thinking, structured logic, and problem-solving fundamentals through C++ and campus coding communities.",
    tags: ["C++", "Problem Solving", "Logic"],
  },
  {
    id: "ml-fundamentals",
    phase: "STAGE 04",
    title: "Machine Learning Fundamentals",
    description:
      "Moved from theory into applied Scikit-learn workflows—feature extraction, classification, forecasting, and unsupervised anomaly detection.",
    tags: ["Scikit-learn", "Evaluation", "Applied ML"],
  },
  {
    id: "nlp-dl",
    phase: "STAGE 05",
    title: "NLP & Deep Learning",
    description:
      "Built practical projects like AI Resume Screening (NLTK + TF-IDF) and DermaScan (TensorFlow/Keras image classification).",
    tags: ["NLTK", "TF-IDF", "TensorFlow / Keras"],
  },
  {
    id: "fullstack",
    phase: "STAGE 06",
    title: "Full-Stack Development",
    description:
      "Expanded into React, TypeScript, Next.js, Flask, FastAPI, and SQL databases to turn standalone models into usable software products.",
    tags: ["React", "TypeScript", "Flask / FastAPI"],
  },
  {
    id: "genai",
    phase: "STAGE 07",
    title: "Generative AI",
    description:
      "Completed foundational Google Cloud Skills Boost courses and integrated Google Gemini multimodal reasoning into AgroVision.",
    tags: ["Gemini API", "Multimodal", "Google Cloud"],
  },
  {
    id: "llm-apps",
    phase: "STAGE 08",
    title: "LLM Applications",
    description:
      "Designing structured-output prompts, conversational assistants, and domain-aware workflows around Large Language Models.",
    tags: ["Structured Outputs", "Prompt Engineering", "LLMs"],
  },
  {
    id: "ai-agents",
    phase: "STAGE 09",
    title: "Exploring AI Agents",
    description:
      "Currently researching multi-agent collaboration, Retrieval-Augmented Generation (RAG), and tool-using autonomous workflows.",
    tags: ["AI Agents", "RAG", "Next Frontier"],
  },
];

export const FUTURE_EXPLORATIONS: FutureExploration[] = [
  {
    title: "AI Engineering",
    description: "Production-grade evaluation, latency awareness, and reliable model-to-product integration.",
  },
  {
    title: "LLM Applications",
    description: "Domain-grounded reasoning, structured schemas, and dependable human-in-the-loop interfaces.",
  },
  {
    title: "Multi-Agent Systems",
    description: "Coordinating specialized planner, researcher, analyst, and coding agents on complex tasks.",
  },
  {
    title: "RAG (Retrieval-Augmented Generation)",
    description: "Grounding model responses in verified documents, embeddings, and hybrid search.",
  },
  {
    title: "Data Science",
    description: "Cleaner exploratory analysis, statistical rigor, and interpretable predictive modeling.",
  },
  {
    title: "Intelligent Automation",
    description: "Connecting APIs, workflows, and AI reasoning to eliminate repetitive operational bottlenecks.",
  },
  {
    title: "Scalable Software Applications",
    description: "Strengthening backend architecture, testing discipline, and cloud-ready deployment practices.",
  },
];

export const UPCOMING_FLAGSHIP = {
  badge: "UPCOMING CONCEPT · NOT YET BUILT",
  title: "NEXUS AI",
  subtitle: "Multi-Agent Intelligence Platform",
  concept:
    "A system where specialised AI agents collaborate on research, data analysis, document generation and coding assistance.",
  plannedModules: [
    {
      role: "Research Agent",
      responsibility: "Retrieves, cross-checks, and synthesizes structured evidence from source material.",
    },
    {
      role: "Data Analysis Agent",
      responsibility: "Inspects tabular datasets, runs statistical checks, and summarizes anomalies or trends.",
    },
    {
      role: "Document Agent",
      responsibility: "Transforms verified insights into structured reports, briefs, and executive summaries.",
    },
    {
      role: "Coding Assistant Agent",
      responsibility: "Drafts, validates, and refactors analytical scripts and application modules.",
    },
  ],
};

import { ResumeData } from "./types";

export const resumeData: ResumeData = {
  name: "Aanish Rizmy",
  title: "Software Engineer – AI & Backend",
  tagline: "Building AI-powered systems across intelligent agents, machine learning, computer vision, and backend engineering.",
  bio: "I am a Software Engineer focused on building robust AI backend services, cross-platform security shells, and machine learning pipelines. With hands-on experience in full-stack development, LLM architectures (RAG), and computer vision, I enjoy turning research and complex ideas into production-ready digital products that scale.",
  email: "aanishrizmy28@gmail.com",
  phone: "+94 740 386 547",
  location: "kandy, Sri Lanka",
  linkedin: "https://www.linkedin.com/in/aanish-rizmy-a63309287/",
  github: "https://github.com/aanishalien",
  education: [
    {
      degree: "Pearson BTEC Higher National Diploma (HND) in Computing",
      specialization: "Software Engineering",
      institution: "kandy, Sri Lanka",
      duration: "Expected Jun 2025",
      location: "Colombo, Sri Lanka"
    }
  ],
  experience: [
    {
      company: "OXO",
      role: "Software Engineer – AI Backend",
      duration: "Sep 2025 – Present",
      location: "Colombo, LK",
      highlights: [
        "Leading development of CGP (Career Guidance Platform) product suite, architecting AI backend services that power career guidance features for thousands of users.",
        "Engineered CGPShell, a cross-platform Browser Lockdown application (alternative to Safe Exam Browser) targeting Windows, macOS, and Ubuntu, using C# and .NET — ensuring system-level security for online assessments.",
        "Implemented macOS kiosk mode, CGEventTap keyboard blocking, multi-monitor blocking, and native WebKit overlay management for CGPShell's macOS build.",
        "Designed and built Ubuntu/Linux prototype using X11 input grabbing, GNOME shortcut suppression, and always-on-top Avalonia overlays for secure exam enforcement."
      ]
    },
    {
      company: "R-Tech Solutions",
      role: "Full Stack Software Developer",
      duration: "Jan 2025 – Aug 2025",
      location: "kandy, LK",
      highlights: [
        "Designed and developed a cloud-based POS system using React.js and Django, delivering modules for user onboarding, business settings, and transaction processing.",
        "Built and deployed RESTful APIs with Django, enabling modular backend communication for the POS platform.",
        "Led frontend development of an AI-powered Job Search mobile app using React Native, implementing onboarding, job recommendation, and filtering screens.",
        "Integrated FastAPI backend services with ML models for job matching, resume parsing, and personalized recommendations served in real time.",
        "Trained and deployed job relevance scoring models using PyTorch and scikit-learn; managed data pipelines between mobile clients and AI backend."
      ]
    },
    {
      company: "Codespider Sri Lanka",
      role: "Associate Frontend Developer",
      duration: "Jul 2023 – Dec 2024",
      location: "Colombo, LK",
      highlights: [
        "Designed and built dynamic, reusable UI components for enterprise-level ERP systems using Angular and TypeScript.",
        "Standardized metrics dashboards across multiple microservices, improving visibility and reporting consistency.",
        "Participated in code reviews, performance optimizations, and bug fixes across various ERP modules serving internal business operations."
      ]
    }
  ],
  projects: [
    {
      title: "Multi-Query RAG",
      techStack: ["Python", "FAISS", "LangChain", "Claude API", "Sentence Transformers"],
      description: "A production-grade Retrieval-Augmented Generation (RAG) pipeline supporting multi-PDF uploads with a full ingestion → chunking → embedding → retrieval → generation workflow.",
      highlights: [
        "Integrated FAISS vector database for efficient similarity search and Sentence Transformers for dense embeddings; connected Claude API as the LLM generation layer.",
        "Implemented multi-query reformulation to improve retrieval recall, alongside evaluation metrics for answer quality and chunk relevance."
      ],
      githubUrl: "https://github.com/aanishalien/multi-query-rag"
    },
    {
      title: "ChefMate",
      techStack: ["React Native", "FastAPI", "Computer Vision", "Supabase", "AWS S3", "Roboflow"],
      description: "A cross-platform mobile recipe platform with AI-powered ingredient recognition using computer vision — users can photograph ingredients to receive matched recipes instantly.",
      highlights: [
        "Built and labelled a custom ingredient dataset using Roboflow for data annotation and model training; integrated FastAPI backend to serve real-time CV model inference.",
        "Architected full backend with Supabase (PostgreSQL + Auth) and AWS S3 for media storage; React Native frontend with TypeScript for iOS and Android."
      ],
      isDevelopment: true
    },
    {
      title: "AI-Powered Combat Analyzer",
      techStack: ["YOLOv8", "OpenCV", "Roboflow", "Python"],
      description: "A real-time combat sports video analysis system using YOLOv8 and OpenCV, detecting fighters, boxing gloves, and referees with bounding box visualization and confidence scores.",
      highlights: [
        "Annotated and trained on a custom dataset built with Roboflow, defining three object classes (fighter, glove, referee) for domain-specific detection accuracy."
      ],
      githubUrl: "https://github.com/aanishalien/combat-analyzer"
    },
    {
      title: "AI Decision Support System",
      techStack: ["Python", "FAISS", "LLM", "RAG"],
      description: "A RAG-based decision support system featuring document ingestion, chunking, embedding generation, FAISS vector storage, and LLM-powered answer synthesis.",
      highlights: [
        "Architected the full pipeline to support complex domain queries against private document corpora with retrieval-augmented generation for grounded responses."
      ],
      githubUrl: "https://github.com/aanishalien/ai-decision-support"
    },
    {
      title: "AI Research Agent",
      techStack: ["FastAPI", "Docker", "Python", "REST API"],
      description: "An autonomous AI research agent that plans multi-step tasks, executes web searches, and synthesizes structured answers via a REST API.",
      highlights: [
        "Containerized with Docker and served via FastAPI; agent autonomously decomposes research queries into executable subtasks with iterative reasoning loops."
      ],
      githubUrl: "https://github.com/aanishalien/ai-research-agent"
    }
  ],
  skills: [
    {
      category: "Languages",
      skills: ["Python", "JavaScript", "TypeScript", "C#", "SQL", "HTML5", "CSS"]
    },
    {
      category: "Frameworks & UI",
      skills: ["React.js", "React Native", "AngularJS", "FastAPI", "Django", ".NET / Avalonia UI"]
    },
    {
      category: "AI & Machine Learning",
      skills: ["PyTorch", "scikit-learn", "YOLOv8", "OpenCV", "Sentence Transformers", "LangChain", "FAISS", "Roboflow"]
    },
    {
      category: "Developer Tools",
      skills: ["Git", "Docker", "Supabase", "AWS S3", "PostgreSQL", "MySQL", "REST APIs", "Postman", "Bitbucket"]
    }
  ],
  platforms: ["macOS", "Ubuntu Linux", "AWS", "Azure"]
};

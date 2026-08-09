// Source of Truth Portfolio Data for Md. Aktaruzzman Emon
import { 
  Terminal, Shield, Database, Cpu, Code2, 
  GitBranch, Settings, Layers, Lock, Server, 
  Brain, Bot, Sparkles, Network, Globe, Cloud, 
  Award, GraduationCap, FileCheck, Activity
} from 'lucide-react';

export const personalInfo = {
  name: "Md. Aktaruzzman Emon",
  title: "Software & AI Engineer",
  subTitle: "Computer Science Undergraduate | Systems & Agentic AI Specialist",
  description: "Computer Science undergraduate bridging Systems Programming, AI Engineering, and AI Agent Development. I build performant C/C++ utilities, engineer relational database systems, and develop autonomous AI Agent & RAG workflows.",
  email: "mdaktaruzzman1156@gmail.com",
  github: "https://github.com/md-aktaruzzman-emon",
  githubUsername: "@md-aktaruzzman-emon",
  linkedin: "https://www.linkedin.com/in/mdaktaruzzmanemon/",
  avatarUrl: "https://avatars.githubusercontent.com/u/208047257?v=4",
  status: "Actively seeking Software Engineering & AI Development Internships",
  location: "Bangladesh",
  summary: "Enthusiastic Computer Science student passionate about software engineering, systems programming, and modern AI agent development. Focused on writing clean, scalable code and delivering practical technical solutions."
};

// 8 Categorized Skill Matrices
export const skillsCategories = [
  {
    title: "AI Agent Development",
    icon: Bot,
    description: "Building autonomous AI agents, tool invocation pipelines, and multi-agent coordination frameworks.",
    skills: [
      { name: "Agentic AI & Workflows", level: "Advanced", progress: 85, desc: "Autonomous task planning, loop execution, and agentic control flow." },
      { name: "Model Context Protocol (MCP)", level: "Intermediate-Advanced", progress: 80, desc: "Standardized tool integration and server-client agent communication." },
      { name: "RAG Systems", level: "Advanced", progress: 85, desc: "Retrieval-Augmented Generation, chunking, and semantic vector retrieval." },
      { name: "Tool & Function Calling", level: "Advanced", progress: 90, desc: "Structured JSON schema tool calling for live API & database execution." },
      { name: "LangChain & LangGraph", level: "Intermediate", progress: 75, desc: "Chain construction, stateful graph agents, and memory management." },
      { name: "Prompt Engineering", level: "Advanced", progress: 90, desc: "System prompts, zero-shot/few-shot chain-of-thought engineering." }
    ]
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    description: "Exploring foundational ML models, transformer architectures, and vector embeddings.",
    skills: [
      { name: "PyTorch", level: "Intermediate", progress: 70, desc: "Tensor manipulations, neural network architecture, and model training." },
      { name: "Hugging Face & Transformers", level: "Intermediate", progress: 75, desc: "Pipeline loading, open-source model inference, and fine-tuning." },
      { name: "Vector Databases", level: "Intermediate-Advanced", progress: 80, desc: "Vector indexing with Pinecone, ChromaDB, and similarity search." },
      { name: "LLM Integration", level: "Advanced", progress: 85, desc: "Interfacing with OpenAI, Anthropic, and local Ollama models." }
    ]
  },
  {
    title: "Programming Languages",
    icon: Code2,
    description: "Core syntax, data structure manipulation, and object-oriented architecture.",
    skills: [
      { name: "Python", level: "Advanced", progress: 90, desc: "AI scripting, socket programming, security tools, and automation." },
      { name: "C", level: "Advanced", progress: 90, desc: "Low-level memory management, pointer manipulation, and system calls." },
      { name: "C++", level: "Intermediate-Advanced", progress: 85, desc: "OOP, Standard Template Library (STL), templates, and CMake builds." },
      { name: "Java", level: "Intermediate", progress: 75, desc: "Object-oriented software design, multithreading, and JDBC." },
      { name: "JavaScript", level: "Intermediate-Advanced", progress: 80, desc: "Async/await execution, ES6+, DOM manipulation, and React APIs." },
      { name: "SQL", level: "Intermediate-Advanced", progress: 80, desc: "Relational database queries, index optimization, constraints, and joins." }
    ]
  },
  {
    title: "Systems & Operating Systems",
    icon: Cpu,
    description: "Low-level POSIX environments, operating system schedulers, and networking.",
    skills: [
      { name: "Linux Systems", level: "Advanced", progress: 85, desc: "Shell scripting (Bash), POSIX API, systemd, process scheduling, IPC." },
      { name: "Networking (TCP/IP)", level: "Intermediate", progress: 80, desc: "Socket programming, routing, network packet headers, and protocols." },
      { name: "Database Systems", level: "Intermediate-Advanced", progress: 80, desc: "Relational database design, transactions, normalization, and ACID." }
    ]
  },
  {
    title: "Frontend Development",
    icon: Globe,
    description: "Modern, responsive, user-first web applications and design systems.",
    skills: [
      { name: "React 19", level: "Advanced", progress: 85, desc: "Component architecture, hooks, state management, and performance." },
      { name: "Next.js", level: "Intermediate", progress: 75, desc: "Server components, routing, SSR, and API route handlers." },
      { name: "Tailwind CSS v4", level: "Advanced", progress: 90, desc: "Modern CSS variables, responsive grids, and visual themes." },
      { name: "Framer Motion", level: "Intermediate-Advanced", progress: 80, desc: "Micro-interactions, layout transitions, and scroll animations." }
    ]
  },
  {
    title: "Backend Development",
    icon: Server,
    description: "Server architecture, API endpoints, and database connectors.",
    skills: [
      { name: "Node.js", level: "Intermediate-Advanced", progress: 80, desc: "Event loop execution, server APIs, and backend controllers." },
      { name: "Express.js", level: "Intermediate-Advanced", progress: 80, desc: "RESTful route routing, middleware pipelines, and error handling." },
      { name: "FastAPI", level: "Intermediate", progress: 75, desc: "Python asynchronous web APIs, Pydantic typing, and Swagger docs." }
    ]
  },
  {
    title: "Databases & Storage",
    icon: Database,
    description: "Data modeling, schema design, and transactional queries.",
    skills: [
      { name: "MySQL", level: "Intermediate-Advanced", progress: 85, desc: "Relational schema modeling, foreign keys, views, and stored procedures." },
      { name: "PostgreSQL", level: "Intermediate", progress: 75, desc: "Advanced SQL features, JSONB fields, and index optimization." },
      { name: "MongoDB", level: "Intermediate", progress: 70, desc: "NoSQL document collections, aggregation pipelines, and schema modeling." }
    ]
  },
  {
    title: "Cloud & Developer Tools",
    icon: Settings,
    skills: [
      { name: "Git & GitHub", level: "Advanced", progress: 90, desc: "Branching workflows, rebasing, pull requests, and commit hygiene." },
      { name: "Docker", level: "Intermediate", progress: 70, desc: "Containerization of applications, Dockerfiles, and multi-container setups." },
      { name: "GitHub Actions", level: "Intermediate", progress: 75, desc: "CI/CD pipelines, automated testing, formatting, and builds." },
      { name: "Vercel & Netlify", level: "Advanced", progress: 85, desc: "Automated continuous deployment and production hosting." },
      { name: "VS Code & Linux CLI", level: "Advanced", progress: 95, desc: "Developer environment tuning, multi-target debugging, and terminal scripts." },
      { name: "Wireshark & Nmap", level: "Advanced", progress: 85, desc: "Protocol decoding, active scanning, and security audits." }
    ]
  }
];

// Detailed Real Projects with Case Study Data
export const projects = [
  {
    id: 1,
    title: "Disaster Relief Resource Management System (DRRMS)",
    repoName: "Database-Project",
    category: "Full-Stack & DB",
    tags: ["JavaScript", "SQL", "Database Systems", "Node.js", "Express", "MySQL"],
    shortDescription: "A relational database system designed to manage, track, and allocate emergency supplies and inventory centers during disaster operations.",
    status: "Completed",
    github: "https://github.com/md-aktaruzzman-emon/Database-Project",
    demo: null,
    // Case Study Breakdown
    problemSolved: "During natural disasters, relief organizations struggle to track inventory across multiple distribution centers, leading to resource deficits, duplicate dispatches, and delayed aid.",
    architecture: "Built with a relational MySQL database schema enforcing strict 3NF normalization and ACID transactional guarantees, connected to a JavaScript/Node.js backend REST service.",
    features: [
      "Relational schema for tracking emergency items, victim requirements, and distribution hubs",
      "Transactional integrity rules ensuring resource dispatches never exceed inventory levels",
      "Role-based access control separating central dispatchers from field operators",
      "Optimized SQL queries, views, and index structures for real-time inventory reporting"
    ],
    challenges: "Handling concurrent resource requests from multiple field teams simultaneously without causing race conditions or database deadlocks during inventory deduction.",
    learnings: "Mastered SQL transaction isolation levels, two-phase locking concepts, database index optimization, and REST API controller patterns.",
    futureImprovements: "Integrating geospatial mapping (GIS) to calculate optimal delivery routes between distribution hubs and disaster sites."
  },
  {
    id: 2,
    title: "Autonomous AI Agent & RAG Orchestrator",
    repoName: "AI-Agent-Showcase",
    category: "AI & Agents",
    tags: ["Python", "LangChain", "RAG", "MCP", "Vector DB", "FastAPI"],
    shortDescription: "An intelligent multi-agent system utilizing Retrieval-Augmented Generation (RAG) and tool calling to answer queries over complex documentation.",
    status: "Active Development",
    github: "https://github.com/md-aktaruzzman-emon",
    demo: null,
    // Case Study Breakdown
    problemSolved: "Static LLMs struggle with domain-specific knowledge and real-time data retrieval, often generating confident hallucinations when asked technical questions.",
    architecture: "Employs an agentic loop pattern leveraging Model Context Protocol (MCP) servers, vector database semantic retrieval (ChromaDB), and structured JSON tool calling.",
    features: [
      "Multi-step reasoning agent capable of invoking live web searches and local database tools",
      "Vector embeddings and RAG pipeline for context-aware technical document querying",
      "Model Context Protocol (MCP) integration for standardized agent-tool interaction",
      "Built-in conversation memory management and token consumption guardrails"
    ],
    challenges: "Preventing infinite agent execution loops when tool output returns ambiguous data, and optimizing vector chunk size for accurate retrieval context.",
    learnings: "Gained deep insights into agentic decision-making, vector similarity metrics (Cosine/Dot product), system prompt structuring, and asynchronous Python API handlers.",
    futureImprovements: "Implementing LangGraph state machines for persistent multi-agent collaboration across long-running tasks."
  },
  {
    id: 3,
    title: "Data Structures & Algorithms Journey",
    repoName: "-DSA-Journey",
    category: "Systems & Cyber",
    tags: ["C++", "Data Structures", "Algorithms", "STL", "CMake"],
    shortDescription: "A C++ codebase documenting my learning and problem-solving journey across core algorithms, featuring clean implementations of dynamic programming and graph structures.",
    status: "Ongoing",
    github: "https://github.com/md-aktaruzzman-emon/-DSA-Journey",
    demo: null,
    // Case Study Breakdown
    problemSolved: "Mastering complex algorithmic problem-solving demands clean, memory-efficient implementations of fundamental data models rather than relying on abstract libraries.",
    architecture: "Organized C++ repository featuring modular, well-documented solutions categorized by topic (Trees, Graphs, Dynamic Programming, Heaps, and Sorting).",
    features: [
      "Optimized implementations of Dijkstra, Kruskal, Disjoint Set Union (DSU), and Segment Trees",
      "Dynamic programming solutions for knapsack, LCS, and shortest path benchmarks",
      "Leverages C++ Standard Template Library (STL) containers for minimal space overhead",
      "Built with CMake cross-platform compile configurations"
    ],
    challenges: "Avoiding stack overflow during deep recursive graph traversals and optimizing pointer indirection for cache-friendly memory access.",
    learnings: "Deepened mastery of algorithmic time/space complexity analysis (Big-O), pointer safety, and low-level C++ efficiency.",
    futureImprovements: "Adding lock-free concurrent data structures for multi-threaded access tests."
  },
  {
    id: 4,
    title: "Systems Programming & Defensive Security Practice",
    repoName: "Systems-Security-Practice",
    category: "Systems & Cyber",
    tags: ["C", "C++", "Linux POSIX", "Networking", "Wireshark", "Nmap"],
    shortDescription: "Low-level system programs and network scripts focused on exploring Linux POSIX APIs, socket communication, memory safety audits, and traffic analysis.",
    status: "In Progress",
    github: "https://github.com/md-aktaruzzman-emon",
    demo: null,
    // Case Study Breakdown
    problemSolved: "High-level software often hides system vulnerabilities like buffer overflows, resource leaks, and unencrypted socket streams that compromise system security.",
    architecture: "Linux user-space utilities utilizing POSIX APIs (fork, pthread, socket, select) alongside network packet capture tools.",
    features: [
      "Multi-threaded TCP/UDP socket server & client communication channels",
      "POSIX process management, inter-process communication (IPC), and thread synchronization",
      "Defensive code auditing checking array bounds to prevent buffer overflow vulnerabilities",
      "Network packet inspection using Wireshark and active service discovery using Nmap"
    ],
    challenges: "Ensuring proper mutex locking across concurrent socket worker threads to prevent data races and socket descriptor leaks.",
    learnings: "Acquired hands-on knowledge of POSIX system calls, TCP handshake packet structures, and defensive secure coding techniques.",
    futureImprovements: "Developing eBPF kernel hooks for kernel-level packet filtering."
  }
];

// Education History
export const educationData = [
  {
    institution: "Computer Science Undergraduate Program",
    degree: "Bachelor of Science in Computer Science & Engineering",
    period: "2023 - Present (Expected Graduation: 2026/2027)",
    location: "Bangladesh",
    description: "Focusing on Software Engineering, Systems Programming, Database Systems, Computer Networks, and AI Development.",
    coursework: ["Data Structures & Algorithms", "Object-Oriented Programming (Java/C++)", "Database Management Systems (SQL)", "Operating Systems & Linux", "Computer Networks", "Software Engineering Principles"]
  },
  {
    institution: "Higher Secondary Certificate (HSC)",
    degree: "Science Stream",
    period: "Completed",
    location: "Bangladesh",
    description: "Graduated with strong foundations in Higher Mathematics, Physics, Chemistry, and Information Technology.",
    coursework: ["Higher Mathematics", "Physics", "Chemistry", "Information & Communication Technology"]
  }
];

// Technical Certifications & Credentials
export const certificationsData = [
  {
    title: "Relational Database Design & SQL Optimization",
    issuer: "Academic & Online Certification",
    date: "2024",
    skills: ["SQL", "Database Normalization", "Index Design", "Transactions"],
    credentialUrl: "#"
  },
  {
    title: "Systems Programming & Linux Kernel Fundamentals",
    issuer: "Self-Directed & Practice Audit",
    date: "2024",
    skills: ["C", "POSIX API", "Linux OS", "Memory Management"],
    credentialUrl: "#"
  },
  {
    title: "AI Engineering & LLM Application Foundations",
    issuer: "Developer Specialization",
    date: "2025",
    skills: ["Python", "RAG Systems", "LangChain", "Prompt Engineering"],
    credentialUrl: "#"
  }
];

// Achievements & Milestones
export const achievementsData = [
  {
    title: "GitHub Open Source & Repo Milestones",
    category: "Open Source",
    description: "Engineered and published public repositories including the DRRMS Database Project and DSA Journey in C++.",
    icon: GitBranch
  },
  {
    title: "200+ Algorithmic Problems Solved",
    category: "Competitive Programming",
    description: "Practiced and mastered fundamental data structures (Trees, Graphs, DP) in C++ across competitive coding platforms.",
    icon: Activity
  },
  {
    title: "Defensive Security CTF & Packet Analysis",
    category: "Cybersecurity",
    description: "Participated in network packet auditing and vulnerability scanner practice using Wireshark and Nmap.",
    icon: Shield
  },
  {
    title: "Academic Project Recognition",
    category: "Academic",
    description: "Designed and implemented the Disaster Relief Resource Management System (DRRMS) as part of core CS coursework.",
    icon: Award
  }
];

// Currently Learning Topics with Progress
export const currentlyLearning = [
  {
    topic: "Agentic AI & Multi-Agent Workflows (LangGraph, MCP)",
    category: "AI Engineering",
    progress: 85,
    description: "Building stateful multi-agent systems, loop execution controllers, and standardized tool connectors."
  },
  {
    topic: "RAG Systems & Vector Database Indexing",
    category: "AI & Data",
    progress: 80,
    description: "Optimizing document chunking strategies, vector embeddings (ChromaDB), and hybrid semantic search."
  },
  {
    topic: "System Design & Distributed Scalability",
    category: "Software Engineering",
    progress: 75,
    description: "Studying load balancing, caching strategies (Redis), data replication, and microservice architectures."
  },
  {
    topic: "PyTorch & Open Source LLM Fine-Tuning",
    category: "Machine Learning",
    progress: 70,
    description: "Exploring tensor computations, parameter-efficient fine-tuning (LoRA), and local model inference."
  }
];

export const learningJourney = [
  {
    period: "Ongoing",
    title: "AI Agent Development & RAG Architectures",
    focus: "Building multi-agent task flows, Model Context Protocol (MCP) servers, vector databases, and LLM tool calling pipelines."
  },
  {
    period: "Ongoing",
    title: "Systems Programming & Linux POSIX API",
    focus: "Process control, POSIX threads (pthread), mutexes, condition variables, network programming, and Unix domain sockets."
  },
  {
    period: "Ongoing",
    title: "Database Internals & Advanced SQL",
    focus: "Relational schema design, SQL query optimization, transactions (ACID properties), index structures, and resource management."
  },
  {
    period: "Academic",
    title: "Algorithms & Java OOP",
    focus: "Data structure implementation (heaps, trees, graphs), algorithmic optimization, object-oriented design patterns, and encapsulation."
  }
];

export const workflowSteps = [
  {
    title: "Defense in Depth & Security Modeling",
    description: "Analyzing attack vectors at the design phase. Limiting process privileges, validating inputs strictly, and verifying bounds before memory allocations.",
    icon: Lock
  },
  {
    title: "Low-level & Algorithmic Optimization",
    description: "Measuring memory footprint, profiling dynamic allocations, avoiding pointer memory leaks, and optimizing loop structures.",
    icon: Terminal
  },
  {
    title: "Structured Version Control",
    description: "Following semantic versioning, granular commits, detailed PR writeups, and running code linting checks locally using pre-commit git hooks.",
    icon: GitBranch
  },
  {
    title: "Automated Build & CI Verification",
    description: "Utilizing CMake for C/C++ targets, Maven/npm for web targets, and deploying GitHub Actions pipelines to compile and run tests on push.",
    icon: Server
  }
];

export const experienceMock = [
  {
    role: "Open Source Contributor & AI / Systems Developer",
    entity: "Independent Practice (@md-aktaruzzman-emon)",
    period: "2024 - Present",
    points: [
      "Engineered database systems, DSA problem solvers, and AI agent prototypes applying CS theory.",
      "Audited C++ and SQL codebases for security boundaries and structural efficiency.",
      "Maintained structured repositories on GitHub following clean commit and documentation standards."
    ]
  },
  {
    role: "Academic Projects & CS Laboratory Work",
    entity: "Computer Science Undergraduate Curriculum",
    period: "2023 - Present",
    points: [
      "Designed and developed the Disaster Relief Resource Management System (DRRMS) database project.",
      "Engineered relational database models, writing complex SQL queries, views, triggers, and indices.",
      "Studied assembly languages, operating system schedulers, and basic network protocols."
    ]
  },
  {
    role: "Technical Communities & Security CTFs",
    entity: "Developer Forums & Defensive Cyber Practice",
    period: "2024 - Present",
    points: [
      "Engaged in defensive cybersecurity challenges focusing on packet capture analysis (Wireshark) and active scanning (Nmap).",
      "Contributed to developer discussions regarding C/C++ memory allocation and database normalization.",
      "Maintained a continuous learning log documenting Linux configurations and networking protocols."
    ]
  }
];

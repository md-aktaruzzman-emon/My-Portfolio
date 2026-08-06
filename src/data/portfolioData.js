import { 
  Terminal, Shield, Database, Cpu, Code2, 
  GitBranch, Settings, Lock, Server, 
  Bot, Brain, Sparkles, Network, Globe, Award, GraduationCap, Briefcase, FileText
} from 'lucide-react';

export const personalInfo = {
  name: "Md. Aktaruzzman Emon",
  title: "Software Engineer & AI Systems Developer",
  subTitle: "Computer Science Undergraduate | AI Agents & Systems Specialist",
  headline: "Building Autonomous AI Agents, Scalable Systems & High-Performance Applications",
  bio: "Computer Science undergraduate specializing in Software Engineering, AI Agent Development, and Systems Architecture. Passionate about bridging low-level system performance with cutting-edge Large Language Model orchestration, RAG pipelines, and multi-agent workflows.",
  email: "mdaktaruzzman1156@gmail.com",
  github: "https://github.com/md-aktaruzzman-emon",
  githubUsername: "@md-aktaruzzman-emon",
  linkedin: "https://www.linkedin.com/in/mdaktaruzzmanemon/",
  avatarUrl: "https://avatars.githubusercontent.com/u/208047257?v=4",
  resumeUrl: "#resume",
  status: "Available for Software Engineering, AI Engineering & AI Agent Internships",
  location: "Bangladesh",
  educationSummary: "B.Sc. in Computer Science & Engineering (Undergraduate)",
  targetRoles: ["Software Engineer", "AI Engineer", "AI Agent Developer", "Backend Systems Engineer"]
};

export const skillsCategories = [
  {
    category: "AI Agents & Agentic AI",
    icon: Bot,
    description: "Multi-agent orchestration, tool calling, memory management, and autonomous workflows.",
    skills: [
      { name: "LangChain & LangGraph", level: "Intermediate-Advanced", desc: "Building stateful multi-agent graphs, agent loops, human-in-the-loop controls." },
      { name: "Agentic Workflows", level: "Advanced", desc: "Autonomous task decomposition, planning, reflection, and multi-agent coordination." },
      { name: "Retrieval-Augmented Generation (RAG)", level: "Advanced", desc: "Vector indexing, semantic search, hybrid retrieval, and context compression." },
      { name: "Model Context Protocol (MCP)", level: "Intermediate", desc: "Connecting AI agents with local OS APIs, tools, databases, and custom MCP servers." },
      { name: "Prompt Engineering & Evaluation", level: "Advanced", desc: "Structured output parsing, system prompt design, few-shot prompting, and hallucination reduction." }
    ]
  },
  {
    category: "AI & Machine Learning",
    icon: Brain,
    description: "Large Language Models, vector embeddings, fine-tuning concepts, and NLP.",
    skills: [
      { name: "Large Language Models (LLMs)", level: "Advanced", desc: "OpenAI GPT-4, Claude, Llama 3, DeepSeek, local model execution via Ollama." },
      { name: "Vector Databases", level: "Intermediate", desc: "ChromaDB, Pinecone, FAISS for dense vector indexing and similarity retrieval." },
      { name: "PyTorch & Scikit-Learn", level: "Intermediate", desc: "Neural network fundamentals, model evaluation, classification, and embeddings." },
      { name: "Python AI Ecosystem", level: "Advanced", desc: "NumPy, Pandas, Asyncio, Pydantic, FastMCP, and HuggingFace Transformers." }
    ]
  },
  {
    category: "Programming Languages",
    icon: Code2,
    description: "Core algorithmic foundations and high-performance development.",
    skills: [
      { name: "Python", level: "Advanced", progress: 92, desc: "Asynchronous Python, AI agent toolings, API clients, and backend automation." },
      { name: "C / C++", level: "Advanced", progress: 88, desc: "Pointers, POSIX system calls, memory management, CMake builds, and STL." },
      { name: "Java", level: "Intermediate", progress: 78, desc: "Object-oriented design patterns, multithreading, enterprise application structure." },
      { name: "SQL", level: "Intermediate-Advanced", progress: 85, desc: "Complex queries, ACID transactions, relational schema design, indexing." },
      { name: "JavaScript / TypeScript", level: "Intermediate", progress: 80, desc: "Modern ES6+, Node.js runtime, asynchronous state management, React 19." }
    ]
  },
  {
    category: "Backend & Systems",
    icon: Cpu,
    description: "Scalable backend APIs, operating system internals, and networking.",
    skills: [
      { name: "FastAPI & Node.js", level: "Intermediate-Advanced", desc: "RESTful endpoints, WebSockets, async request handlers, middleware." },
      { name: "Linux Systems & POSIX", level: "Advanced", desc: "Bash scripting, systemd, process scheduling, inter-process communication." },
      { name: "Computer Networks & Sockets", level: "Intermediate", desc: "TCP/IP stack, raw sockets, packet decoding, HTTP/HTTPS protocol mechanics." }
    ]
  },
  {
    category: "Databases & Storage",
    icon: Database,
    description: "Relational, vector, and key-value datastores.",
    skills: [
      { name: "PostgreSQL & MySQL", level: "Intermediate-Advanced", desc: "Relational modeling, triggers, stored procedures, query optimization." },
      { name: "ChromaDB & FAISS", level: "Intermediate", desc: "Local vector stores for embeddings and similarity search pipelines." },
      { name: "Redis", level: "Basic-Intermediate", desc: "Caching layers, pub/sub messaging, session stores." }
    ]
  },
  {
    category: "Tools & DevOps",
    icon: Settings,
    description: "Version control, CI/CD, containerization, and developer workflow.",
    skills: [
      { name: "Git & GitHub", level: "Advanced", desc: "Branching workflows, rebasing, pull requests, pre-commit hooks, CI/CD." },
      { name: "Docker", level: "Intermediate", desc: "Containerizing python AI applications, multi-stage builds, environment isolation." },
      { name: "Wireshark & Nmap", level: "Advanced", desc: "Network traffic auditing, active service mapping, packet analysis." }
    ]
  }
];

export const aiShowcaseProjects = [
  {
    id: "ai-1",
    title: "Autonomous Agentic AI Developer & Memory Hub",
    tagline: "Stateful Multi-Agent System using LangGraph & MCP",
    description: "An autonomous agent system featuring tool-calling capabilities, Model Context Protocol (MCP) integrations, persistent memory vector stores, and human-in-the-loop execution controls.",
    category: "AI Agents",
    techStack: ["LangGraph", "LangChain", "Python", "FastMCP", "ChromaDB", "Ollama / GPT-4"],
    github: "https://github.com/md-aktaruzzman-emon",
    demo: null,
    status: "Active Research",
    problemSolved: "Standard LLM setups lack state persistence, OS-level tool integration, and deterministic execution loops for multi-step tasks.",
    keyFeatures: [
      "Stateful execution DAG built with LangGraph to handle iterative planning and code evaluation loops.",
      "Custom Model Context Protocol (MCP) servers exposing local filesystem and terminal execution APIs.",
      "Hybrid RAG engine utilizing dense embeddings for long-term agent memory recall.",
      "Human-in-the-loop approval step before executing system modifying shell commands."
    ],
    whatILearned: "Deepened understanding of state graphs, cycle handling in agentic reasoning, memory serialization, and safety boundaries in autonomous tool usage.",
    futureImprovements: "Implementing distributed multi-agent swarm protocols and automatic prompt tuning."
  },
  {
    id: "ai-2",
    title: "Smart Contextual RAG Knowledge Engine",
    tagline: "Semantic Search & Context Compression Pipeline",
    description: "A production-oriented Retrieval-Augmented Generation (RAG) system engineered to parse technical documentation, index vector embeddings, and generate hallucination-free answers.",
    category: "AI & Machine Learning",
    techStack: ["Python", "FastAPI", "FAISS", "HuggingFace", "OpenAI API", "Pydantic"],
    github: "https://github.com/md-aktaruzzman-emon",
    demo: null,
    status: "Completed Prototype",
    problemSolved: "Naive RAG systems suffer from context fragmentation, irrelevant chunk retrieval, and LLM hallucination on complex technical manuals.",
    keyFeatures: [
      "Recursive chunking algorithm with semantic overlap to preserve code block context.",
      "Hybrid keyword (BM25) and dense vector (FAISS) re-ranking pipeline.",
      "Automated citation tracking linking generated answers to exact source document pages.",
      "FastAPI endpoint streaming responses with sub-second latency."
    ],
    whatILearned: "Mastered vector space similarity math, context window compression techniques, and prompt evaluation benchmarks.",
    futureImprovements: "Adding graph-based RAG (GraphRAG) for entity relationship mapping."
  }
];

export const projects = [
  {
    id: 1,
    title: "Disaster Relief Resource Management System (DRRMS)",
    repoName: "Database-Project",
    tagline: "Transactional Relational Database & Resource Allocation Engine",
    description: "A relational database application designed to manage, track, and allocate emergency supplies, victim requests, and inventory distribution centers during disaster relief operations.",
    category: "Software Engineering",
    tags: ["JavaScript", "SQL", "Database Systems", "Node.js", "Express"],
    problemSolved: "In emergency relief scenarios, manual inventory tracking leads to misallocated supplies, duplicate distribution, and delayed response times.",
    features: [
      "Relational database schema enforcing strict 3NF normalization for inventory & victim requests.",
      "Transactional integrity rules preventing inventory deficits during simultaneous emergency dispatches.",
      "Role-based access control (RBAC) distinguishing field operators from system administrators.",
      "Optimized SQL queries, views, and indexes producing fast resource allocation reports."
    ],
    whatILearned: "Gained hands-on expertise in ACID transactions, relational database modeling, foreign key cascade behaviors, and SQL query tuning.",
    futureImprovements: "Adding real-time geographic map overlays and automated SMS notifications for field teams.",
    github: "https://github.com/md-aktaruzzman-emon/Database-Project",
    demo: null,
    status: "Completed"
  },
  {
    id: 2,
    title: "Data Structures & Algorithms Benchmarking Suite",
    repoName: "-DSA-Journey",
    tagline: "High-Performance C++ Algorithmic Implementations",
    description: "A continuous C++ codebase documenting learning and problem-solving across core Data Structures and Algorithms (DSA), featuring clean implementations and memory efficiency benchmarks.",
    category: "Systems & Algorithms",
    tags: ["C++", "Data Structures", "Algorithms", "STL", "CMake"],
    problemSolved: "Understanding real-world memory access patterns and algorithmic trade-offs beyond abstract pseudocode.",
    features: [
      "Modular C++ implementations of Trees, Graphs, Heap structures, Segment Trees, and Disjoint Set Union (DSU).",
      "Dynamic Programming, Greedy strategy, and Graph traversal (BFS/DFS/Dijkstra) benchmark solutions.",
      "Memory efficiency optimizations utilizing C++ STL containers and pointer manipulation.",
      "Structured unit test scripts verifying boundary cases and time complexities."
    ],
    whatILearned: "Refined low-level C++ efficiency, pointer mechanics, space-time complexity analysis, and competitive problem-solving patterns.",
    futureImprovements: "Integrating automated benchmarking graphs comparing cache miss rates across custom vs standard containers.",
    github: "https://github.com/md-aktaruzzman-emon/-DSA-Journey",
    demo: null,
    status: "Active / Ongoing"
  },
  {
    id: 3,
    title: "Systems Programming & Security Boundary Audit",
    repoName: "Systems-Security-Practice",
    tagline: "Linux POSIX APIs, Socket Programming & Security Auditing",
    description: "Low-level system programs and network scripts focused on exploring Linux POSIX APIs, multi-threaded socket communication, memory safety audits, and network packet analysis.",
    category: "Systems & Cyber",
    tags: ["C", "C++", "Linux POSIX", "Socket Programming", "Wireshark"],
    problemSolved: "Identifying structural vulnerabilities such as buffer overflows, memory leaks, and unhandled socket errors at the system layer.",
    features: [
      "POSIX process management, thread synchronization (pthreads, mutexes), and IPC mechanisms.",
      "Multi-client TCP/UDP socket server architectures in C/C++ handling concurrent network connections.",
      "Memory boundary auditing scripts preventing buffer overflow conditions.",
      "Network packet inspection using Wireshark and active host scanning scripts via Nmap."
    ],
    whatILearned: "Deepened core understanding of kernel-space vs user-space interactions, TCP handshake mechanics, and defensive input sanitization.",
    futureImprovements: "Building a lightweight custom packet filtering firewall kernel module.",
    github: "https://github.com/md-aktaruzzman-emon",
    demo: null,
    status: "Active / Ongoing"
  }
];

export const educationTimeline = [
  {
    degree: "Bachelor of Science in Computer Science & Engineering",
    institution: "University Undergraduate Program",
    period: "2023 - Present (Expected Graduation: 2027)",
    location: "Bangladesh",
    status: "Currently Enrolled",
    keyCoursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (C++/Java)",
      "Database Management Systems (DBMS)",
      "Operating Systems & Systems Programming",
      "Computer Networks & Security Fundamentals",
      "Software Engineering & System Architecture"
    ],
    achievements: "Focused on core systems engineering, algorithmic problem solving, and autonomous AI agents."
  }
];

export const experienceTimeline = [
  {
    role: "AI Agent & Systems Researcher",
    organization: "Independent Practice & GitHub Community",
    period: "2024 - Present",
    type: "Independent Research",
    points: [
      "Architected autonomous multi-agent workflows using LangChain, LangGraph, and Model Context Protocol (MCP).",
      "Developed local RAG pipelines combining vector embeddings (FAISS/ChromaDB) with LLM inference engines.",
      "Audited C++ systems codebases and SQL schemas for boundary safety and transaction performance."
    ]
  },
  {
    role: "Lead Developer — DRRMS Project",
    organization: "Academic Database Systems Coursework",
    period: "2024",
    type: "Academic Leadership",
    points: [
      "Engineered the complete relational schema and transactional logic for the Disaster Relief Resource Management System.",
      "Optimized complex relational join queries and indexed database tables to ensure low latency during concurrent operations.",
      "Formulated comprehensive technical documentation and system presentation."
    ]
  },
  {
    role: "Open Source Contributor & Competitive Learner",
    organization: "GitHub & Coding Communities",
    period: "2023 - Present",
    type: "Community Involvement",
    points: [
      "Maintained structured open-source repositories documenting DSA algorithms in C++.",
      "Participated in defensive security exercises analyzing packet captures (Wireshark) and network topology (Nmap).",
      "Collaborated with peer developers on software engineering practice repositories."
    ]
  }
];

export const certifications = [
  {
    id: "cert-1",
    title: "AI Agents & Agentic Workflows Architecture",
    issuer: "Self-Directed Research & Applied Projects",
    date: "2026",
    credentialUrl: "https://github.com/md-aktaruzzman-emon",
    status: "Verified Practice",
    skills: ["LangChain", "LangGraph", "RAG", "MCP", "Prompt Engineering"]
  },
  {
    id: "cert-2",
    title: "Database Management Systems & SQL Engineering",
    issuer: "Academic Coursework & Project Audit",
    date: "2024",
    credentialUrl: "https://github.com/md-aktaruzzman-emon/Database-Project",
    status: "Completed",
    skills: ["SQL", "Relational Schema", "ACID Transactions", "Indexing"]
  },
  {
    id: "cert-3",
    title: "C++ Data Structures & Algorithmic Efficiency",
    issuer: "Continuous GitHub Benchmark",
    date: "2024 - Present",
    credentialUrl: "https://github.com/md-aktaruzzman-emon/-DSA-Journey",
    status: "Ongoing",
    skills: ["C++", "STL", "Algorithm Optimization", "Memory Management"]
  }
];

export const achievements = [
  {
    title: "Disaster Relief Management System Architecture",
    description: "Designed a production-grade relational database project tracking emergency disaster relief distribution with ACID transaction guarantees.",
    metric: "100% Normalized Schema",
    icon: Database
  },
  {
    title: "Active Open-Source DSA Repository",
    description: "Maintained a structured C++ DSA repository covering complex tree, graph, and dynamic programming implementations.",
    metric: "400+ Practice Commits",
    icon: GitBranch
  },
  {
    title: "Agentic AI System Research",
    description: "Built custom autonomous agent workflows leveraging LangGraph state machines and Model Context Protocol (MCP) tool bindings.",
    metric: "Autonomous Multi-Agent DAG",
    icon: Bot
  }
];

export const currentLearning = [
  {
    topic: "Agentic AI & Multi-Agent Swarms",
    category: "AI Engineering",
    progress: 85,
    description: "Building stateful graphs with LangGraph, agent memory management, tool calling protocols, and multi-agent coordination."
  },
  {
    topic: "Model Context Protocol (MCP)",
    category: "AI Tool Integration",
    progress: 80,
    description: "Exposing OS resources, local tools, databases, and APIs securely to LLM agents via standardized FastMCP servers."
  },
  {
    topic: "Advanced RAG Architecture",
    category: "LLM Systems",
    progress: 90,
    description: "Hybrid retrieval (BM25 + Dense Vectors), cross-encoder re-ranking, query transformation, and RAG evaluation frameworks."
  },
  {
    topic: "Linux Systems & Network Sockets",
    category: "Systems Engineering",
    progress: 88,
    description: "POSIX multi-threading, Unix domain sockets, asynchronous I/O, and low-level packet capture auditing."
  }
];

export const workflowSteps = [
  {
    title: "Autonomous Agent & Tool Design",
    description: "Defining agent state graphs, tool schema bindings, deterministic fallback routes, and human-in-the-loop checkpoints.",
    icon: Bot
  },
  {
    title: "Defense in Depth & Memory Bounds",
    description: "Sanitizing LLM prompts to prevent prompt injection and enforcing strict pointer boundary checks in low-level code.",
    icon: Lock
  },
  {
    title: "Structured Clean Architecture",
    description: "Decoupling API controllers, vector storage adapters, business logic, and modular database repositories.",
    icon: Server
  },
  {
    title: "Continuous CI Verification & Benchmarking",
    description: "Automating unit tests, evaluating retrieval accuracy, measuring response latency, and verifying code quality on git push.",
    icon: Terminal
  }
];

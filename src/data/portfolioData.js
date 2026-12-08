import { Terminal, Shield, Database, Layers } from 'lucide-react';

export const personalInfo = {
  name: "Md. Aktaruzzman Emon",
  shortName: "Emon",
  title: "Software & AI Systems Engineer",
  subTitle: "B.Sc. in Computer Science & Engineering, University of Asia Pacific (UAP)",
  yearSemester: "3rd Year, 1st Semester",
  university: "University of Asia Pacific (UAP)",
  department: "Computer Science & Engineering",
  description:
    "Computer Science undergraduate at UAP focused on systems programming, relational database engineering, defensive security fundamentals, and practical AI agent workflows (RAG, MCP, and tool calling).",
  email: "mdaktaruzzman1156@gmail.com",
  github: "https://github.com/md-aktaruzzman-emon",
  githubUsername: "md-aktaruzzman-emon",
  linkedin: "https://www.linkedin.com/in/mdaktaruzzmanemon/",
  status: "Open to Software Engineering & AI Engineering Internships",
  location: "Dhaka, Bangladesh",
  summary:
    "Computer Science undergraduate at the University of Asia Pacific (3rd Year, 1st Semester) building practical software across relational databases, C/C++ systems programming, and Python-based AI agent workflows."
};

// 4 Structured Capability Domains (No arbitrary percentage bars)
export const capabilityDomains = [
  {
    title: "AI & Agentic Workflows",
    icon: Layers,
    summary: "Designing grounded LLM pipelines with structured tool execution and retrieval.",
    items: [
      { name: "RAG Architectures", tier: "Applied", detail: "Document chunking, vector embeddings (ChromaDB), and retrieval-grounded answering." },
      { name: "Model Context Protocol (MCP)", tier: "Exploring", detail: "Standardized server-client schemas for exposing local tools and databases to models." },
      { name: "Tool & Function Calling", tier: "Applied", detail: "Strict JSON schemas, argument validation, and bounded execution loops." },
      { name: "LangChain & LangGraph", tier: "Applied", detail: "Stateful orchestration graphs, memory state, and deterministic fallback paths." },
      { name: "PyTorch & Transformers", tier: "Foundation", detail: "Tensor operations, pretrained model inference, and embedding pipelines." }
    ]
  },
  {
    title: "Systems & Defensive Security",
    icon: Shield,
    summary: "Exploring POSIX internals, socket communication, and secure boundary checks.",
    items: [
      { name: "C & POSIX Linux API", tier: "Core", detail: "Memory allocation, pointers, process lifecycle, IPC, and pthread synchronization." },
      { name: "C++ & STL", tier: "Core", detail: "Algorithmic problem solving, custom containers, templates, and CMake builds." },
      { name: "TCP/IP Networking", tier: "Applied", detail: "Socket programming, packet headers, and client-server communication." },
      { name: "Traffic & Code Auditing", tier: "Applied", detail: "Packet inspection with Wireshark, service mapping with Nmap, and bounds checks." }
    ]
  },
  {
    title: "Full-Stack & Databases",
    icon: Database,
    summary: "Modeling normalized relational schemas and reliable application APIs.",
    items: [
      { name: "MySQL & PostgreSQL", tier: "Core", detail: "3NF normalization, foreign-key integrity, transactions, views, and index tuning." },
      { name: "Node.js & Express", tier: "Applied", detail: "REST endpoints, request validation, and transactional DB controllers." },
      { name: "React & Tailwind CSS", tier: "Applied", detail: "Component architecture, accessible keyboard UIs, and responsive design systems." },
      { name: "FastAPI & MongoDB", tier: "Exploring", detail: "Async Python APIs with Pydantic validation and document modeling." }
    ]
  },
  {
    title: "Languages & Tooling",
    icon: Terminal,
    summary: "Everyday programming languages, build automation, and version hygiene.",
    items: [
      { name: "Python", tier: "Core", detail: "AI tooling, automation scripts, FastAPI backends, and network utilities." },
      { name: "Java & JavaScript", tier: "Applied", detail: "Object-oriented design in Java; ES6+ and async UI development in JS." },
      { name: "SQL", tier: "Core", detail: "Complex joins, triggers, stored views, and ACID transaction safety." },
      { name: "Git, Docker & CI", tier: "Applied", detail: "Clean branching history, containerization, and GitHub Actions checks." }
    ]
  }
];

// Projects grounded in real repository state and honest prototype status
export const projects = [
  {
    id: 1,
    featured: true,
    title: "Disaster Relief Resource Management System (DRRMS)",
    repoName: "Database-Project",
    category: "Full-Stack & DB",
    tags: ["MySQL", "SQL", "Node.js", "Express", "JavaScript"],
    shortDescription:
      "A relational database application built to manage, track, and allocate emergency supplies and distribution hubs during disaster relief operations.",
    status: "Completed",
    github: "https://github.com/md-aktaruzzman-emon/Database-Project",
    repoVerified: true,
    demo: null,
    problemSolved:
      "During disaster response, teams working across separate supply depots risk stock deficits, duplicate dispatches, and inconsistent inventory counts.",
    architecture:
      "3NF-normalized MySQL relational schema enforcing foreign-key constraints and ACID transactions, paired with a Node.js/Express REST layer.",
    features: [
      "Normalized schema linking relief hubs, supply categories, dispatch logs, and beneficiary requests",
      "Transactional stock checks preventing dispatches when available inventory is insufficient",
      "Role separation between central inventory coordinators and field dispatch operators",
      "Indexed SQL views and reporting queries for rapid supply-gap lookups"
    ],
    challenges:
      "Preventing race conditions and negative inventory counts when concurrent dispatch requests target the same depot.",
    learnings:
      "Applied SQL transaction isolation levels, composite indexing, and clean API validation.",
    futureImprovements:
      "Adding geospatial routing between regional distribution depots and affected zones."
  },
  {
    id: 2,
    featured: false,
    title: "Data Structures & Algorithms Journey",
    repoName: "-DSA-Journey",
    category: "Systems & Cyber",
    tags: ["C++", "STL", "Algorithms", "Data Structures"],
    shortDescription:
      "An ongoing C++ repository documenting clean implementations of graphs, trees, dynamic programming, and greedy problem solutions.",
    status: "Ongoing",
    github: "https://github.com/md-aktaruzzman-emon/-DSA-Journey",
    repoVerified: true,
    demo: null,
    problemSolved:
      "Understanding algorithmic trade-offs requires writing structures from scratch and measuring time/space complexity across edge cases.",
    architecture:
      "Topic-organized C++ modules covering graph traversal, shortest paths, segment trees, disjoint set union (DSU), and DP.",
    features: [
      "Implementations of Dijkstra, Kruskal MST, Disjoint Set Union, and tree traversals",
      "Dynamic programming solutions for knapsack, LCS, and state-transition benchmarks",
      "Memory-conscious usage of STL vectors, priority queues, and adjacency lists"
    ],
    challenges:
      "Avoiding recursion stack overflow on deep graph inputs and minimizing unnecessary copies.",
    learnings:
      "Strengthened Big-O reasoning, iterative traversal fallbacks, and clean C++ debugging.",
    futureImprovements:
      "Adding automated benchmark test cases per problem module."
  },
  {
    id: 3,
    featured: false,
    title: "RAG & MCP Agent Workflow Prototype",
    repoName: "Local Prototype",
    category: "AI & Agents",
    tags: ["Python", "RAG", "MCP", "ChromaDB", "Tool Calling"],
    shortDescription:
      "Experimental Python agent workflow combining ChromaDB semantic retrieval and MCP tool schemas to ground model responses in local technical docs.",
    status: "In Progress",
    github: "https://github.com/md-aktaruzzman-emon",
    repoVerified: false,
    demo: null,
    problemSolved:
      "General LLMs hallucinate project-specific answers when they lack direct access to local documentation or deterministic tools.",
    architecture:
      "Python orchestrator connecting vector similarity retrieval with bounded tool-calling steps and strict output schemas.",
    features: [
      "Chunked technical document retrieval via ChromaDB vector indexing",
      "Model Context Protocol (MCP) tool definitions with explicit parameter schemas",
      "Step caps and validation guards to prevent runaway tool loops"
    ],
    challenges:
      "Tuning chunk overlap so code snippets and headings remain intact during retrieval.",
    learnings:
      "Practical trade-offs between embedding retrieval quality, latency, and prompt context budgets.",
    futureImprovements:
      "Publishing clean public repository with reproducible FastAPI demo endpoints."
  },
  {
    id: 4,
    featured: false,
    title: "Systems & Defensive Security Lab",
    repoName: "Local Lab",
    category: "Systems & Cyber",
    tags: ["C", "Linux POSIX", "Sockets", "Wireshark", "Nmap"],
    shortDescription:
      "Hands-on Linux C utilities and packet-analysis exercises exploring POSIX threads, TCP/UDP sockets, bounds checking, and traffic inspection.",
    status: "In Progress",
    github: "https://github.com/md-aktaruzzman-emon",
    repoVerified: false,
    demo: null,
    problemSolved:
      "High-level abstractions obscure how processes communicate, synchronize memory, and expose buffer or socket vulnerabilities.",
    architecture:
      "User-space C programs built around POSIX fork, pthread mutexes, and Berkeley sockets paired with Wireshark/Nmap inspection.",
    features: [
      "Multi-client TCP/UDP socket echo and messaging exercises",
      "Thread synchronization patterns using pthread mutexes and cleanup handlers",
      "Defensive input-length checks and packet capture traffic audits"
    ],
    challenges:
      "Eliminating descriptor leaks and lock ordering deadlocks under concurrent clients.",
    learnings:
      "Deeper intuition for TCP handshakes, memory bounds, and Linux process isolation.",
    futureImprovements:
      "Packaging lab exercises with reproducible Makefiles and sanitizer flags (-fsanitize=address)."
  }
];

export const educationData = [
  {
    institution: "University of Asia Pacific (UAP)",
    degree: "B.Sc. in Computer Science & Engineering",
    period: "3rd Year, 1st Semester (Expected 2026/2027)",
    location: "Dhaka, Bangladesh",
    description:
      "Undergraduate coursework covering algorithms, relational database systems, operating systems, computer networks, and software engineering.",
    coursework: [
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Object-Oriented Programming (Java/C++)",
      "Operating Systems & Linux",
      "Computer Networks",
      "Software Engineering"
    ]
  },
  {
    institution: "Higher Secondary Certificate (HSC)",
    degree: "Science Stream",
    period: "Completed",
    location: "Bangladesh",
    description:
      "Secondary foundation in Higher Mathematics, Physics, Chemistry, and Information & Communication Technology.",
    coursework: ["Higher Mathematics", "Physics", "Chemistry", "ICT"]
  }
];

export const experienceData = [
  {
    role: "Undergraduate Systems & Database Developer",
    entity: "University of Asia Pacific (UAP) Coursework & Labs",
    period: "2023 - Present",
    points: [
      "Designed and implemented the Disaster Relief Resource Management System (DRRMS) relational database project in MySQL and Node.js.",
      "Built C and C++ laboratory implementations for data structures, memory management, and socket communication.",
      "Practiced SQL normalization, transaction safety, and query indexing under academic constraints."
    ]
  },
  {
    role: "Independent AI Agent & Open Source Builder",
    entity: "GitHub (@md-aktaruzzman-emon)",
    period: "2024 - Present",
    points: [
      "Maintain public repositories including Database-Project and -DSA-Journey with clean commit history and documentation.",
      "Prototype RAG pipelines, MCP tool servers, and bounded function-calling workflows in Python.",
      "Study defensive security habits using Wireshark packet inspection, Nmap discovery, and C bounds auditing."
    ]
  }
];

export const engineeringFocus = [
  {
    area: "Agentic AI & RAG Systems",
    status: "Active Focus",
    detail: "Building tool-calling loops with MCP schemas, hybrid vector retrieval, and clear guardrails against hallucinations."
  },
  {
    area: "Systems Programming & POSIX",
    status: "Core Study",
    detail: "Writing memory-safe C/C++ utilities, exploring thread synchronization, and inspecting TCP/IP packet behavior."
  },
  {
    area: "Relational Database Internals",
    status: "Applied",
    detail: "Designing 3NF schemas, composite indexes, and deadlock-aware transactional SQL queries."
  },
  {
    area: "Full-Stack Web Engineering",
    status: "Applied",
    detail: "Shipping accessible React + Tailwind interfaces paired with clean REST APIs."
  }
];

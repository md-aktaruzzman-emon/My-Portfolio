// Real Portfolio Data for Md. Aktaruzzman Emon
import { 
  Terminal, Shield, Database, Cpu, Code2, 
  GitBranch, TerminalSquare, Settings, 
  Layers, Lock, Server, FileCode, Network, MonitorPlay
} from 'lucide-react';

export const personalInfo = {
  name: "Md. Aktaruzzman Emon",
  title: "Systems & Software Engineer",
  subTitle: "Computer Science Undergraduate",
  description: "Specializing in Systems Programming, Defensive Cybersecurity, and Software Engineering. I write performant C/C++ code, build database-driven applications, and explore low-level computing from the hardware up to the application layer.",
  email: "mdaktaruzzman1156@gmail.com",
  github: "https://github.com/md-aktaruzzman-emon",
  githubUsername: "@md-aktaruzzman-emon",
  linkedin: "https://www.linkedin.com/in/mdaktaruzzmanemon/",
  avatarUrl: "https://avatars.githubusercontent.com/u/208047257?v=4",
  resumeUrl: "#",
  status: "Actively seeking Software Engineering & Systems Programming Internships",
  location: "Bangladesh"
};

export const skillsCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      { name: "C", level: "Advanced", progress: 90, desc: "Low-level memory management, pointer arithmetic, and system calls." },
      { name: "C++", level: "Intermediate-Advanced", progress: 85, desc: "OOP, Standard Template Library (STL), templates, and CMake builds." },
      { name: "Java", level: "Intermediate", progress: 75, desc: "Object-oriented architecture, design patterns, multithreading, and JDBC." },
      { name: "Python", level: "Advanced", progress: 85, desc: "Scripting, socket programming, security tool automation, and scrapers." },
      { name: "SQL", level: "Intermediate", progress: 75, desc: "Relational database queries, index optimization, constraints, and joins." }
    ]
  },
  {
    title: "Systems & Operating Systems",
    icon: Cpu,
    skills: [
      { name: "Linux Systems", level: "Advanced", progress: 85, desc: "Shell scripting (Bash), POSIX API, systemd, process scheduling, IPC." },
      { name: "Networking", level: "Intermediate", progress: 80, desc: "TCP/IP stack, socket programming, routing, packet header structures." },
      { name: "Database Systems", level: "Intermediate", progress: 80, desc: "Relational database design, transactions, schema normalization, and ACID." }
    ]
  },
  {
    title: "Defensive Cybersecurity",
    icon: Shield,
    skills: [
      { name: "Secure Coding", level: "Intermediate", progress: 80, desc: "Mitigating buffer overflows, input validation, preventing injection attacks." },
      { name: "Network Security", level: "Intermediate", progress: 75, desc: "Packet analysis, port scanning, traffic analysis, firewall configuration." },
      { name: "Security Audit", level: "Intermediate", progress: 70, desc: "Vulnerability scanning, basic static analysis, security configurations." }
    ]
  },
  {
    title: "Developer Tools & Infrastructure",
    icon: Settings,
    skills: [
      { name: "Git & GitHub", level: "Advanced", progress: 90, desc: "Rebasing, branching models, pull requests, resolving conflicts, hooks." },
      { name: "VS Code", level: "Advanced", progress: 95, desc: "Development workflow optimization, multi-target debugging, keybindings." },
      { name: "CMake", level: "Intermediate", progress: 70, desc: "Building cross-platform C/C++ packages, compiler flags, link libraries." },
      { name: "GitHub Actions", level: "Intermediate", progress: 75, desc: "CI/CD pipelines, automated testing, static analysis checks, code formatting." },
      { name: "Wireshark & Nmap", level: "Advanced", progress: 85, desc: "Protocol decoding, active mapping, service discovery, security monitoring." }
    ]
  }
];

// Actual Public GitHub Projects from @md-aktaruzzman-emon
export const projects = [
  {
    id: 1,
    title: "Disaster Relief Resource Management System (DRRMS)",
    repoName: "Database-Project",
    description: "A relational database application designed to manage, track, and allocate emergency supplies, victim requests, and inventory distribution centers during disaster relief operations.",
    category: "Software Engineering",
    tags: ["JavaScript", "SQL", "Database Systems", "Node.js"],
    features: [
      "Relational database schema for emergency supply tracking and distribution centers",
      "Transactional integrity rules preventing inventory deficits during emergency dispatch",
      "Role-based access control for field coordinators and central administrators",
      "Optimized SQL queries for fast resource allocation and reporting"
    ],
    github: "https://github.com/md-aktaruzzman-emon/Database-Project",
    demo: null, // Demo Not Available
    status: "Completed"
  },
  {
    id: 2,
    title: "Data Structures & Algorithms Journey",
    repoName: "-DSA-Journey",
    description: "A continuous C++ codebase documenting my learning and problem-solving journey across core Data Structures and Algorithms (DSA), featuring optimized solutions for competitive and theoretical benchmarks.",
    category: "Systems & Cyber",
    tags: ["C++", "Data Structures", "Algorithms", "STL"],
    features: [
      "Modular C++ implementations of Trees, Graphs, Heap structures, and Disjoint Sets",
      "Dynamic Programming and Greedy algorithm problem solutions",
      "Time and space complexity optimizations leveraging C++ STL containers",
      "Organized coding practice for algorithmic problem solving"
    ],
    github: "https://github.com/md-aktaruzzman-emon/-DSA-Journey",
    demo: null, // Demo Not Available
    status: "In Progress"
  },
  {
    id: 3,
    title: "Systems Programming & Defensive Security Practice",
    repoName: "Systems-Security-Practice",
    description: "Low-level system programs and network scripts focused on exploring Linux POSIX APIs, socket communication, memory safety audits, and traffic analysis.",
    category: "Systems & Cyber",
    tags: ["C", "C++", "Linux POSIX", "Networking", "Wireshark"],
    features: [
      "POSIX process control, threads, and inter-process communication (IPC)",
      "Socket programming in C/C++ for TCP/UDP network communication",
      "Memory boundary auditing to prevent buffer overflows and memory leaks",
      "Network packet inspection using Wireshark and active discovery with Nmap"
    ],
    github: "https://github.com/md-aktaruzzman-emon",
    demo: null, // Demo Not Available
    status: "In Progress"
  }
];

export const learningJourney = [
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
    period: "Ongoing",
    title: "Secure Coding & Defensive Cybersecurity",
    focus: "Static application security testing (SAST), threat modeling, network scanning, packet analysis (Wireshark/Nmap), and memory protection."
  },
  {
    period: "Academic",
    title: "Algorithms & Java OOP",
    focus: "Data structure implementation (heaps, trees, graphs), algorithmic optimization, object-oriented design patterns, and encapsulation."
  }
];

export const workflowSteps = [
  {
    title: "Defense in Depth & Threat Modeling",
    description: "Analyzing attack vectors at the design phase. Limiting process privileges, validating inputs strictly, and verifying bounds before memory allocations.",
    icon: Lock
  },
  {
    title: "Low-level Optimization",
    description: "Measuring cache hits, profiling memory footprint, avoiding dynamic memory leaks via rigorous pointer tracking, and optimizing loop structures.",
    icon: Terminal
  },
  {
    title: "Structured Version Control",
    description: "Following semantic versioning, granular commits, detailed PR writeups, and running code linting checks locally using pre-commit git hooks.",
    icon: GitBranch
  },
  {
    title: "Automated Build & CI Verification",
    description: "Utilizing CMake for C/C++ targets, Maven/Gradle for Java, and deploying GitHub Actions pipelines to compile, format, and run unit tests on push.",
    icon: Server
  }
];

export const experienceMock = [
  {
    role: "Open Source Contributor & Practice",
    entity: "Independent Development (@md-aktaruzzman-emon)",
    period: "2024 - Present",
    points: [
      "Built database applications and DSA problem solvers applying Computer Science theory.",
      "Audited C++ and SQL codebases for security boundaries and structural efficiency.",
      "Maintained structured repositories on GitHub following clean commit and documentation standards."
    ]
  },
  {
    role: "Academic Projects & Laboratory Work",
    entity: "Computer Science Undergraduate Curriculum",
    period: "2023 - Present",
    points: [
      "Designed the Disaster Relief Resource Management System (DRRMS) database project.",
      "Engineered relational database models, writing complex SQL queries, views, triggers, and indices.",
      "Studied assembly languages, operating system schedulers, and basic network protocols."
    ]
  },
  {
    role: "Technical Communities",
    entity: "Developer Forums & Security Training",
    period: "2024 - Present",
    points: [
      "Engaged in defensive cybersecurity challenges focusing on packet capture analysis (Wireshark) and active scanning (Nmap).",
      "Contributed to developer discussions regarding C/C++ memory allocation and database normalization.",
      "Maintained a continuous learning log documenting Linux configurations and networking protocols."
    ]
  }
];

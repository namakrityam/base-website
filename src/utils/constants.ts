// File: constants.ts
// Purpose: Centralized data for navigation, services, products, research, etc.
// Keeping content here prevents duplication across pages and components.

import {
  Shield, Brain, Code2, Server, Lock, Cpu, Database, Globe,
  BookOpen, FileText, GraduationCap, Rocket, Users, Activity,
} from "lucide-react";

export const BRAND = {
  name: "NAMA Krityam",
  short: "NK",
  tagline: "Premium Software Development & AI Laboratory.",
};

export const NAV_LINKS = [
  { label: "Service", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Research", to: "/research" },
  { label: "Resources", to: "/resources" },
];

export const FOOTER_LINKS = [
  {
    group: "Platform", items: [
      { label: "Services", to: "/services" },
      { label: "Products", to: "/products" },
      { label: "Onboarding", to: "/onboarding" },
    ]
  },
  {
    group: "Company", items: [
      { label: "About", to: "/about" },
      { label: "Blog", to: "/blog" },
      { label: "Contact", to: "/contact" },
    ]
  },
  {
    group: "Resources", items: [
      { label: "Research", to: "/research" },
      { label: "Resources", to: "/resources" },
      { label: "Legal", to: "/legal" },
    ]
  },
];

export const CAPABILITIES = [
  { icon: Shield, title: "Cybersecurity", desc: "Threat modeling, audits, and zero-trust architecture for modern stacks." },
  { icon: Brain, title: "Applied AI", desc: "Production LLM systems, retrieval pipelines, and evaluation harnesses." },
  { icon: Code2, title: "Web Engineering", desc: "Performant, accessible, type-safe interfaces built to last." },
  { icon: Server, title: "Infrastructure", desc: "Scalable cloud platforms with observability baked in from day one." },
];

export const SERVICES = [
  { icon: Shield, group: "Security", title: "Cybersecurity", desc: "End-to-end security programs covering audits, red-teaming, and SOC enablement.", useCase: "Used by fintechs preparing for SOC 2 and ISO 27001." },
  { icon: Brain, group: "Intelligence", title: "AI Development", desc: "Custom LLM applications, agent systems, and ML evaluation infrastructure.", useCase: "Used to deploy domain-specific copilots for legal and healthcare teams." },
  { icon: Code2, group: "Engineering", title: "Web Engineering", desc: "Design systems, performant SPAs, and edge-rendered storefronts.", useCase: "Used to rebuild commerce platforms with sub-second TTFB." },
  { icon: Server, group: "Platform", title: "Infrastructure", desc: "Kubernetes, IaC, observability and disaster recovery for production scale.", useCase: "Used by SaaS teams cutting cloud spend by 40%." },
];

export const PRODUCT_CATEGORIES = ["Tools", "Startups"];

export const PRODUCTS = [
  { 
    category: "Tools", 
    name: "Nexus CLI", 
    desc: "A powerful command-line interface for managing distributed microservices with zero configuration.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop",
    preview: "https://nexus-cli.dev",
    slug: "nexus-cli"
  },
  { 
    category: "Tools", 
    name: "Veda Design System", 
    desc: "A production-ready UI kit built for speed and accessibility. Used across all NAMA projects.",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=800&auto=format&fit=crop",
    preview: "https://veda-ui.com",
    slug: "veda-design"
  },
  { 
    category: "Startups", 
    name: "Krishi AI", 
    desc: "Revolutionizing agriculture through real-time soil analysis and predictive crop management agents.",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
    preview: "https://krishi-ai.com",
    slug: "krishi-ai"
  },
  { 
    category: "Startups", 
    name: "Sentry Mesh", 
    desc: "Next-generation cybersecurity mesh network for decentralized identity and zero-trust environments.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    preview: "https://sentrymesh.io",
    slug: "sentry-mesh"
  },
];

export const RESEARCH_METHODOLOGY = [
  { 
    title: "Defining the Problem", 
    desc: "Every breakthrough starts with a question. we identify technical bottlenecks or unsolved challenges in security, AI, and architecture." 
  },
  { 
    title: "Hypothesis & Modeling", 
    desc: "We build mathematical or structural models to predict how a solution should behave in a production environment." 
  },
  { 
    title: "Prototyping & Testing", 
    desc: "Code-first validation. We build minimal viable implementations to test our hypothesis against real-world data and edge cases." 
  },
  { 
    title: "Peer Review & Open Source", 
    desc: "We share our findings with the community. Research isn't complete until it's been scrutinized and improved by other engineers." 
  },
];

export const RESEARCH_TOOLS = [
  { name: "Hugging Face", desc: "The platform where the world builds, trains and deploys ML models.", link: "https://huggingface.co" },
  { name: "ArXiv", desc: "Open-access archive for 2 million scholarly articles in physics, computer science, and more.", link: "https://arxiv.org" },
  { name: "GitHub OSS", desc: "The heart of open source. Where research code becomes production reality.", link: "https://github.com/explore" },
  { name: "Papers with Code", desc: "The free and open resource with Machine Learning papers, code, results and evaluation tables.", link: "https://paperswithcode.com" },
];

export const RESEARCH_TOPICS = [
  { title: "Deterministic Agentic Systems", area: "Artificial Intelligence", status: "Active" },
  { title: "Zero-Knowledge Proofs in Web3", area: "Cybersecurity", status: "Ongoing" },
  { title: "Edge-Native Vector Databases", area: "Data Engineering", status: "Completed" },
  { title: "Multi-Modal RAG Pipelines", area: "Artificial Intelligence", status: "Active" },
];

export const RESOURCE_CATEGORIES = ["All", "Videos", "Books", "Courses", "Tools"];

export const RESOURCES_LIST = [
  { 
    category: "Videos", 
    title: "The Missing Semester of Your CS Education", 
    provider: "MIT CSAIL",
    desc: "The essential tools and techniques that every computer scientist should know but are rarely taught in the classroom.",
    link: "https://missing.csail.mit.edu/" 
  },
  { 
    category: "Books", 
    title: "Operating Systems: Three Easy Pieces", 
    provider: "Remzi H. Arpaci-Dusseau",
    desc: "A completely free, comprehensive guide to operating systems. Covers virtualization, concurrency, and persistence.",
    link: "https://pages.cs.wisc.edu/~remzi/OSTEP/" 
  },
  { 
    category: "Courses", 
    title: "OSSU: Computer Science", 
    provider: "Open Source Society University",
    desc: "A complete education in computer science using open source resources. Path to a world-class education for free.",
    link: "https://github.com/ossu/computer-science" 
  },
  { 
    category: "Tools", 
    title: "Coolify", 
    provider: "Self-hosting Platform",
    desc: "An open-source & self-hostable alternative to Heroku / Netlify / Vercel. Deploy anything with ease.",
    link: "https://coolify.io" 
  },
  { 
    category: "Tools", 
    title: "Trigger.dev", 
    provider: "Background Jobs",
    desc: "The open source background jobs framework for Next.js. Long-running jobs with no timeouts.",
    link: "https://trigger.dev" 
  },
  { 
    category: "Tools", 
    title: "Hoppscotch", 
    provider: "API Development",
    desc: "Open source API development ecosystem. Lightweight, fast, and handles all your API needs in the browser.",
    link: "https://hoppscotch.io" 
  },
  { 
    category: "Books", 
    title: "Build Your Own X", 
    provider: "Daniel Stepien",
    desc: "A massive list of tutorials that teach you how to build your own databases, compilers, and more from scratch.",
    link: "https://github.com/codecrafters-io/build-your-own-x" 
  },
  { 
    category: "Tools", 
    title: "NocoDB", 
    provider: "Airtable Alternative",
    desc: "The open source Airtable alternative. Turns any SQL database into a smart spreadsheet.",
    link: "https://nocodb.com" 
  },
  { 
    category: "Courses", 
    title: "Full Stack Open 2024", 
    provider: "University of Helsinki",
    desc: "Deep dive into modern web development. React, Node.js, GraphQL, and TypeScript. 100% Free.",
    link: "https://fullstackopen.com" 
  },
];


export const ONBOARDING_STEPS = [
  { icon: Users, title: "Account Setup", desc: "Create your workspace, invite teammates, and configure SSO." },
  { icon: Globe, title: "Choose Your Area", desc: "Pick the domains relevant to you — security, AI, web, or infra." },
  { icon: Cpu, title: "Configure Tools", desc: "Connect repos, clouds, and identity providers in a guided flow." },
  { icon: Rocket, title: "Begin Usage", desc: "Run your first scan, deploy your first agent, ship your first build." },
];

export const METRICS = [
  { value: "2,000+", label: "Engineers shipping with NK" },
  { value: "150+", label: "Production deployments" },
  { value: "99.99%", label: "Platform uptime" },
];

export const BLOG_CATEGORIES = ["All", "Game Development", "Programming", "Cybersecurity", "Data Analytics", "News"];

export const POSTS = [
  {
    slug: "my-child-only-plays-games-what-should-i-do",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2000&auto=format&fit=crop",
    time: "6-7 min Reading time",
    title: "My child only plays games, what should I do?",
    category: "Game Development",
    date: "Oct 27, 2025",
    content: "If your child spends a lot of time playing games, it's not necessarily a bad thing. Games can foster creativity, problem-solving skills, and even an early interest in technology. The key is to channel that passion into something productive, like game development. By learning how to create their own games, they transition from being a consumer to a creator. Start by introducing them to beginner-friendly platforms like Scratch or Roblox Studio, where they can learn the basics of logic and programming in a visual, engaging way. Encourage them to see games as interactive puzzles that they can design and control."
  },
  {
    slug: "popular-frameworks-used-in-back-end",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=2000&auto=format&fit=crop",
    time: "3-4 min Reading time",
    title: "Popular frameworks used in back-end",
    category: "Programming",
    date: "Oct 25, 2025",
    content: "Back-end development is the backbone of any web application, handling data, logic, and server configuration. Today, developers rely on powerful frameworks to speed up the process and ensure scalability. Node.js with Express remains a top choice for its speed and JavaScript ecosystem. For Python enthusiasts, Django offers a 'batteries-included' approach, while FastAPI is gaining massive popularity for its performance. Java's Spring Boot is still the enterprise standard for robust, large-scale systems, and Go is increasingly favored for microservices due to its incredible efficiency. Choosing the right framework depends heavily on your project requirements and team expertise."
  },
  {
    slug: "where-should-we-start-programming",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=2000&auto=format&fit=crop",
    time: "2-3 min Reading time",
    title: "Where Should We Start Programming?",
    category: "Programming",
    date: "Oct 25, 2025",
    content: "Starting your programming journey can feel overwhelming with so many languages and paths available. The best approach is to start with a versatile, beginner-friendly language like Python. Its readable syntax allows you to focus on programming concepts rather than getting bogged down by complex rules. Once you understand the basics—variables, loops, and functions—you can decide your specialization. If you want to build websites, learn JavaScript. If you're interested in data, stick with Python. The most important step is simply to start writing code, build small projects, and stay consistent."
  },
  {
    slug: "what-is-programming-with-ai",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2000&auto=format&fit=crop",
    time: "2-3 min Reading time",
    title: "What is programming with AI?",
    category: "Programming",
    date: "Oct 25, 2025",
    content: "Programming with AI involves using artificial intelligence tools to assist, accelerate, or completely automate parts of the software development process. Tools like GitHub Copilot and ChatGPT have revolutionized how developers write code, offering intelligent autocomplete, debugging assistance, and boilerplate generation. However, it's not just about letting the AI do the work; it's about learning how to prompt effectively and understanding the generated code to ensure security and performance. AI is becoming a collaborative partner for developers, allowing them to focus on higher-level architecture and problem-solving rather than repetitive tasks."
  },
  {
    slug: "how-are-decisions-made-in-data-analytics",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2000&auto=format&fit=crop",
    time: "4-5 min Reading time",
    title: "How are decisions made in Data Analytics?",
    category: "Data Analytics",
    date: "Oct 27, 2025",
    content: "In data analytics, decisions are driven by insights extracted from raw data rather than intuition. The process begins with identifying the business problem, followed by collecting relevant data from various sources. Analysts then clean and process this data to ensure accuracy. Using statistical tools and visualization platforms like Tableau or PowerBI, they uncover trends, correlations, and anomalies. These findings are translated into actionable recommendations. A successful data-driven decision relies not just on the quality of the data, but on asking the right questions and understanding the business context behind the numbers."
  },
  {
    slug: "what-do-you-need-to-learn-to-become-a-data-analyst",
    image: "https://images.unsplash.com/photo-1543286386-2e659306cd6c?q=80&w=2000&auto=format&fit=crop",
    time: "3-4 min Reading time",
    title: "What do you need to learn to become a Data Analyst?",
    category: "Data Analytics",
    date: "Oct 27, 2025",
    content: "To become a successful data analyst, you need a blend of technical skills and business acumen. Start with mastering SQL, as it is the fundamental tool for querying and managing databases. Next, learn a programming language like Python or R for more complex data manipulation and statistical analysis. Proficiency in Excel is still highly valued for quick analysis. Additionally, you must know how to communicate your findings effectively using visualization tools like Tableau or Power BI. Finally, develop your critical thinking skills to interpret the data and provide meaningful business insights."
  },
  {
    slug: "the-future-of-game-development",
    image: "https://images.unsplash.com/photo-1534423861386-85a16f5d13fd?q=80&w=2000&auto=format&fit=crop",
    time: "1-2 min Reading time",
    title: "The Future of Game Development",
    category: "Game Development",
    date: "Oct 27, 2025",
    content: "The future of game development is incredibly exciting, driven by rapid advancements in technology. We are seeing a massive shift towards real-time ray tracing, incredibly lifelike physics engines, and the integration of AI to create dynamic, responsive NPCs. Cloud gaming is breaking down hardware barriers, making high-fidelity games accessible on any device. Furthermore, tools like Unreal Engine 5 and Unity are democratizing game creation, allowing smaller indie teams to produce AAA-quality visuals. As VR and AR technologies mature, we can expect even more immersive and interactive gaming experiences."
  },
  {
    slug: "remote-programming-job-opportunities",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000&auto=format&fit=crop",
    time: "4-5 min Reading time",
    title: "Remote programming job opportunities",
    category: "News",
    date: "Oct 27, 2025",
    content: "The landscape of programming jobs has permanently shifted, with remote work becoming the norm rather than the exception. Companies worldwide have realized that software development can be done effectively from anywhere, opening up global talent pools. This means developers can now work for top tech firms without needing to relocate. However, remote work requires strong communication skills, self-discipline, and the ability to work asynchronously. To stand out, build a strong online portfolio, contribute to open-source projects, and ensure your GitHub profile is active and showcases your best work."
  },
  {
    slug: "teams-in-cybersecurity-red-blue-or-purple",
    image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?q=80&w=2000&auto=format&fit=crop",
    time: "3-4 min Reading time",
    title: "Teams in cybersecurity: red, blue or purple?",
    category: "Cybersecurity",
    date: "Oct 27, 2025",
    content: "In the cybersecurity realm, teams are often categorized by colors to define their roles. The Red Team plays the role of the attacker, actively trying to breach the organization's defenses to find vulnerabilities before malicious hackers do. The Blue Team is the defensive squad, monitoring systems, detecting intrusions, and responding to incidents in real-time. The Purple Team is not a separate entity, but rather a collaborative concept where Red and Blue teams work closely together. By sharing insights and techniques continuously, they maximize the organization's overall security posture."
  },
  {
    slug: "how-ai-agents-are-changing-software-development",
    image: "https://images.unsplash.com/photo-1677442135703-1787eea5ce01?q=80&w=2000&auto=format&fit=crop",
    time: "5-6 min Reading time",
    title: "How AI Agents Are Changing Software Development",
    category: "Programming",
    date: "Apr 20, 2026",
    content: "AI agents are no longer a research concept—they are actively writing code, reviewing pull requests, and deploying services. Tools like GitHub Copilot Workspace and Devin are pioneering what it means for an AI to autonomously complete multi-step programming tasks. Rather than just autocompleting a line, these agents understand intent, break down tasks, write tests, and iterate until the code is correct. This is fundamentally changing how developers spend their time—shifting from writing boilerplate to defining goals and reviewing AI output. The developers who learn to work alongside agents effectively will have an enormous productivity advantage."
  },
  {
    slug: "webassembly-the-future-of-the-web",
    image: "https://images.unsplash.com/photo-1593720219276-0b1eacd0aef4?q=80&w=2000&auto=format&fit=crop",
    time: "4-5 min Reading time",
    title: "WebAssembly: The Future of the Web?",
    category: "Programming",
    date: "Apr 18, 2026",
    content: "WebAssembly (Wasm) is quietly revolutionizing what is possible in the browser. By allowing languages like C++, Rust, and Go to run at near-native speed in a web environment, Wasm opens the door to use cases that were previously impossible: video editing, 3D game engines, scientific simulations, and even running full Linux environments inside a browser tab. Major companies like Figma, Adobe, and Google are already leveraging Wasm for their most performance-critical features. As the WASI standard matures, Wasm is also expanding beyond the browser to become a universal, portable runtime for server-side and edge computing."
  },
  {
    slug: "why-typescript-is-now-the-industry-standard",
    image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?q=80&w=2000&auto=format&fit=crop",
    time: "3-4 min Reading time",
    title: "Why TypeScript is Now the Industry Standard",
    category: "Programming",
    date: "Apr 15, 2026",
    content: "TypeScript has completed its journey from an optional Microsoft experiment to the de facto standard for serious JavaScript development. According to the latest Stack Overflow Developer Survey, TypeScript is now one of the most loved and most used languages globally. Its static type system catches entire categories of bugs at compile time that would otherwise only surface in production. For teams, the benefits are even greater: TypeScript makes large codebases dramatically easier to navigate, refactor, and onboard new developers into. Frameworks like Next.js, Angular, and NestJS have adopted it as their primary language, cementing its place in the modern stack."
  },
  {
    slug: "the-rise-of-open-source-ai-models",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=2000&auto=format&fit=crop",
    time: "5-6 min Reading time",
    title: "The Rise of Open Source AI Models",
    category: "News",
    date: "Apr 10, 2026",
    content: "2026 has been the breakout year for open source AI. Models like Meta's Llama 3, Mistral, and Google's Gemma have proven that open models can match or exceed the quality of closed proprietary systems on many benchmarks. This shift has massive implications: companies can now run powerful AI models entirely on their own infrastructure, with no data leaving their network, no usage fees, and full control over fine-tuning. The open source community has responded with an explosion of tooling—frameworks for fine-tuning, quantization, serving, and evaluation. For developers, this means AI is more accessible and customizable than ever before."
  },
  {
    slug: "cloud-native-development-best-practices-in-2026",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2000&auto=format&fit=crop",
    time: "6-7 min Reading time",
    title: "Cloud Native Development Best Practices in 2026",
    category: "Programming",
    date: "Apr 5, 2026",
    content: "Cloud-native development has matured significantly, and the best practices of 2026 look quite different from those of just a few years ago. Kubernetes remains the orchestration standard, but the complexity of managing it directly has led to the rise of developer platforms like Backstage, Railway, and Render that abstract it away for application teams. GitOps workflows using tools like ArgoCD and Flux are now considered standard. FinOps practices—actively monitoring and optimizing cloud spend—have become a core engineering responsibility. And the shift to platform engineering means that developers increasingly consume internal developer platforms rather than dealing with raw infrastructure, dramatically improving velocity and reliability."
  },
];

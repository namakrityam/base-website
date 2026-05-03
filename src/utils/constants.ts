// File: constants.ts
// Purpose: Centralized data for navigation, services, products, research, etc.
// Keeping content here prevents duplication across pages and components.

import {
  Shield, Brain, Code2, Server, Lock, Cpu, Database, Globe,
  BookOpen, FileText, GraduationCap, Rocket, Users, Activity,
} from "lucide-react";

export const BRAND = {
  name: "Nama Krityam",
  short: "NK",
  tagline: "Engineering the next internet.",
};

export const NAV_LINKS = [
  { label: "Services", to: "/services" },
  { label: "Products", to: "/products" },
  { label: "Research", to: "/research" },
  { label: "Resources", to: "/resources" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export const FOOTER_LINKS = [
  { group: "Platform", items: [
    { label: "Services", to: "/services" },
    { label: "Products", to: "/products" },
    { label: "Onboarding", to: "/onboarding" },
  ]},
  { group: "Company", items: [
    { label: "About", to: "/about" },
    { label: "Blog", to: "/blog" },
    { label: "Contact", to: "/contact" },
  ]},
  { group: "Resources", items: [
    { label: "Research", to: "/research" },
    { label: "Resources", to: "/resources" },
    { label: "Legal", to: "/legal" },
  ]},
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

export const PRODUCTS = [
  { icon: Lock, category: "Security", name: "Sentry Mesh", desc: "Continuous posture monitoring across cloud, code, and identity layers." },
  { icon: Shield, category: "Security", name: "Verdict", desc: "Automated audit reports mapped to SOC 2, ISO 27001 and HIPAA controls." },
  { icon: Code2, category: "Developer", name: "Forge CLI", desc: "Opinionated scaffolding for typed, tested, production-ready services." },
  { icon: Database, category: "Developer", name: "Veda DB", desc: "Embedded vector + relational store for retrieval-heavy applications." },
  { icon: Brain, category: "AI", name: "Atlas Agents", desc: "Composable agent runtime with tool gating and step-level evaluation." },
  { icon: Cpu, category: "AI", name: "Pulse Eval", desc: "Continuous evaluation pipelines for LLM applications in production." },
];

export const RESEARCH = [
  { title: "Deterministic Agents at Scale", summary: "How constraint-based planning reduces hallucination in long-horizon agent tasks." },
  { title: "Edge-Native Zero Trust", summary: "Patterns for enforcing identity at the edge without sacrificing latency." },
  { title: "Retrieval Beyond Embeddings", summary: "Hybrid retrieval with lexical, structural, and learned signals for grounded answers." },
  { title: "Observability for LLM Systems", summary: "A practical taxonomy of traces, evals, and feedback loops in production AI." },
  { title: "Post-Quantum Readiness", summary: "Migration paths for TLS, signing, and KMS toward NIST PQC standards." },
  { title: "The Cost of Idle Compute", summary: "Right-sizing GPU fleets without compromising training throughput." },
];

export const RESOURCES = [
  { icon: BookOpen, category: "Guide", title: "Hardening a Production Kubernetes Cluster" },
  { icon: GraduationCap, category: "Tutorial", title: "Building an Evaluated RAG Pipeline" },
  { icon: FileText, category: "Documentation", title: "Forge CLI Reference" },
  { icon: BookOpen, category: "Guide", title: "Threat Modeling for Modern Web Apps" },
  { icon: GraduationCap, category: "Tutorial", title: "Designing Tool-Use Agents" },
  { icon: FileText, category: "Documentation", title: "Sentry Mesh API" },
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

export const POSTS = [
  { title: "Why we rebuilt our agent runtime", date: "Apr 2026", excerpt: "Lessons from running 200M agent steps in production." },
  { title: "A pragmatic guide to PQC", date: "Mar 2026", excerpt: "What to do today, what to wait on, and what to ignore." },
  { title: "Inside Sentry Mesh", date: "Feb 2026", excerpt: "How we model identity, code, and cloud as a single graph." },
];

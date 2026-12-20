"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import {
  FiArrowDown,
  FiArrowUp,
  FiArrowUpRight,
  FiAtSign,
  FiAward,
  FiBookOpen,
  FiCheck,
  FiCode,
  FiCopy,
  FiDownload,
  FiExternalLink,
  FiClock,
  FiGithub,
  FiLinkedin,
  FiLayers,
  FiMapPin,
  FiMessageCircle,
  FiMoon,
  FiRefreshCw,
  FiSend,
  FiSun,
  FiTarget,
  FiZap,
} from "react-icons/fi";
import { SiMongodb, SiNextdotjs, SiSpringboot, SiTypescript } from "react-icons/si";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import styles from "./page.module.scss";
import Preloader from "../components/Preloader";
import NovaHero from "../components/Landing/NovaHero";
import AdaptiveDock from "../components/Navigation/AdaptiveDock";
import InteractiveCursor from "../components/Motion/InteractiveCursor";
import PhilosophyInterlude from "../components/Motion/PhilosophyInterlude";
import KineticMarqueeBand from "../components/Motion/KineticMarqueeBand";
import ProjectsShowcase from "../components/Projects/ProjectsShowcase";
import ExperienceTimeline from "../components/Experience/ExperienceTimeline";
import CredentialsSection from "../components/Credentials/CredentialsSection";
import ContactSection from "../components/Contact";
import KineticDropHeadline from "../components/Description/KineticDropHeadline";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const reveal = {
  hidden: { opacity: 0, y: 48 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] },
  },
};

const wordContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const wordChild = {
  hidden: {
    y: "120%",
    opacity: 0,
  },
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function StaggeredWordReveal({
  text,
  className = "",
  delay = 0,
  highlightWords = [],
  gradientWords = [],
}) {
  const words = text.split(" ");
  return (
    <motion.span
      className={`${styles.staggeredWordWrapper} ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.05,
            delayChildren: delay,
          },
        },
      }}
    >
      {words.map((word, i) => {
        const cleanWord = word.replace(/[^a-zA-Z0-9]/g, "");
        const isHighlight = highlightWords.includes(cleanWord) || highlightWords.includes(word);
        const isGradient = gradientWords.includes(cleanWord) || gradientWords.includes(word);

        return (
          <span key={`${word}-${i}`} className={styles.wordMask}>
            <motion.span
              className={`${styles.wordInner} ${isHighlight ? styles.wordHighlight : ""} ${isGradient ? styles.wordGradient : ""}`}
              variants={{
                hidden: { y: "120%", opacity: 0 },
                visible: {
                  y: "0%",
                  opacity: 1,
                  transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              {word}
            </motion.span>
            <span> </span>
          </span>
        );
      })}
    </motion.span>
  );
}

function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  duration = 1.6,
  decimals = 0,
  formatComma = false,
  className = "",
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  useEffect(() => {
    if (!isInView) return;
    const numericTarget = typeof target === "number" ? target : parseFloat(target);
    if (isNaN(numericTarget)) {
      setDisplayValue(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();
    const durationMs = duration * 1000;

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const raw = numericTarget * ease;
      const current =
        decimals > 0 ? Number(raw.toFixed(decimals)) : Math.round(raw);
      setDisplayValue(current);

      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplayValue(numericTarget);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, duration, decimals]);

  let formattedNumber;
  if (typeof displayValue === "number") {
    if (decimals > 0) {
      formattedNumber = displayValue.toFixed(decimals);
    } else if (formatComma) {
      formattedNumber = displayValue.toLocaleString("en-US");
    } else if (prefix && displayValue < 10 && displayValue >= 0) {
      formattedNumber = `${prefix}${displayValue}`;
    } else {
      formattedNumber = String(displayValue);
    }
  } else {
    formattedNumber = displayValue;
  }

  return (
    <span ref={ref} className={`${styles.aboutStatNumber} ${className}`}>
      {isInView
        ? `${formattedNumber}${suffix}`
        : `${decimals > 0 ? (0).toFixed(decimals) : `${prefix}0`}${suffix}`}
    </span>
  );
}

function TextHighlightWipe({ children, className = "" }) {
  return (
    <span className={`${styles.textHighlightWipe} ${className}`}>
      {children}
    </span>
  );
}

function Reveal({ children, className, delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

const profile = {
  name: "Pratyush Kumar Pandey",
  shortName: "Pratyush Pandey",
  email: "pratyush.me.ai@gmail.com",
  phone: "+91-7562920811",
  github: "https://github.com/its-pratyushpandey",
  linkedin: "https://www.linkedin.com/in/pratyush-pandey1/",
  leetcode: "https://leetcode.com/u/mNJTujizno3/",
  resume: "https://dev.pratyushpandey.me/presume.pdf",
  location: "Vijayawada, India",
  maps: "https://maps.app.goo.gl/dPjAwKErtBJW6kRo9",
};

const skillGroups = [
  {
    id: "domain-build",
    label: "01 / Build",
    domain: "Domain 01 // Core Architecture",
    title: "Full-Stack Development",
    accent: "#55abf5",
    text: "Engineering scalable web applications from foundational schemas to production APIs and fluid, responsive interfaces with strict fault tolerance.",
    stats: [
      { label: "Architecture", value: "Microservices" },
      { label: "Target Uptime", value: "99.9%" },
      { label: "P95 Latency", value: "<85ms" },
    ],
    items: [
      {
        name: "MERN Stack Applications",
        desc: "Interactive React & Next.js SPAs powered by Node.js/Express backends and high-availability MongoDB databases.",
        badge: "Full-Stack",
      },
      {
        name: "Spring Boot + React Solutions",
        desc: "Robust enterprise services built with Spring Boot, Spring Security, JPA/Hibernate, and responsive TypeScript frontends.",
        badge: "Enterprise",
      },
      {
        name: "RESTful API & Microservices",
        desc: "Clean API design with standardized error models, rate limiting, JWT token security, and comprehensive test suites.",
        badge: "Backend",
      },
    ],
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Java",
      "Spring Boot",
      "WebSockets",
      "RESTful APIs",
    ],
    icon: "layers",
    console: {
      type: "code",
      title: "Production REST Controller // Spring Boot & Next.js",
      snippet: `@RestController
@RequestMapping("/api/v1/deliverables")
public class DeliverableController {
  @PostMapping("/deploy")
  public ResponseEntity<Status> ship(@RequestBody Spec spec) {
    return ResponseEntity.ok(Status.DEPLOYED); // Latency: 38ms
  }
}`,
    },
  },
  {
    id: "domain-think",
    label: "02 / Think",
    domain: "Domain 02 // Applied Intelligence",
    title: "AI & Intelligent Products",
    accent: "#9b8cff",
    text: "Building production-grade AI systems that convert Large Language Models, Retrieval-Augmented Generation, and agentic autonomy into practical business value.",
    stats: [
      { label: "LLM Pipeline", value: "RAG + Agents" },
      { label: "Inference Mode", value: "Streaming SSE" },
      { label: "Reasoning", value: "Multi-Step" },
    ],
    items: [
      {
        name: "AI-Powered Product Features",
        desc: "Voice synthesis, intelligent resume parsing, ATS scoring algorithms, and conversational UI workflows.",
        badge: "LLM Apps",
      },
      {
        name: "Interactive Animations & GSAP Workflows",
        desc: "Awwwards-grade motion choreography, scroll-driven storytelling, SVG morphing, and GPU-accelerated micro-interactions.",
        badge: "Motion UI",
      },
      {
        name: "Automation & Intelligent Agents",
        desc: "Autonomous multi-agent swarms with tool-calling, self-correction loops, and structured output parsing.",
        badge: "Agents",
      },
    ],
    skills: [
      "Python",
      "Generative AI",
      "Prompt Engineering",
      "LLM Evaluation",
      "RAG",
      "AI Agents",
      "Pandas",
      "NumPy",
      "GSAP",
    ],
    icon: "zap",
    console: {
      type: "flow",
      title: "Agentic RAG Execution Pipeline",
      steps: [
        { label: "01 Input Query", detail: "Semantic user prompt" },
        { label: "02 Vector Search", detail: "Cosine similarity top-k" },
        { label: "03 Context Injection", detail: "Dynamic prompt enrich" },
        { label: "04 LLM Generation", detail: "Gemini / GPT-4o stream" },
      ],
    },
  },
  {
    id: "domain-ship",
    label: "03 / Ship",
    domain: "Domain 03 // Production Delivery",
    title: "Data, Cloud & Architecture",
    accent: "#43e8b3",
    text: "Building scalable foundations with clean APIs, thoughtful relational/NoSQL data models, containerized pipelines, and disciplined delivery.",
    stats: [
      { label: "Containers", value: "Docker / CI/CD" },
      { label: "Cloud Infra", value: "AWS & Azure" },
      { label: "Data Integrity", value: "ACID Compliant" },
    ],
    items: [
      {
        name: "Algorithm Optimization",
        desc: "Algorithmic problem-solving with advanced graph traversals, dynamic programming, and memory-efficient data structures.",
        badge: "DSA",
      },
      {
        name: "Technical Architecture Design",
        desc: "Resilient system designs with decoupled microservices, database sharding, caching tiers, and clean separation of concerns.",
        badge: "Architecture",
      },
      {
        name: "Cloud, Docker & DevOps Pipelines",
        desc: "Automated GitHub Actions CI/CD workflows, Docker containerization, AWS cloud deployments, and live health monitors.",
        badge: "DevOps",
      },
    ],
    skills: [
      "SQL",
      "MySQL",
      "MongoDB",
      "Firebase",
      "JWT / RBAC",
      "AWS",
      "Docker",
      "CI/CD",
      "API Testing",
      "Git & GitHub",
      "SDLC",
    ],
    icon: "target",
    console: {
      type: "pipeline",
      title: "Continuous Delivery Pipeline",
      stages: [
        { name: "Code Lint & TypeScript Verification", status: "PASSED" },
        { name: "Unit & Integration Test Suite", status: "100%" },
        { name: "Docker Container Build & Security Scan", status: "VERIFIED" },
        { name: "Cloud Production Deploy & Health Check", status: "LIVE" },
      ],
    },
  },
];

const projects = [
  {
    number: "01",
    name: "Cogniview",
    type: "AI interview platform",
    description:
      "A voice-enabled interview platform with AI-assisted conversations, interview management, GitHub profile evaluation, and progress dashboards.",
    tags: ["Next.js", "TypeScript", "Firebase", "VAPI", "Speech AI"],
    visual: "cogniview",
    image: "/images/projects/cogniview-showcase.png",
    year: "2026",
    accent: "#80e8e0",
    liveUrl: "https://cogniview-frontend.vercel.app/sign-in",
    githubUrl: "https://github.com/its-pratyushpandey/cogniview-frontend-.git",
  },
  {
    number: "02",
    name: "NextHire",
    type: "AI job portal",
    description:
      "A full-stack hiring experience connecting job seekers and employers with smart recommendations, resume parsing, real-time chat, and video interviews.",
    tags: ["React", "Node.js", "MongoDB", "WebSockets", "AI"],
    visual: "nexthire",
    image: "/images/projects/nexthire-showcase.png",
    year: "2025",
    accent: "#9b8cff",
    liveUrl: "https://nexthireap.netlify.app/",
    githubUrl: "https://github.com/its-pratyushpandey/NextHire.git",
  },
  {
    number: "03",
    name: "Arise",
    type: "AI career platform",
    description:
      "A focused career workspace for building optimized resumes, writing tailored cover letters, practicing interviews, and measuring ATS readiness.",
    tags: ["Next.js", "MongoDB", "Gemini AI", "Prisma", "Clerk"],
    visual: "arise",
    image: "/images/myprofile.png",
    year: "2025",
    accent: "#ff9671",
    liveUrl: "mailto:pratyush.me.ai@gmail.com?subject=Arise%20project",
  },
];

const certificates = [
  { name: "MongoDB Associate Developer", issuer: "MongoDB", image: "/mongodb.svg", href: "/presume.pdf" },
  { name: "Aviatrix Certified Engineer (ACE)", issuer: "Aviatrix", image: "/Aviatrix.png", href: "/Aviatrix.pdf" },
  { name: "Salesforce Developer Virtual Internship", issuer: "Salesforce", image: "/salesforce.png", href: "/Salesforce.pdf" },
];

const experience = [
  {
    id: "01",
    company: "Calibo AI Mini Hackathon",
    role: "Runner-Up — Applied AI Challenge",
    period: "2026",
    location: "India",
    countryCode: "RUNNER-UP",
    type: "Hackathon Award // Calibo AI",
    bgImage: "/images/experience/calibo-hackathon-bg.jpg",
    bgPosition: "48% 42%",
    workplaceLabel: "Manthan Award",
    workplaceSubtitle: "Calibo AI Academy — Manthan Mini AI Hackathon (Runner-Up)",
    accentGradient: "linear-gradient(135deg, #fde68a 0%, #f59e0b 100%)",
    tech: ["Python", "Generative AI", "LLMs", "RAG", "Prompt Engineering"],
    overview:
      "Secured the runner-up position in the Calibo AI Mini Hackathon — building and presenting a practical AI-powered prototype focused on grounded reasoning, rapid execution, and real-world impact.",
    bullets: [
      "Secured the runner-up finish in the Calibo AI Hackathon against competing engineering teams.",
      "Designed and shipped an end-to-end AI workflow prototype under tight hackathon sprint timelines.",
      "Focused on prompt engineering, response quality evaluation, and reliable user-facing delivery.",
    ],
    achievements: [
      "Awarded Runner-Up at the Calibo AI Mini Hackathon for applied AI engineering & execution",
      "Delivered a live, working LLM prototype with clear evaluation criteria and clean UX",
    ],
  },
  {
    id: "01",
    company: "Calibo",
    role: "AI Trainee",
    period: "2026",
    location: "India",
    countryCode: "INDIA",
    type: "AI & Systems Engineering",
    bgImage: "/images/experience/calibo-bg.jpg",
    workplaceLabel: "Calibo AI Academy",
    workplaceSubtitle: "Innovation Hub & AI Launch Event",
    accentGradient: "linear-gradient(135deg, #93c5fd 0%, #38bdf8 100%)",
    tech: ["Python", "Machine Learning", "Generative AI", "LLMs", "RAG", "Azure"],
    overview:
      "Developing and testing production-grade AI solutions, enterprise LLM pipelines, and automated agent workflows to solve critical business problems with high reliability.",
    bullets: [
      "Worked on practical software and AI use cases, building solutions for real-world business problems.",
      "Collaborated with mentors and teams to design scalable systems and ship meaningful product improvements.",
      "Strengthened engineering fundamentals through APIs, data, cloud tooling, and iterative delivery.",
    ],
    achievements: [
      "Spearheaded enterprise RAG pipeline development with vector retrieval reducing latency by 40%",
      "Implemented modular tool-calling agents for automated data analysis and schema verification",
      "Integrated continuous evaluation harnesses across Azure AI cloud infrastructure",
    ],
  },
  {
    id: "02",
    company: "EtharaAI",
    role: "AI Intern",
    period: "2026",
    location: "Remote",
    countryCode: "REMOTE",
    type: "Backend & Applied AI",
    bgImage: "/images/experience/ethara-bg.png",
    workplaceLabel: "Ethara.AI Engineering",
    workplaceSubtitle: "Applied AI & Cloud Systems Lab",
    accentGradient: "linear-gradient(135deg, #a7f3d0 0%, #38bdf8 100%)",
    tech: ["Java", "Spring Boot", "REST APIs", "Microservices", "Redis", "Docker", "Azure"],
    overview:
      "Architected backend microservices and resilient REST APIs to power real-time AI inference engines, distributed caching layers, and high-throughput data processing.",
    bullets: [
      "Designed decoupled Java Spring Boot microservices handling concurrent telemetry and user inference sessions.",
      "Engineered low-latency Redis caching layers to optimize vector lookups and token-heavy model responses.",
      "Containerized microservices using Docker and orchestrated CI/CD pipelines to Azure cloud targets.",
    ],
    achievements: [
      "Cut API response latency from 180ms to <65ms using Redis caching and connection pooling",
      "Built standardized JWT authentication and rate-limiting middleware for multi-tenant endpoints",
      "Maintained 99.9% uptime during load tests simulating 10k+ concurrent requests",
    ],
  },
  {
    id: "03",
    company: "Smart India Hackathon",
    role: "Web Developer – HealthNest",
    period: "2023",
    location: "Vaddeswaram, Andhra Pradesh",
    countryCode: "ANDHRA PRADESH",
    type: "National Hackathon // HealthNest",
    bgImage: "/images/experience/sih-bg.png",
    workplaceLabel: "SIH Hackathon",
    workplaceSubtitle: "Ministry of Education & AICTE Grand Finale",
    accentGradient: "linear-gradient(135deg, #fdba74 0%, #f59e0b 100%)",
    tech: ["HTML5", "CSS3", "JavaScript", "C", "Data Structures", "Algorithms"],
    overview:
      "Engineered HealthNest during the nationwide Smart India Hackathon — developing a responsive healthcare web platform providing seamless patient triage, digitized records, and automated consultation booking.",
    bullets: [
      "Gained practical experience through hackathons and competitive coding competitions.",
      "Built a solid foundation in software development, algorithms, and modular programming.",
      "Collaborated on coding projects and team assignments under high-intensity sprint deadlines.",
      "Enhanced technical skills through extracurricular activities and real-world problem statements.",
      "Developed a portfolio showcasing web development and programming expertise.",
    ],
    achievements: [
      "Engineered HealthNest portal supporting instant patient triage and appointment scheduling flows",
      "Optimized frontend rendering performance achieving sub-1.2s First Contentful Paint across devices",
      "Collaborated within a 6-member engineering sprint team under strict 36-hour hackathon parameters",
    ],
  },
  {
    id: "04",
    company: "Adobe Hackathon",
    role: "Creative Systems Developer",
    period: "2024",
    location: "India",
    countryCode: "ADOBE CAMPUS",
    type: "Creative Cloud & AI Systems",
    bgImage: "/images/experience/adobe-bg.jpg",
    workplaceLabel: "Adobe Hackathon",
    workplaceSubtitle: "Adobe India University Hackathon",
    accentGradient: "linear-gradient(135deg, #fda4af 0%, #f43f5e 100%)",
    tech: ["React", "Node.js", "Express", "Canvas API", "WebGL", "REST APIs", "Python"],
    overview:
      "Developed innovative creative workflow extensions and high-performance visual processing tools during the Adobe Hackathon, integrating automated asset transformation pipelines and responsive web canvases.",
    bullets: [
      "Architected browser-based creative canvases leveraging modern WebGL and Canvas APIs for real-time asset rendering.",
      "Integrated RESTful microservices for multi-format asset export, batch manipulation, and cloud synchronization.",
      "Collaborated with cross-functional developers to build accessible, fluid creative tooling interfaces.",
    ],
    achievements: [
      "Selected among top collegiate engineering teams in the Adobe University Hackathon nationwide track",
      "Built zero-latency Canvas manipulation tools supporting layer compositing and instant preview filters",
      "Designed high-fidelity UI with fluid keyframe transitions adhering to Adobe Spectrum design standards",
    ],
  },
  {
    id: "05",
    company: "Hackvega Hackathon",
    role: "Full Stack & Algorithmic Developer",
    period: "2024",
    location: "National Contest",
    countryCode: "NATIONWIDE",
    type: "HirePro Competitive Challenge",
    bgImage: "/images/experience/hackvega-bg.jpg",
    workplaceLabel: "HackVega Hackathon",
    workplaceSubtitle: "National Engineering Tech Contest by HirePro",
    accentGradient: "linear-gradient(135deg, #c4b5fd 0%, #818cf8 100%)",
    tech: ["Java", "Spring Boot", "Python", "Data Structures", "Algorithms", "MySQL", "Redis"],
    overview:
      "Competed in HackVega — a premier national engineering hackathon, architecting distributed backend services, optimizing complex algorithmic data pipelines, and solving high-throughput coding challenges under intense competition.",
    bullets: [
      "Engineered robust Spring Boot microservices with low-latency Redis caching for distributed benchmark simulations.",
      "Designed normalized relational database models with sub-15ms query execution times under heavy load tests.",
      "Solved complex algorithmic challenges spanning dynamic programming, graph traversal, and concurrent threading.",
    ],
    achievements: [
      "Ranked among top nationwide contenders across multi-round technical and algorithmic evaluations",
      "Architected distributed microservices achieving 99.8% uptime during high-concurrency simulation rounds",
      "Recognized for clean code architecture, modular design patterns, and comprehensive test coverage",
    ],
  },
];

function ProjectVisual({ type, image, name, accent }) {
  return (
    <div className={`${styles.projectVisual} ${styles[type]}`} style={{ "--project-accent": accent }} aria-label={`${name} project preview`}>
      <Image className={styles.projectImage} src={image} alt="" fill sizes="(max-width: 800px) 100vw, 65vw" />
      <div className={styles.projectImageShade} />
      <div className={styles.windowBar}><span /><span /><span /></div>
      <div className={styles.visualContent}>
        <div className={styles.visualSidebar}><i /><i /><i /><i /><i /></div>
        <div className={styles.visualMain}>
          <div className={styles.visualHeading}><b>{type === "cogniview" ? "Welcome back, Eren" : type === "nexthire" ? "Find your next role" : "Accelerate your career"}</b><em /></div>
          <div className={styles.visualCards}><span /><span /><span /></div>
          <div className={styles.visualGraph}><i /><i /><i /><i /><i /></div>
        </div>
      </div>
    </div>
  );
}

function SkillIcon({ name }) {
  const icons = { layers: FiLayers, zap: FiZap, target: FiTarget };
  const Icon = icons[name] || FiLayers;
  return <Icon aria-hidden="true" />;
}

const skillMarquee = skillGroups.flatMap((group) => group.skills);

function DomainStage({ group, index, totalDomains = 3 }) {
  const [activeItem, setActiveItem] = useState(index === 1 ? 1 : 0);

  return (
    <article
      id={group.id}
      aria-labelledby={`${group.id}-title`}
      className={styles.domainStage}
      data-index={index}
      style={{
        "--domain-accent": group.accent,
      }}
    >
      {/* Technical Blueprint Coordinate Header Rule */}
      <div className={styles.domainBlueprintHeader}>
        <span className={styles.domainCoord}>+ [DOMAIN 0{index + 1} {"//"} {group.label.toUpperCase()}]</span>
        <span className={styles.domainRule} />
        <span className={styles.domainCoordEnd}>SYS.0{index + 1} {"//"} ACTIVE +</span>
      </div>

      <div className={styles.domainStageInner}>
        {/* Left Column: Domain Specs, Metrics, Narrative & Tech Badges */}
        <div className={styles.domainColLeft}>
          <div className={styles.domainHeaderGroup}>
            <div className={styles.domainNumberWrap}>
              <motion.span
                className={styles.domainNumber}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                (0{index + 1})
              </motion.span>
              <span className={styles.domainKicker}>
                <span className={styles.domainKickerDot} />
                {group.label}
              </span>
            </div>

            <motion.h3
              id={`${group.id}-title`}
              className={styles.domainTitle}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.12 }}
            >
              {group.title}
            </motion.h3>

            <motion.p
              className={styles.domainDesc}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.16 }}
            >
              {group.text}
            </motion.p>
          </div>

          {/* Domain Architecture Specs HUD */}
          {group.stats && (
            <div className={styles.domainStatsGrid}>
              {group.stats.map((stat, sIdx) => (
                <motion.div
                  key={stat.label}
                  className={styles.domainStatCard}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: 0.15 + sIdx * 0.05, duration: 0.4 }}
                >
                  <span className={styles.statValue}>{stat.value}</span>
                  <span className={styles.statLabel}>{stat.label}</span>
                </motion.div>
              ))}
            </div>
          )}

          <div className={styles.domainPillWrap}>
            <div className={styles.domainPill}>
              <span className={styles.domainPillDot} />
              <span>{group.domain || `Domain 0${index + 1}`}</span>
            </div>
          </div>

          {/* Cascading Tech Stack Badges */}
          <div className={styles.domainTagList}>
            {group.skills.map((skill, sIdx) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: 0.15 + sIdx * 0.03, duration: 0.35 }}
                whileHover={{ y: -3, scale: 1.05 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Right Column: Deliverables & Live System Console */}
        <div className={styles.domainColRight}>
          <div className={styles.deliverablesHeader}>
            <span className={styles.deliverablesTag}>Core Deliverables &amp; Pipelines</span>
            <span className={styles.deliverablesIcon} aria-label={group.title}>
              <SkillIcon name={group.icon} />
            </span>
          </div>

          {/* Interactive Deliverables List */}
          <div className={styles.deliverablesBox}>
            {group.items.map((item, itemIdx) => {
              const isActive = activeItem === itemIdx;
              const itemName = typeof item === "string" ? item : item.name;
              const itemDesc = typeof item === "string" ? "" : item.desc;
              const itemBadge = typeof item === "string" ? "Service" : item.badge;

              return (
                <div
                  key={itemName}
                  className={`${styles.deliverableItem} ${isActive ? styles.deliverableItemActive : ""}`}
                  onMouseEnter={() => setActiveItem(itemIdx)}
                  onClick={() => setActiveItem(itemIdx)}
                >
                  <div className={styles.deliverableItemHeader}>
                    <span className={styles.deliverableIndex}>0{itemIdx + 1}</span>
                    <span className={styles.deliverableName}>{itemName}</span>
                    <span className={styles.deliverableBadge}>{itemBadge}</span>
                    <span className={styles.deliverablePulseIndicator}>
                      <span className={styles.pulseRing} />
                      <span className={styles.pulseCore} />
                    </span>
                  </div>
                  {itemDesc && (
                    <motion.p
                      className={styles.deliverableDesc}
                      initial={false}
                      animate={{ opacity: isActive ? 1 : 0.7 }}
                      transition={{ duration: 0.25 }}
                    >
                      {itemDesc}
                    </motion.p>
                  )}
                </div>
              );
            })}
          </div>

          {/* Interactive Live Architecture & Execution Console */}
          {group.console && (
            <div className={styles.domainConsole}>
              <div className={styles.consoleHeader}>
                <div className={styles.consoleDots}>
                  <span />
                  <span />
                  <span />
                </div>
                <span className={styles.consoleTitle}>{group.console.title}</span>
                <span className={styles.consoleLive}>
                  <span className={styles.consoleLiveDot} /> LIVE
                </span>
              </div>
              <div className={styles.consoleBody}>
                {group.console.type === "code" && (
                  <pre className={styles.consoleCode}>
                    <code>{group.console.snippet}</code>
                  </pre>
                )}
                {group.console.type === "flow" && (
                  <div className={styles.consoleFlow}>
                    {group.console.steps.map((step, stepIdx) => (
                      <div key={step.label} className={styles.flowStep}>
                        <span className={styles.flowStepNum}>{step.label}</span>
                        <span className={styles.flowStepText}>{step.detail}</span>
                        {stepIdx < group.console.steps.length - 1 && (
                          <span className={styles.flowArrow}>→</span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
                {group.console.type === "pipeline" && (
                  <div className={styles.consolePipeline}>
                    {group.console.stages.map((stage) => (
                      <div key={stage.name} className={styles.pipelineStage}>
                        <span className={styles.stageName}>{stage.name}</span>
                        <span className={styles.stageStatus}>{stage.status}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

function AboutPortrait() {
  const cardRef = useRef(null);
  const boundsRef = useRef(null);
  const rafRef = useRef(0);
  const pendingRef = useRef(null);

  const resetTilt = () => {
    boundsRef.current = null;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
    }
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--spot-x", "50%");
    card.style.setProperty("--spot-y", "50%");
  };

  const handleEnter = () => {
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 900px)").matches) return;
    if (cardRef.current) {
      boundsRef.current = cardRef.current.getBoundingClientRect();
    }
  };

  const handleMove = (event) => {
    if (!cardRef.current || !boundsRef.current) return;
    pendingRef.current = { clientX: event.clientX, clientY: event.clientY };
    if (rafRef.current) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const card = cardRef.current;
      const bounds = boundsRef.current;
      const pos = pendingRef.current;
      if (!card || !bounds || !pos) return;
      const x = ((pos.clientX - bounds.left) / bounds.width) * 100;
      const y = ((pos.clientY - bounds.top) / bounds.height) * 100;
      card.style.setProperty("--spot-x", `${x.toFixed(1)}%`);
      card.style.setProperty("--spot-y", `${y.toFixed(1)}%`);
      card.style.setProperty("--tilt-x", `${((0.5 - y / 100) * 7).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${((x / 100 - 0.5) * 8).toFixed(2)}deg`);
    });
  };

  return (
    <div className={styles.aboutPortraitContainer}>
      <div className={styles.portraitBlueprintHeader}>
        <span className={styles.portraitCoord}>+ [PORTRAIT.01 // ARCHIVE]</span>
        <span className={styles.portraitRule} />
        <span className={styles.portraitCoordEnd}>KLEF CSE &apos;27 // CGPA 8.62 +</span>
      </div>

      <motion.div
        ref={cardRef}
        className={styles.aboutPortraitCard}
        onMouseEnter={handleEnter}
        onMouseMove={handleMove}
        onMouseLeave={resetTilt}
        initial={{ opacity: 0, scale: 0.94, y: 35 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className={styles.aboutPortraitGlow} aria-hidden="true" />
        <div className={styles.aboutPortraitBackdrop} aria-hidden="true" />

        <div className={styles.aboutPortraitFrame}>
          <Image
            src="/images/pratyush-portrait.jpg"
            alt="Pratyush Kumar Pandey - Software Developer & AI Builder"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 560px"
            className={styles.aboutPortraitImg}
          />
          <div className={styles.aboutPortraitOverlay} aria-hidden="true" />

          {/* Precision Architectural Corner Brackets */}
          <span className={styles.cornerBracketTL} aria-hidden="true" />
          <span className={styles.cornerBracketTR} aria-hidden="true" />
          <span className={styles.cornerBracketBL} aria-hidden="true" />
          <span className={styles.cornerBracketBR} aria-hidden="true" />

          {/* Live Status Indicator Pill */}
          <div className={styles.aboutBadgeStatus}>
            <span className={styles.statusPulse}>
              <span className={styles.statusPulseDot} />
              <span className={styles.statusPulseRing} />
            </span>
           
          </div>

          {/* Bottom Floating Info Pill Badges */}
          <div className={styles.aboutPortraitFloatingMeta}>
            <div className={styles.aboutBadgeRole}>
              <FiCode className={styles.badgeIcon} />
            
            </div>
            <div className={styles.aboutBadgeEdu}>
              <FiAward className={styles.badgeIcon} />
              
            </div>
          </div>
        </div>

        {/* Technical Coordinate Meta Bar */}
        <div className={styles.aboutPortraitMetaBar}>
          <span className={styles.metaBarItem}>
            <FiMapPin className={styles.metaIcon} /> Vijayawada, India
          </span>
          <span className={styles.metaBarDot}>&bull;</span>
          <span className={styles.metaBarItem}>
            <FiCheck className={styles.metaIcon} /> System Architecture &amp; LLMs
          </span>
        </div>
      </motion.div>
    </div>
  );
}

const heroTechPills = [
  { label: "React / Next.js", icon: "⚡" },
  { label: "Java / Spring Boot", icon: "☕" },
  { label: "AI & LLM Workflows", icon: "🤖" },
  { label: "Cloud & APIs", icon: "☁️" },
];

function SectionTitle({
  watermark,
  eyebrow,
  line1,
  line2,
  gradientWords = [],
  intro,
  theme = "dark",
  title,
  className = "",
  watermarkRef,
  interactiveDropHeadline = false,
  pinTriggerRef,
}) {
  return (
    <div className={`${styles.editorialHeaderWrap} ${styles[theme] || ""} ${className}`}>
      {/* Background Ghost Watermark Title */}
      {watermark && (
        <div ref={watermarkRef} className={styles.sectionWatermark} aria-hidden="true">
          {watermark}
        </div>
      )}

      {/* Eyebrow Badge with Glowing Dot */}
      {eyebrow && (
        <motion.div
          className={styles.editorialEyebrow}
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className={styles.editorialEyebrowDot} />
          <span>{eyebrow}</span>
        </motion.div>
      )}

      {/* Staggered Multi-Line Animated Headline or Kinetic Drop-Down Headline */}
      {interactiveDropHeadline ? (
        <div id={watermark === "CAPABILITIES" ? "skills-heading" : undefined}>
          <KineticDropHeadline
            line1={line1}
            line2={line2}
            gradientWords={gradientWords}
            pinTriggerRef={pinTriggerRef}
          />
        </div>
      ) : (
        <h2 className={styles.editorialHeadline}>
          {line1 && (
            <span className={styles.editorialHeadlineLine1}>
              <StaggeredWordReveal text={line1} />
            </span>
          )}
          {line2 && (
            <span className={styles.editorialHeadlineLine2}>
              <StaggeredWordReveal
                text={line2}
                delay={0.15}
                gradientWords={gradientWords}
              />
            </span>
          )}
          {!line1 && !line2 && title}
        </h2>
      )}

      {/* Subtitle / Intro paragraph */}
      {intro && (
        <motion.p
          className={styles.editorialIntro}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.2 }}
        >
          {intro}
        </motion.p>
      )}
    </div>
  );
}

function CursorGlow() {
  const glowRef = useRef(null);

  useEffect(() => {
    // Disable on touch devices to conserve battery & eliminate touch lag
    if (typeof window === "undefined" || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const el = glowRef.current;
    if (!el) return;

    let rafId = null;
    let targetX = -300;
    let targetY = -300;
    let currentX = -300;
    let currentY = -300;
    let isVisible = false;

    const updatePosition = () => {
      currentX += (targetX - currentX) * 0.35;
      currentY += (targetY - currentY) * 0.35;
      el.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
      if (Math.abs(targetX - currentX) < 0.25 && Math.abs(targetY - currentY) < 0.25) {
        currentX = targetX;
        currentY = targetY;
        el.style.transform = `translate3d(${currentX.toFixed(1)}px, ${currentY.toFixed(1)}px, 0)`;
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(updatePosition);
    };

    const handlePointerMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        el.style.opacity = "1";
      }
      if (!rafId) {
        rafId = requestAnimationFrame(updatePosition);
      }
    };

    const handleMouseLeave = () => {
      isVisible = false;
      el.style.opacity = "0";
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return <div ref={glowRef} className={styles.cursorGlow} style={{ opacity: 0 }} aria-hidden="true" />;
}

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeDomainIndex, setActiveDomainIndex] = useState(0);

  const mainRef = useRef(null);
  const scrollProgressRef = useRef(null);
  const snapZoneRef = useRef(null);
  const heroSectionRef = useRef(null);
  const aboutSectionRef = useRef(null);
  const aboutWatermarkRef = useRef(null);
  const aboutBridgePillRef = useRef(null);
  const aboutBridgeLineLeftRef = useRef(null);
  const aboutBridgeLineRightRef = useRef(null);
  const skillsSectionRef = useRef(null);
  const skillsIntroWrapRef = useRef(null);
  const workSectionRef = useRef(null);
  const experienceSectionRef = useRef(null);
  const credentialsSectionRef = useRef(null);
  const contactSectionRef = useRef(null);

  // Fast preloader finish callback
  const handleFinishLoading = () => {
    setIsLoading(false);
    document.body.classList.remove("is-loading");
    if (typeof window !== "undefined") {
      try {
        sessionStorage.setItem("portfolio_visited", "true");
      } catch (e) {}
    }
  };

  useEffect(() => {
    document.body.classList.add("is-loading");
    const isVisited = typeof window !== "undefined" && sessionStorage.getItem("portfolio_visited");
    const initialDelay = isVisited ? 140 : 420;

    const timer = window.setTimeout(() => {
      handleFinishLoading();
      window.scrollTo(0, 0);
    }, initialDelay);

    return () => {
      window.clearTimeout(timer);
      document.body.classList.remove("is-loading");
    };
  }, []);

  // GPU-composited scroll progress updater (transform scaleX, 0 subtree style recalc)
  useEffect(() => {
    let ticking = false;
    const updateProgress = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const bar = scrollProgressRef.current;
          if (bar) {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
            bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  // Zero-layout-thrash domain tracker using IntersectionObserver
  useEffect(() => {
    if (typeof window === "undefined" || typeof IntersectionObserver === "undefined") return;

    const domainIds = ["domain-build", "domain-think", "domain-ship"];
    const elements = domainIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = domainIds.indexOf(entry.target.id);
            if (idx !== -1) setActiveDomainIndex(idx);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const snapZone = snapZoneRef.current;
    const heroEl = heroSectionRef.current;
    const aboutEl = aboutSectionRef.current;
    const skillsEl = skillsSectionRef.current;
    const workEl = workSectionRef.current;
    const experienceEl = experienceSectionRef.current;
    const credentialsEl = credentialsSectionRef.current;
    const contactEl = contactSectionRef.current;
    if (!snapZone || !heroEl || !aboutEl || !skillsEl || !workEl || !experienceEl || !credentialsEl || !contactEl) return;

    // Centralized theme colors mapping for hardware-accelerated GSAP background transitions
    const THEME_COLORS = {
      hero: "#000000",
      about: "#eef3f9",
      skills: "#ebf3f7",
      work: "#000000",
      journey: "#eef3f8",
      credentials: "#d8ecfe",
      contact: "#ebf3f7",
    };

    const applyTheme = (themeName, animate = false) => {
      if (!snapZone) return;
      snapZone.setAttribute("data-snap-theme", themeName);
      if (themeName !== "journey") {
        snapZone.removeAttribute("data-journey-station");
      }
      const targetColor = THEME_COLORS[themeName] || "#000000";
      snapZone.style.setProperty("--snap-canvas-bg", targetColor);
      if (animate) {
        gsap.to(snapZone, {
          backgroundColor: targetColor,
          duration: 0.75,
          ease: "power2.out",
          overwrite: "auto",
        });
      } else {
        gsap.set(snapZone, { backgroundColor: targetColor });
      }
    };

    // Synchronize theme immediately based on current scroll position
    const syncTheme = () => {
      const contactRect = contactEl.getBoundingClientRect();
      const credentialsRect = credentialsEl.getBoundingClientRect();
      const experienceRect = experienceEl.getBoundingClientRect();
      const workRect = workEl.getBoundingClientRect();
      const skillsRect = skillsEl.getBoundingClientRect();
      const aboutRect = aboutEl.getBoundingClientRect();
      const triggerPoint = window.innerHeight * 0.55;

      if (contactRect.top <= triggerPoint) {
        applyTheme("contact", false);
      } else if (credentialsRect.top <= triggerPoint) {
        applyTheme("credentials", false);
      } else if (experienceRect.top <= triggerPoint) {
        applyTheme("journey", false);
      } else if (workRect.top <= triggerPoint) {
        applyTheme("work", false);
      } else if (skillsRect.top <= triggerPoint) {
        applyTheme("skills", false);
      } else if (aboutRect.top <= triggerPoint) {
        applyTheme("about", false);
      } else {
        applyTheme("hero", false);
      }
    };

    const ctx = gsap.context(() => {
      syncTheme();

      const skillsIntro = skillsEl.querySelector(`.${styles.skillsIntro}`);
      if (skillsIntro) {
        gsap.fromTo(
          skillsIntro,
          { opacity: 0, y: 42 },
          {
            opacity: 1,
            y: 0,
            force3D: true,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: skillsEl,
              start: "top 72%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      gsap.utils.toArray(`.${styles.domainStage}`, skillsEl).forEach((stage, index) => {
        gsap.fromTo(
          stage,
          { opacity: 0.35, y: 56 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            delay: index * 0.05,
            ease: "power3.out",
            scrollTrigger: {
              trigger: stage,
              start: "top 82%",
              end: "top 48%",
              scrub: 0.7,
            },
          }
        );
      });

      // 0 -> 1. Hero (Pure midnight black #000000) -> About (Cool ice #eef3f9)
      ScrollTrigger.create({
        trigger: aboutEl,
        start: "top 92%",
        end: "top 38%",
        scrub: 0.6,
        onUpdate: (self) => {
          if (self.isActive) {
            const col = gsap.utils.interpolate(THEME_COLORS.hero, THEME_COLORS.about, self.progress);
            snapZone.style.backgroundColor = col;
            snapZone.style.setProperty("--snap-canvas-bg", col);
            if (self.progress >= 0.45 && snapZone.getAttribute("data-snap-theme") !== "about") {
              snapZone.setAttribute("data-snap-theme", "about");
            } else if (self.progress < 0.45 && snapZone.getAttribute("data-snap-theme") !== "hero") {
              snapZone.setAttribute("data-snap-theme", "hero");
            }
          }
        },
        onLeave: () => applyTheme("about", false),
        onLeaveBack: () => applyTheme("hero", false),
      });

      // Subtle parallax on About section ghost watermark
      if (aboutWatermarkRef.current) {
        gsap.to(aboutWatermarkRef.current, {
          yPercent: 24,
          ease: "none",
          scrollTrigger: {
            trigger: aboutEl,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      // Architectural Transition Bridge expansion 00 -> 01
      if (aboutBridgePillRef.current && aboutBridgeLineLeftRef.current && aboutBridgeLineRightRef.current) {
        const aboutBridgeTl = gsap.timeline({
          scrollTrigger: {
            trigger: aboutEl,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });

        aboutBridgeTl
          .fromTo(
            aboutBridgePillRef.current,
            { opacity: 0, scale: 0.88 },
            { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
          )
          .fromTo(
            [aboutBridgeLineLeftRef.current, aboutBridgeLineRightRef.current],
            { scaleX: 0 },
            { scaleX: 1, duration: 0.65, ease: "power3.out", stagger: 0.08 },
            "-=0.25"
          );
      }

      // 1 -> 2. About (#eef3f9) -> Skills (#ebf3f7)
      ScrollTrigger.create({
        trigger: skillsEl,
        start: "top 80%",
        end: "top 30%",
        scrub: 0.6,
        onUpdate: (self) => {
          if (self.isActive) {
            const col = gsap.utils.interpolate(THEME_COLORS.about, THEME_COLORS.skills, self.progress);
            snapZone.style.backgroundColor = col;
            snapZone.style.setProperty("--snap-canvas-bg", col);
            if (self.progress >= 0.45 && snapZone.getAttribute("data-snap-theme") !== "skills") {
              snapZone.setAttribute("data-snap-theme", "skills");
            } else if (self.progress < 0.45 && snapZone.getAttribute("data-snap-theme") !== "about") {
              snapZone.setAttribute("data-snap-theme", "about");
            }
          }
        },
        onEnter: () => applyTheme("skills", false),
        onEnterBack: () => applyTheme("skills", false),
        onLeaveBack: () => applyTheme("about", false),
      });

      // 2 -> 3. Skills (#ebf3f7) -> Work (Dark #08090b)
      ScrollTrigger.create({
        trigger: workEl,
        start: "top 80%",
        end: "top 30%",
        scrub: 0.6,
        onUpdate: (self) => {
          if (self.isActive) {
            const col = gsap.utils.interpolate(THEME_COLORS.skills, THEME_COLORS.work, self.progress);
            snapZone.style.backgroundColor = col;
            snapZone.style.setProperty("--snap-canvas-bg", col);
            if (self.progress >= 0.45 && snapZone.getAttribute("data-snap-theme") !== "work") {
              snapZone.setAttribute("data-snap-theme", "work");
            } else if (self.progress < 0.45 && snapZone.getAttribute("data-snap-theme") !== "skills") {
              snapZone.setAttribute("data-snap-theme", "skills");
            }
          }
        },
        onEnter: () => applyTheme("work", false),
        onEnterBack: () => applyTheme("work", false),
        onLeaveBack: () => applyTheme("skills", false),
      });

      // 3 -> 4. Work (Dark #08090b) -> My Journey (#eef3f8)
      ScrollTrigger.create({
        trigger: experienceEl,
        start: "top 80%",
        end: "top 30%",
        scrub: 0.6,
        onUpdate: (self) => {
          if (self.isActive) {
            const col = gsap.utils.interpolate(THEME_COLORS.work, THEME_COLORS.journey, self.progress);
            snapZone.style.backgroundColor = col;
            snapZone.style.setProperty("--snap-canvas-bg", col);
            if (self.progress >= 0.45 && snapZone.getAttribute("data-snap-theme") !== "journey") {
              snapZone.setAttribute("data-snap-theme", "journey");
            } else if (self.progress < 0.45 && snapZone.getAttribute("data-snap-theme") !== "work") {
              snapZone.setAttribute("data-snap-theme", "work");
            }
          }
        },
        onEnter: () => {
          snapZone.setAttribute("data-snap-theme", "journey");
          snapZone.setAttribute("data-journey-station", "0");
          snapZone.style.backgroundColor = THEME_COLORS.journey;
          snapZone.style.setProperty("--snap-canvas-bg", THEME_COLORS.journey);
        },
        onEnterBack: () => {
          snapZone.setAttribute("data-snap-theme", "journey");
          snapZone.setAttribute("data-journey-station", "0");
          snapZone.style.backgroundColor = THEME_COLORS.journey;
          snapZone.style.setProperty("--snap-canvas-bg", THEME_COLORS.journey);
        },
        onLeaveBack: () => applyTheme("work", false),
      });

      // 4 -> 5. My Journey Outro (#eff2f7) -> Credentials (#d8ecfe)
      ScrollTrigger.create({
        trigger: credentialsEl,
        start: "top 80%",
        end: "top 30%",
        scrub: 0.6,
        onUpdate: (self) => {
          if (self.isActive) {
            const col = gsap.utils.interpolate("#eff2f7", THEME_COLORS.credentials, self.progress);
            snapZone.style.backgroundColor = col;
            snapZone.style.setProperty("--snap-canvas-bg", col);
          }
        },
        onEnter: () => {
          applyTheme("credentials", false);
        },
        onEnterBack: () => {
          applyTheme("credentials", false);
        },
        onLeaveBack: () => {
          snapZone.setAttribute("data-snap-theme", "journey");
          snapZone.setAttribute("data-journey-station", String(experience.length + 1));
          snapZone.style.backgroundColor = "#eff2f7";
          snapZone.style.setProperty("--snap-canvas-bg", "#eff2f7");
        },
      });

      // 5 -> 6. Credentials (#d8ecfe) -> Get In Touch (#ebf3f7, matching 02 / WHAT I DO)
      ScrollTrigger.create({
        trigger: contactEl,
        start: "top 80%",
        end: "top 30%",
        scrub: 0.6,
        onUpdate: (self) => {
          if (self.isActive) {
            const col = gsap.utils.interpolate(THEME_COLORS.credentials, THEME_COLORS.contact, self.progress);
            snapZone.style.backgroundColor = col;
            snapZone.style.setProperty("--snap-canvas-bg", col);
          }
        },
        onEnter: () => {
          applyTheme("contact", false);
        },
        onEnterBack: () => {
          applyTheme("contact", false);
        },
        onLeaveBack: () => {
          applyTheme("credentials", false);
        },
      });
    }, snapZoneRef);

    ScrollTrigger.addEventListener("refresh", syncTheme);

    return () => {
      ScrollTrigger.removeEventListener("refresh", syncTheme);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    if (!isLoading && typeof window !== "undefined") {
      const t = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 150);
      return () => clearTimeout(t);
    }
  }, [isLoading]);
  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <Preloader onFinish={handleFinishLoading} />}
      </AnimatePresence>
    <main
      ref={mainRef}
      className={`${styles.site} ${isLoading ? styles.siteLoading : ""}`}
    >
      <InteractiveCursor />
      <AdaptiveDock profile={profile} />
      <div ref={scrollProgressRef} className={styles.scrollProgress} aria-hidden="true" />

      {/* ==========================================================================
          GSAP ScrollTrigger section theme transitions.
          The hero blends smoothly from deep obsidian (#08090b, matching Work)
          into the About ice canvas (#eef3f9) as the user scrolls; later sections
          keep their existing theme transitions.
          ========================================================================== */}
      <div ref={snapZoneRef} className={styles.colorSnapZone} data-snap-theme="hero">
        <NovaHero
          profile={profile}
          isLoading={isLoading}
          heroSectionRef={heroSectionRef}
        />

        <motion.section
          id="about"
          ref={aboutSectionRef}
          className={`${styles.section} ${styles.about}`}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={reveal}
        >
          {/* Architectural Transition Bridge 00 -> 01 */}
          <div className={`${styles.sectionTransitionBridge} ${styles.bridgeHeroAbout}`}>
            <div className={styles.bridgeGlow} aria-hidden="true" />
            <div className={styles.bridgeLineWrap}>
              <span ref={aboutBridgeLineLeftRef} className={styles.bridgeLineLeft} />
              <div ref={aboutBridgePillRef} className={styles.bridgePill}>
                <span className={styles.bridgeDot} />
                <span>00 / HERO → 01 / ABOUT</span>
              </div>
              <span ref={aboutBridgeLineRightRef} className={styles.bridgeLineRight} />
            </div>
          </div>

          <SectionTitle
            watermark="ABOUT"
            watermarkRef={aboutWatermarkRef}
            eyebrow="01 / ABOUT ME"
            line1="Engineering with intent."
            line2="Driven by curiosity."
            gradientWords={["Driven", "by", "curiosity."]}
            intro="Bridging the gap between beautiful user interfaces and high-scale resilient backends."
            theme="light"
          />

        <div className={styles.aboutGrid}>
          <AboutPortrait />

          <motion.div
            className={styles.aboutContent}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={reveal}
          >
            <div className={styles.aboutKicker}>
              <span className={styles.aboutKickerDot} />
              <span>ENGINEERING PROFILE &amp; PHILOSOPHY</span>
            </div>

            <p className={styles.aboutLead}>
              Hello! I&apos;m <strong>Pratyush Kumar Pandey</strong>, a final-year B.Tech student in Computer Science &amp; Engineering at <strong>Koneru Lakshmaiah Education Foundation (KLEF / KL University)</strong>, Guntur, India — graduating <strong>Aug 2027</strong> with a <strong>8.62/10 CGPA</strong>.
            </p>

            <p className={styles.aboutStory}>
              I build production-ready full-stack systems and AI-powered applications across <strong>Python, Java, JavaScript, TypeScript, and SQL</strong> — shipping with <strong>React.js, Next.js, Node.js, Express.js, WebSockets, MySQL, MongoDB, Firebase, JWT &amp; RBAC</strong>, plus hands-on work in <strong>Generative AI, Prompt Engineering, LLM Evaluation, RAG, Docker, AWS, and CI/CD</strong>.
            </p>

            <p className={styles.aboutStory}>
              From designing scalable RESTful APIs and real-time collaborative workspaces to evaluating large language models and leading coding events for 200+ participants, I focus on reliable, clean, high-impact engineering.
            </p>

            <div className={styles.aboutStatsGrid}>
              <motion.div
                className={styles.aboutStatCard}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <AnimatedCounter target={1200} formatComma suffix="+" duration={1.6} />
                <span className={styles.aboutStatLabel}>GitHub contributions across AI &amp; full-stack</span>
              </motion.div>

              <motion.div
                className={styles.aboutStatCard}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <AnimatedCounter target={8.62} decimals={2} suffix="/10" duration={1.5} />
                <span className={styles.aboutStatLabel}>B.Tech CSE CGPA at KLEF (KL University)</span>
              </motion.div>

              <motion.div
                className={styles.aboutStatCard}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <AnimatedCounter target={15} suffix="+" duration={1.5} />
                <span className={styles.aboutStatLabel}>Verified industry certifications &amp; training</span>
              </motion.div>

              <motion.div
                className={styles.aboutStatCard}
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
              >
                <AnimatedCounter target={200} suffix="+" duration={1.5} />
                <span className={styles.aboutStatLabel}>Participants in coding contests &amp; events led</span>
              </motion.div>
            </div>

            <div className={styles.aboutChipsRow}>
              <span className={styles.aboutChip}>🏆 Calibo AI Hackathon Runner-Up</span>
              <span className={styles.aboutChip}>⚡ Tata Imagination Challenge</span>
              <span className={styles.aboutChip}>🏏 Cricket Enthusiast</span>
              <span className={styles.aboutChip}>🏃 Marathon Runner</span>
            </div>

            <div className={styles.aboutActions}>
              <motion.a
                href={profile.resume}
                target="_blank"
                rel="noreferrer"
                className={styles.aboutResumeButton}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <FiDownload /> Download résumé
              </motion.a>

              <motion.a
                href="#experience"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={styles.aboutJourneyButton}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Explore journey <FiArrowDown />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <section
        id="skills"
        ref={skillsSectionRef}
        className={`${styles.section} ${styles.skills}`}
        aria-labelledby="skills-heading"
      >
        <div className={styles.skillsAura} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div ref={skillsIntroWrapRef} className={styles.skillsIntroWrap}>
          <div className={styles.skillsIntro}>
            <SectionTitle
              watermark="CAPABILITIES"
              eyebrow="02 / WHAT I DO"
              line1="Architecting scalable systems,"
              line2="crafting intelligent products."
              gradientWords={["crafting", "intelligent", "products."]}
              intro=""
              theme="light"
              interactiveDropHeadline={true}
              pinTriggerRef={skillsIntroWrapRef}
            />

            
          </div>
        </div>

        <div className={styles.skillsMarquee} aria-hidden="true">
          <div className={styles.skillsMarqueeTrack}>
            {[...skillMarquee, ...skillMarquee].map((skill, index) => (
              <span key={`${skill}-${index}`}>{skill}</span>
            ))}
          </div>
        </div>

        {/* Architectural Domain Navigation HUD */}
        <div className={styles.skillsProgressTrack} aria-label="Capability domains navigation">
          {skillGroups.map((group, idx) => {
            const isActive = activeDomainIndex === idx;
            return (
              <button
                key={group.id}
                type="button"
                aria-current={isActive ? "step" : undefined}
                className={`${styles.progressStep} ${isActive ? styles.progressStepActive : ""}`}
                onClick={() => {
                  setActiveDomainIndex(idx);
                  const el = document.getElementById(group.id);
                  if (el) {
                    el.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
              >
                <span className={styles.stepNum}>0{idx + 1}</span>
                <span className={styles.stepLabel}>{group.label.split("/")[1]?.trim() || group.label}</span>
                {idx < skillGroups.length - 1 && (
                  <span className={styles.progressLine} aria-hidden="true">
                    <span className={`${styles.progressLineFill} ${isActive ? styles.progressLineFillActive : ""}`} />
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Expansive Full-Screen Domain Stages across Main Background Screen */}
        <div className={styles.skillsDomainContainer}>
          {skillGroups.map((group, index) => (
            <DomainStage
              group={group}
              index={index}
              totalDomains={skillGroups.length}
              key={group.label}
            />
          ))}
        </div>
      </section>

      <section id="work" ref={workSectionRef} className={`${styles.section} ${styles.work}`}>
        <PhilosophyInterlude />
        <ProjectsShowcase />
      </section>

      <section id="experience" ref={experienceSectionRef} className={`${styles.section} ${styles.experience}`}>
        {/* Ambient background glows */}
        <div className={styles.experienceAura} aria-hidden="true">
          <span className={styles.auraBlob1} />
          <span className={styles.auraBlob2} />
        </div>

        {/* Award-level Horizontal Experience Timeline */}
        <ExperienceTimeline experience={experience} />
      </section>

        <section id="credentials" ref={credentialsSectionRef} className={`${styles.section} ${styles.credentials}`}>
          {/* Ambient background glows matching 04 / MY JOURNEY */}
          <div className={styles.experienceAura} aria-hidden="true">
            <span className={styles.auraBlob1} />
            <span className={styles.auraBlob2} />
          </div>

          {/* Architectural Transition Bridge 04 -> 05 */}
          <div className={styles.sectionTransitionBridge}>
            <div className={styles.bridgeGlow} aria-hidden="true" />
            <div className={styles.bridgeLineWrap}>
              <span className={styles.bridgeLineLeft} />
              <div className={styles.bridgePill}>
                <span className={styles.bridgeDot} />
                <span>04 // JOURNEY ARCHITECTURE → 05 // CREDENTIALS</span>
              </div>
              <span className={styles.bridgeLineRight} />
            </div>
          </div>

          <SectionTitle
            watermark="CREDENTIALS"
            eyebrow="05 / CREDENTIALS"
            line1="Always learning,"
            line2="always leveling."
            gradientWords={["always", "leveling"]}
            intro="Industry-recognized certifications and verified credentials."
            theme="light"
          />

          <CredentialsSection />
        </section>

        <KineticMarqueeBand />

        <ContactSection ref={contactSectionRef} profile={profile} />
      </div>
    </main>
    </>
  );
}

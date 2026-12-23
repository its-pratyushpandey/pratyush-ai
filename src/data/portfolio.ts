export interface Profile {
  name: string;
  shortName: string;
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  leetcode: string;
  resume: string;
  location: string;
  maps: string;
  coords: string;
  education: string;
  graduation: string;
  cgpa: string;
}

export interface HeroRole {
  index: string;
  code: string;
  title: string;
  summary: string;
}

export interface StatItem {
  target: number;
  suffix: string;
  decimals: number;
  formatComma: boolean;
  label: string;
}

export interface TopologyNode {
  id: string;
  tier: string;
  x: number;
  y: number;
  label: string;
  role: string;
  detail: string;
  usedIn: string;
}

export interface SkillDomain {
  id: string;
  index: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  description: string;
  accent: string;
  highlights: { label: string; value: string }[];
  deliverables: { name: string; desc: string; tag: string }[];
  skills: string[];
  nodes: TopologyNode[];
  edges: [string, string][];
  specimen: {
    type: 'code' | 'flow' | 'pipeline';
    title: string;
    snippet?: string;
    steps?: { step: string; detail: string }[];
    stages?: { name: string; status: string }[];
  };
}

export interface EcosystemSkillCard {
  name: string;
  tier: string;
  description: string;
  appliedIn: string;
}

export interface SkillEcosystemDomain {
  id: string;
  index: string;
  shortTitle: string;
  focus: string;
  eyebrow: string;
  title: string;
  thesis: string;
  appliedProjects: string[];
  cards: EcosystemSkillCard[];
}

export interface PipelineStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  tags: string[];
  roleDescription: string;
  connectedChips: string[];
  proof: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  tagline: string;
  subtitle: string;
  kicker: string;
  year: string;
  accent: string;
  description: string;
  tags: string[];
  image: string | null;
  urlBar: string;
  liveUrl: string;
  githubUrl: string;
  isDemoRequest?: boolean;
  collaborators?: { name: string; role: string; color: string; line: number }[];
  latency?: string;
  aiTip?: string;
  caseStudy: {
    role: string;
    status: string;
    timeline: string;
    metrics: { value: string; label: string }[];
    problem: string;
    solution: string;
    implementation: string;
    outcome: string;
    capabilities: string[];
  };
}

export interface JourneyMilestone {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  badge: string;
  category: string;
  bgImage: string;
  bgPosition?: string;
  workplaceLabel: string;
  workplaceSubtitle: string;
  tech: string[];
  overview: string;
  achievements: string[];
  bullets: string[];
}

export interface CredentialItem {
  id: string;
  name: string;
  issuer: string;
  category: 'cloud' | 'api-db' | 'simulations' | 'language';
  issueDate: string;
  credentialType: string;
  verificationStatus: string;
  image: string;
  href: string;
  description: string;
  competencies: string[];
}

export const PROFILE: Profile = {
  name: 'Pratyush Kumar Pandey',
  shortName: 'Pratyush Pandey',
  email: 'pratyush.me.ai@gmail.com',
  phone: '+91-7562920811',
  github: 'https://github.com/its-pratyushpandey',
  linkedin: 'https://www.linkedin.com/in/pratyush-pandey1/',
  leetcode: 'https://leetcode.com/u/mNJTujizno3/',
  resume: '/Pratyush_Kumar_Pandey_Resume.pdf',
  location: 'Vijayawada, India',
  maps: 'https://maps.app.goo.gl/dPjAwKErtBJW6kRo9',
  coords: '16.50° N · 80.64° E',
  education: 'Koneru Lakshmaiah Education Foundation (KLEF / KL University)',
  graduation: 'Aug 2027',
  cgpa: '8.62/10',
};

export const HERO_ROLES: HeroRole[] = [
  {
    index: '01',
    code: 'APPLIED AI',
    title: 'AI Systems & RAG Engineer',
    summary: 'Production LLM pipelines, grounded retrieval, evaluation harnesses, and multi-agent workflows.',
  },
  {
    index: '02',
    code: 'SYSTEMS',
    title: 'Full-Stack Systems Architect',
    summary: 'Scalable Next.js, Node.js, and Spring Boot platforms with resilient APIs and clean schemas.',
  },
  {
    index: '03',
    code: 'CRAFT',
    title: 'Interface & Motion Engineer',
    summary: 'Fast, accessible, typographically sharp web experiences built for clarity and tactile response.',
  },
];

export const ABOUT_STATS: StatItem[] = [
  {
    target: 1200,
    suffix: '+',
    decimals: 0,
    formatComma: true,
    label: 'GitHub contributions across AI & full-stack systems',
  },
  {
    target: 8.62,
    suffix: '/10',
    decimals: 2,
    formatComma: false,
    label: 'B.Tech CSE CGPA at KLEF (KL University)',
  },
  {
    target: 15,
    suffix: '+',
    decimals: 0,
    formatComma: false,
    label: 'Verified industry certifications & simulations',
  },
  {
    target: 200,
    suffix: '+',
    decimals: 0,
    formatComma: false,
    label: 'Participants in coding contests & events led',
  },
];

export const ABOUT_HIGHLIGHTS = [
  'Calibo AI Hackathon Runner-Up',
  'Tata Imagination Challenge',
  'Cricket Enthusiast',
  'Marathon Runner',
];

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: 'domain-build',
    index: '01',
    label: '01 / Build',
    shortLabel: 'Full-Stack',
    subtitle: 'Core Web & Backend Architecture',
    description:
      'Engineering resilient web applications from normalized schemas and REST APIs through fluid, responsive TypeScript interfaces.',
    accent: '#D44827',
    highlights: [
      { label: 'Architecture', value: 'Microservices' },
      { label: 'Target Uptime', value: '99.9%' },
      { label: 'Observed P95', value: '<65ms' },
    ],
    deliverables: [
      {
        name: 'MERN & Next.js Applications',
        desc: 'Interactive React & Next.js apps backed by Express.js services and indexed MongoDB collections.',
        tag: 'Full-Stack',
      },
      {
        name: 'Spring Boot Enterprise Services',
        desc: 'Decoupled Java services using Spring Security, JPA/Hibernate, Redis caching, and clean contracts.',
        tag: 'Enterprise',
      },
      {
        name: 'RESTful APIs & Realtime Sockets',
        desc: 'Rate-limited APIs, JWT/RBAC authorization, and Socket.IO/WebSockets synchronization.',
        tag: 'Backend',
      },
    ],
    skills: [
      'React.js',
      'Next.js',
      'TypeScript',
      'JavaScript',
      'Node.js',
      'Express.js',
      'Java',
      'Spring Boot',
      'WebSockets',
      'RESTful APIs',
    ],
    nodes: [
      {
        id: 'b-ui',
        tier: 'Interface',
        x: 105,
        y: 64,
        label: 'Next.js & React',
        role: 'SSR / Client Layer',
        detail: 'Type-safe React and Next.js interfaces designed for fast paint, clean state flow, and accessible responsiveness.',
        usedIn: 'Cogniview · NextHire',
      },
      {
        id: 'b-gw',
        tier: 'Realtime',
        x: 295,
        y: 64,
        label: 'REST & Socket.IO',
        role: 'API & Event Gateway',
        detail: 'Standardized REST contracts paired with bidirectional WebSockets for live messaging and collaborative rooms.',
        usedIn: 'NextHire · CodeSync',
      },
      {
        id: 'b-srv',
        tier: 'Services',
        x: 485,
        y: 64,
        label: 'Spring Boot / Node',
        role: 'Domain Logic',
        detail: 'Modular services enforcing JWT/RBAC authorization, connection pooling, and fault-tolerant error models.',
        usedIn: 'EtharaAI · HackVega',
      },
      {
        id: 'b-db',
        tier: 'Storage',
        x: 675,
        y: 64,
        label: 'MongoDB & MySQL',
        role: 'Data & Cache',
        detail: 'Aggregation-tuned NoSQL documents, normalized relational models, and Redis caching for hot paths.',
        usedIn: 'NextHire · CodeSync',
      },
    ],
    edges: [
      ['b-ui', 'b-gw'],
      ['b-gw', 'b-srv'],
      ['b-srv', 'b-db'],
    ],
    specimen: {
      type: 'code',
      title: 'DeliverableController.java',
      snippet: `@RestController
@RequestMapping("/api/v1/deliverables")
public class DeliverableController {
  @PostMapping("/deploy")
  public ResponseEntity<Status> ship(
    @RequestBody Spec spec
  ) {
    return ResponseEntity.ok(Status.DEPLOYED);
    // Low-latency service contract
  }
}`,
    },
  },
  {
    id: 'domain-think',
    index: '02',
    label: '02 / Think',
    shortLabel: 'Applied AI',
    subtitle: 'LLMs, RAG & Autonomous Agents',
    description:
      'Turning language models, grounded retrieval, and evaluation harnesses into reliable product features with measurable quality.',
    accent: '#2F6F5E',
    highlights: [
      { label: 'LLM Pattern', value: 'RAG + Agents' },
      { label: 'Streaming', value: 'SSE / Voice' },
      { label: 'Quality Gate', value: 'Eval Rubrics' },
    ],
    deliverables: [
      {
        name: 'AI-Powered Product Workflows',
        desc: 'Voice mock interviews, structured resume parsing, semantic search, and tailored feedback engines.',
        tag: 'LLM Apps',
      },
      {
        name: 'Motion & Interactive Engineering',
        desc: 'Scroll-synchronized storytelling, SVG path drawing, and GPU-composited micro-interactions.',
        tag: 'Motion UI',
      },
      {
        name: 'Tool-Calling Agent Pipelines',
        desc: 'Multi-step reasoning loops with schema verification, prompt evaluation, and self-checks.',
        tag: 'Agents',
      },
    ],
    skills: [
      'Python',
      'Generative AI',
      'Prompt Engineering',
      'LLM Evaluation',
      'RAG',
      'AI Agents',
      'Pandas',
      'NumPy',
      'GSAP',
    ],
    nodes: [
      {
        id: 't-in',
        tier: 'Intake',
        x: 105,
        y: 64,
        label: 'Voice / Prompt UI',
        role: 'Multimodal Input',
        detail: 'Natural speech turns via Vapi and structured prompt forms capturing technical intent cleanly.',
        usedIn: 'Cogniview',
      },
      {
        id: 't-rag',
        tier: 'Retrieval',
        x: 295,
        y: 64,
        label: 'Vector RAG',
        role: 'Grounded Context',
        detail: 'Semantic top-k retrieval and dynamic context injection cutting retrieval latency by 40% at Calibo.',
        usedIn: 'Calibo AI',
      },
      {
        id: 't-ag',
        tier: 'Reasoning',
        x: 485,
        y: 64,
        label: 'AI Agents',
        role: 'Tool Orchestration',
        detail: 'Modular agent workflows handling resume scoring, schema checks, and inline code suggestions.',
        usedIn: 'Calibo · CodeSync',
      },
      {
        id: 't-ev',
        tier: 'Assurance',
        x: 675,
        y: 64,
        label: 'LLM Evaluation',
        role: 'Scoring Harness',
        detail: 'Repeatable evaluation rubrics grading factual accuracy, technical depth, and response clarity.',
        usedIn: 'Cogniview · Calibo',
      },
    ],
    edges: [
      ['t-in', 't-rag'],
      ['t-rag', 't-ag'],
      ['t-ag', 't-ev'],
    ],
    specimen: {
      type: 'flow',
      title: 'Agentic RAG Execution Pipeline',
      steps: [
        { step: '01 Input Query', detail: 'Semantic prompt or voice turn' },
        { step: '02 Vector Search', detail: 'Cosine similarity top-k lookup' },
        { step: '03 Grounding', detail: 'Dynamic context injection' },
        { step: '04 Generation', detail: 'Streamed rubric-checked output' },
      ],
    },
  },
  {
    id: 'domain-ship',
    index: '03',
    label: '03 / Ship',
    shortLabel: 'Cloud & Data',
    subtitle: 'Data Models, Containers & Delivery',
    description:
      'Shipping maintainable software backed by disciplined Git workflows, containerized builds, cloud topologies, and automated checks.',
    accent: '#C27820',
    highlights: [
      { label: 'Containers', value: 'Docker / CI' },
      { label: 'Cloud Targets', value: 'AWS · Azure' },
      { label: 'Data Hygiene', value: 'Indexed SQL' },
    ],
    deliverables: [
      {
        name: 'Algorithmic Optimization',
        desc: 'Graph traversal, dynamic programming, and memory-conscious data structures for scale.',
        tag: 'DSA',
      },
      {
        name: 'Systems & Security Design',
        desc: 'Clean separation of concerns, JWT/RBAC access control, caching tiers, and fault isolation.',
        tag: 'Architecture',
      },
      {
        name: 'Docker & CI/CD Pipelines',
        desc: 'GitHub Actions verification, multi-stage container builds, and cloud deployment checks.',
        tag: 'DevOps',
      },
    ],
    skills: [
      'SQL',
      'MySQL',
      'MongoDB',
      'Firebase',
      'JWT / RBAC',
      'AWS',
      'Docker',
      'CI/CD',
      'API Testing',
      'Git & GitHub',
      'SDLC',
    ],
    nodes: [
      {
        id: 's-git',
        tier: 'Source',
        x: 105,
        y: 64,
        label: 'Git & Actions',
        role: 'Quality Gates',
        detail: 'Branch governance, automated lint/test workflows, and Postman collection checks prior to merge.',
        usedIn: 'GitHub Foundations',
      },
      {
        id: 's-doc',
        tier: 'Package',
        x: 295,
        y: 64,
        label: 'Docker Builds',
        role: 'Image Parity',
        detail: 'Reproducible multi-stage containers keeping local dev, CI runners, and cloud runtimes aligned.',
        usedIn: 'EtharaAI · CI/CD',
      },
      {
        id: 's-cld',
        tier: 'Runtime',
        x: 485,
        y: 64,
        label: 'AWS & Azure',
        role: 'Cloud Topology',
        detail: 'Multicloud VPC routing, serverless deploys, and resilient cloud hosting fundamentals.',
        usedIn: 'Aviatrix · AWS Sim',
      },
      {
        id: 's-rel',
        tier: 'Reliability',
        x: 675,
        y: 64,
        label: 'Auth & Health',
        role: 'SLA & Chaos',
        detail: 'JWT security, rate limits, latency monitoring, and controlled fault-injection practices.',
        usedIn: 'Gremlin · NextHire',
      },
    ],
    edges: [
      ['s-git', 's-doc'],
      ['s-doc', 's-cld'],
      ['s-cld', 's-rel'],
    ],
    specimen: {
      type: 'pipeline',
      title: 'Continuous Delivery Pipeline',
      stages: [
        { name: 'Lint & TypeScript Verification', status: 'PASSED' },
        { name: 'Unit & API Collection Tests', status: '100%' },
        { name: 'Docker Build & Security Scan', status: 'VERIFIED' },
        { name: 'Production Deploy & Health Check', status: 'LIVE' },
      ],
    },
  },
];

export const SKILL_ECOSYSTEM_DOMAINS: SkillEcosystemDomain[] = [
  {
    id: 'ai-llm-systems',
    index: '01',
    shortTitle: 'AI & LLM Systems',
    focus: 'RAG, Voice AI & Model Evaluation',
    eyebrow: 'Pillar 01 // Applied Intelligence',
    title: 'Generative AI, RAG & Evaluation',
    thesis:
      'Turning large language models into dependable product workflows through grounded retrieval, rubric-driven scoring, and post-training quality assurance.',
    appliedProjects: ['Cogniview', 'Ethara AI', 'Calibo AI'],
    cards: [
      {
        name: 'Generative AI & LLMs',
        tier: 'Production',
        description:
          'Integrating LLM reasoning into user-facing products for automated interview scoring and contextual code assistance.',
        appliedIn: 'Cogniview · CodeSync',
      },
      {
        name: 'RAG & Semantic Search',
        tier: 'Retrieval',
        description:
          'Vector similarity search and dynamic context injection cutting retrieval latency and grounding model responses.',
        appliedIn: 'NextHire · Calibo AI',
      },
      {
        name: 'LLM Evaluation & QA',
        tier: 'Post-Training',
        description:
          'Rubric-based auditing of prompt-response pairs to catch factual errors, hallucinations, and missed instructions.',
        appliedIn: 'Ethara AI Internship',
      },
      {
        name: 'Prompt Engineering',
        tier: 'Reliability',
        description:
          'Structured system instructions and deterministic output schemas ensuring consistent, role-tailored evaluations.',
        appliedIn: 'Cogniview · Ethara AI',
      },
      {
        name: 'Voice AI (Vapi)',
        tier: 'Multimodal',
        description:
          'Real-time spoken mock interviews orchestrated with Vapi and Next.js for natural, low-latency candidate turns.',
        appliedIn: 'Cogniview',
      },
      {
        name: 'Pandas & NumPy',
        tier: 'Data Prep',
        description:
          'Structured dataset cleaning, validation, and numerical analysis supporting model evaluation pipelines.',
        appliedIn: 'AI Training & Analytics',
      },
    ],
  },
  {
    id: 'fullstack-realtime',
    index: '02',
    shortTitle: 'Full-Stack & Realtime',
    focus: 'Next.js, Node.js, Django & Sockets',
    eyebrow: 'Pillar 02 // Web & Event Systems',
    title: 'Full-Stack Platforms & Realtime Sync',
    thesis:
      'Engineering responsive TypeScript interfaces backed by modular Express.js, Django, and Spring Boot services with live bidirectional event streams.',
    appliedProjects: ['Cogniview', 'NextHire', 'CodeSync'],
    cards: [
      {
        name: 'React.js & Next.js',
        tier: 'Frontend',
        description:
          'Responsive App Router and React interfaces designed for fast initial paint, clean state flow, and accessibility.',
        appliedIn: 'Cogniview · NextHire',
      },
      {
        name: 'TypeScript & JavaScript',
        tier: 'Languages',
        description:
          'Strongly typed client and server modules enforcing predictable API contracts across complex product surfaces.',
        appliedIn: 'Cogniview · Portfolio',
      },
      {
        name: 'Node.js & Express.js',
        tier: 'API Tier',
        description:
          'Decoupled REST services handling job postings, resume parsing, and recruiter-applicant workflows at scale.',
        appliedIn: 'NextHire',
      },
      {
        name: 'Python & Django',
        tier: 'Backend',
        description:
          'Shared coding session orchestration and room persistence alongside Python tooling for AI and automation.',
        appliedIn: 'CodeSync',
      },
      {
        name: 'WebSockets & Socket.IO',
        tier: 'Realtime',
        description:
          'Low-latency bidirectional channels powering live candidate-recruiter messaging and multi-browser code sync.',
        appliedIn: 'NextHire · CodeSync',
      },
      {
        name: 'Java & Spring Boot',
        tier: 'Enterprise',
        description:
          'Object-oriented backend services with clean separation of concerns, caching tiers, and structured contracts.',
        appliedIn: 'HackVega · Coursework',
      },
    ],
  },
  {
    id: 'data-security-apis',
    index: '03',
    shortTitle: 'Data, Auth & APIs',
    focus: 'MongoDB, SQL, JWT/RBAC & Contracts',
    eyebrow: 'Pillar 03 // Persistence & Security',
    title: 'Databases, Access Control & APIs',
    thesis:
      'Structuring indexed NoSQL and relational schemas paired with stateless JWT/RBAC authorization and verified API contracts.',
    appliedProjects: ['NextHire', 'Cogniview', 'CodeSync'],
    cards: [
      {
        name: 'MongoDB',
        tier: 'Certified',
        description:
          'Aggregation pipelines, schema validation, and compound indexing — backed by MongoDB Node.js Associate.',
        appliedIn: 'NextHire · CodeSync',
      },
      {
        name: 'MySQL & SQL',
        tier: 'Relational',
        description:
          'Normalized schemas, complex joins, and query optimization for high-integrity transactional workloads.',
        appliedIn: 'HackVega · DBMS',
      },
      {
        name: 'Firebase',
        tier: 'Cloud BaaS',
        description:
          'Managed authentication and persistent session storage tracking candidate interview histories in real time.',
        appliedIn: 'Cogniview',
      },
      {
        name: 'JWT & RBAC',
        tier: 'Security',
        description:
          'Stateless token verification and role-based access control isolating recruiter, applicant, and room permissions.',
        appliedIn: 'NextHire · CodeSync',
      },
      {
        name: 'RESTful APIs & Postman',
        tier: 'Certified',
        description:
          'Clean resource modeling, payload validation, and automated API test collections prior to production release.',
        appliedIn: 'Postman Student Expert',
      },
      {
        name: 'GraphQL & Neo4j',
        tier: 'Data Graphs',
        description:
          'Certified proficiency in Apollo GraphQL resolvers and Cypher-powered connected knowledge graph queries.',
        appliedIn: 'Apollo · Neo4j Certified',
      },
    ],
  },
  {
    id: 'cloud-devops-core',
    index: '04',
    shortTitle: 'Cloud, DevOps & Core',
    focus: 'AWS, Docker, CI/CD & Algorithms',
    eyebrow: 'Pillar 04 // Delivery & Craft',
    title: 'Cloud Infrastructure, CI/CD & CS Core',
    thesis:
      'Shipping maintainable software backed by containerized environments, automated GitHub workflows, multicloud routing, and algorithmic rigor.',
    appliedProjects: ['Vercel Live', 'GitHub Foundations', 'Hackathons'],
    cards: [
      {
        name: 'AWS & Multicloud',
        tier: 'Cloud',
        description:
          'High-availability hosting topologies, VPC transit networking, and well-architected cloud fundamentals.',
        appliedIn: 'Aviatrix · AWS Sim',
      },
      {
        name: 'Docker & Containers',
        tier: 'Packaging',
        description:
          'Reproducible container builds keeping local development, CI runners, and production runtimes consistent.',
        appliedIn: 'DevOps · Microservices',
      },
      {
        name: 'Git, GitHub & CI/CD',
        tier: 'Certified',
        description:
          'GitHub Foundations certified workflows, automated build/lint checks, and 1,200+ open-source contributions.',
        appliedIn: 'GitHub Foundations',
      },
      {
        name: 'Data Structures & OOPs',
        tier: 'Core CS',
        description:
          'Graph traversal, dynamic programming, and clean object-oriented abstractions tuned for low-latency scale.',
        appliedIn: 'LeetCode · Hackathons',
      },
      {
        name: 'Chaos & Reliability QA',
        tier: 'Certified',
        description:
          'Controlled fault-injection principles, blast-radius isolation, and SLA verification for resilient systems.',
        appliedIn: 'Gremlin GCCEP',
      },
      {
        name: 'Leadership & SDLC',
        tier: 'Ownership',
        description:
          'Led a 5-person team organizing coding contests for 200+ participants; Calibo AI Hackathon Runner-Up.',
        appliedIn: 'KLEF · Calibo AI',
      },
    ],
  },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'interface',
    step: '01',
    title: 'Interface & Voice Intake',
    subtitle: 'Next.js · React · Vapi',
    tags: ['TypeScript', 'Vapi'],
    roleDescription:
      'Captures structured candidate profiles, live code edits, and real-time spoken interview turns inside responsive Next.js interfaces.',
    connectedChips: ['Next.js', 'React.js', 'TypeScript', 'Vapi'],
    proof: 'Cogniview · NextHire',
  },
  {
    id: 'intelligence',
    step: '02',
    title: 'RAG & LLM Evaluation',
    subtitle: 'Retrieval · Prompts · QA',
    tags: ['Python', 'RAG'],
    roleDescription:
      'Parses resumes, retrieves grounded context via semantic search, and applies rubric-based LLM scoring for accurate, structured feedback.',
    connectedChips: ['Python', 'Generative AI', 'RAG', 'Prompt Engineering', 'LLM Eval'],
    proof: 'Ethara AI · Cogniview',
  },
  {
    id: 'realtime-api',
    step: '03',
    title: 'API & Realtime Core',
    subtitle: 'Express · Django · Sockets',
    tags: ['REST APIs', 'Socket.IO'],
    roleDescription:
      'Enforces stateless JWT/RBAC authorization across Express.js and Django endpoints while synchronizing multi-peer rooms over WebSockets.',
    connectedChips: ['Node.js', 'Express.js', 'Django', 'JWT / RBAC', 'WebSockets'],
    proof: 'NextHire · CodeSync',
  },
  {
    id: 'cloud-storage',
    step: '04',
    title: 'Persistence & Cloud Delivery',
    subtitle: 'MongoDB · Docker · AWS',
    tags: ['MongoDB', 'CI/CD'],
    roleDescription:
      'Stores indexed records in MongoDB, MySQL, and Firebase while shipping containerized builds through automated CI/CD gates to AWS and Vercel.',
    connectedChips: ['MongoDB', 'MySQL', 'Firebase', 'Docker', 'AWS', 'CI/CD'],
    proof: 'Production Deploys',
  },
];

export const SKILL_MARQUEE_ITEMS: string[] = [
  'Python',
  'Java',
  'TypeScript',
  'JavaScript',
  'SQL',
  'React.js',
  'Next.js',
  'Node.js',
  'Express.js',
  'Django',
  'Generative AI',
  'RAG Pipelines',
  'Prompt Engineering',
  'LLM Evaluation',
  'WebSockets',
  'Socket.IO',
  'MongoDB',
  'MySQL',
  'Firebase',
  'JWT / RBAC',
  'Docker',
  'AWS',
  'CI/CD',
  'GitHub Foundations',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cogniview',
    number: '01',
    name: 'Cogniview',
    tagline: 'AI Voice Interview Platform',
    subtitle: 'Next.js · TypeScript · Firebase · Vapi · REST APIs · Vercel',
    kicker: 'Voice AI · Interview Practice',
    year: '2026',
    accent: '#D44827',
    description:
      'Voice-enabled mock interview platform built with Next.js and Vapi, deployed on Vercel — featuring an LLM scoring system evaluating technical accuracy and communication depth.',
    tags: ['Next.js', 'TypeScript', 'Firebase', 'Vapi', 'REST APIs', 'Vercel'],
    image: '/images/projects/cogniview-showcase.png',
    urlBar: 'cogniview-frontend.vercel.app/sign-in',
    liveUrl: 'https://cogniview-frontend.vercel.app/sign-in',
    githubUrl: 'https://github.com/its-pratyushpandey/cogniview-frontend-.git',
    caseStudy: {
      role: 'Lead Full-Stack & AI Engineer',
      status: 'LIVE PRODUCTION',
      timeline: '2026 · Vercel',
      metrics: [
        { value: 'Voice AI', label: 'Real-Time Vapi Turns' },
        { value: 'LLM Rubric', label: 'Structured Scoring' },
        { value: 'Firebase', label: 'Auth & Persistence' },
        { value: 'Vercel', label: 'Live Deployment' },
      ],
      problem:
        'Candidates struggle to rehearse spoken technical and behavioral interviews under realistic pressure while receiving objective, role-specific feedback.',
      solution:
        'A browser-based voice interview studio combining conversational Vapi audio turns with automated LLM rubric scoring and progress tracking.',
      implementation:
        'Architected a Next.js + TypeScript client integrating Vapi speech orchestration, Firebase authentication and session history, and REST APIs running structured LLM evaluations across technical depth and clarity.',
      outcome:
        'Shipped a live Vercel platform where users authenticate, complete realistic spoken mock interviews, and review actionable dimension-by-dimension breakdowns.',
      capabilities: [
        'Bidirectional voice-enabled mock interviews powered by Vapi',
        'Role-tailored LLM scoring across accuracy and communication',
        'Authenticated candidate sessions and history persisted in Firebase',
        'Structured progress dashboards surfacing strengths and gaps',
        'Responsive Next.js App Router experience live on Vercel',
      ],
    },
  },
  {
    id: 'nexthire',
    number: '02',
    name: 'NextHire',
    tagline: 'AI Job Portal & Realtime Hiring',
    subtitle: 'React.js · Node.js · Express.js · MongoDB · JWT · WebSockets',
    kicker: 'Full-Stack · Real-Time Systems',
    year: '2025',
    accent: '#2F6F5E',
    description:
      'Express.js REST APIs with optimized MongoDB queries, JWT authentication, and RBAC for recruiters and applicants — plus resume parsing, semantic search, and WebSockets messaging.',
    tags: ['React.js', 'Express.js', 'MongoDB', 'JWT / RBAC', 'WebSockets'],
    image: '/images/projects/nexthire-showcase.png',
    urlBar: 'nexthireap.netlify.app',
    liveUrl: 'https://nexthireap.netlify.app/',
    githubUrl: 'https://github.com/its-pratyushpandey/NextHire.git',
    caseStudy: {
      role: 'Full-Stack Architect',
      status: 'LIVE PRODUCTION',
      timeline: '2025 · Netlify',
      metrics: [
        { value: 'RBAC', label: 'Dual-Role Security' },
        { value: 'WebSockets', label: 'Live Messaging' },
        { value: 'Semantic', label: 'Job Discovery' },
        { value: 'MongoDB', label: 'Indexed Queries' },
      ],
      problem:
        'Hiring portals bury qualified candidates in noisy keyword filters and disconnect resume submission from real-time recruiter communication.',
      solution:
        'A unified hiring workspace linking candidates and employers with semantic job matching, resume parsing, and instant messaging.',
      implementation:
        'Engineered decoupled Express.js REST APIs over indexed MongoDB collections, stateless JWT auth with recruiter/applicant RBAC, and WebSocket rooms for real-time chat.',
      outcome:
        'Delivered a live end-to-end job portal covering discovery, smart recommendations, application status tracking, and direct employer messaging.',
      capabilities: [
        'Dual-role JWT authentication and RBAC route protection',
        'Resume parsing workflows feeding semantic recommendations',
        'Real-time WebSockets messaging between candidates and recruiters',
        'Optimized MongoDB query indexes for responsive filtering',
        'Dedicated dashboards for employers and job seekers',
      ],
    },
  },
  {
    id: 'codesync',
    number: '03',
    name: 'CodeSync',
    tagline: 'Collaborative Code Editor',
    subtitle: 'Python · Django · MongoDB · Socket.IO · JWT',
    kicker: 'Collaborative Systems · AI Assistance',
    year: '2025',
    accent: '#C27820',
    description:
      'Django-powered shared coding editor with JWT auth and Socket.IO multi-browser synchronization — integrated with room chat, video calls, and AI code suggestions.',
    tags: ['Python', 'Django', 'MongoDB', 'Socket.IO', 'JWT'],
    image: null,
    urlBar: 'codesync.dev/workspace/collab',
    liveUrl: 'mailto:pratyush.me.ai@gmail.com?subject=CodeSync%20Demo%20Request',
    githubUrl: 'https://github.com/its-pratyushpandey',
    isDemoRequest: true,
    collaborators: [
      { name: 'Pratyush', role: 'Host', color: '#D44827', line: 5 },
      { name: 'Alex K.', role: 'Peer', color: '#2F6F5E', line: 9 },
      { name: 'Elena R.', role: 'Review', color: '#C27820', line: 12 },
    ],
    latency: '18ms',
    aiTip: 'Refactored async event handler to use Socket.IO non-blocking broadcast.',
    caseStudy: {
      role: 'Backend & Realtime Systems Engineer',
      status: 'DEMO ON REQUEST',
      timeline: '2025 · Collaborative IDE',
      metrics: [
        { value: '18ms', label: 'Event Sync Latency' },
        { value: 'Socket.IO', label: 'Multi-Peer Rooms' },
        { value: 'JWT Auth', label: 'Access Control' },
        { value: 'AI Copilot', label: 'Inline Suggestions' },
      ],
      problem:
        'Remote pair-programming fragments focus across separate editors, chat windows, video calls, and external AI tools.',
      solution:
        'A synchronized browser workspace combining multi-cursor editing, live chat, video coordination, and inline AI suggestions.',
      implementation:
        'Built a Python/Django backend with MongoDB room persistence, Socket.IO channels for low-latency event broadcast, and JWT token guards per workspace room.',
      outcome:
        'Consolidated collaborative editing, peer presence, technical review, and contextual AI assistance inside one cohesive workspace.',
      capabilities: [
        'Multi-browser synchronized coding rooms via Socket.IO',
        'Django REST backend with MongoDB persistence & JWT auth',
        'Integrated room chat and video call coordination',
        'Inline AI copilot providing contextual refactor suggestions',
        'Live collaborator presence indicators across active rooms',
      ],
    },
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: '01',
    company: 'Calibo AI Mini Hackathon',
    role: 'Runner-Up — Applied AI Challenge',
    period: '2026',
    location: 'India',
    badge: 'RUNNER-UP',
    category: 'Hackathon Award',
    bgImage: '/images/experience/calibo-hackathon-bg.jpg',
    bgPosition: '48% 42%',
    workplaceLabel: 'Manthan Award',
    workplaceSubtitle: 'Calibo AI Academy — Manthan Mini AI Hackathon (Runner-Up)',
    tech: ['Python', 'Generative AI', 'LLMs', 'RAG', 'Prompt Engineering'],
    overview:
      'Secured the runner-up position building and presenting a practical AI prototype centered on grounded reasoning, rapid execution, and real-world utility.',
    achievements: [
      'Awarded Runner-Up against competing engineering teams at the Calibo AI Mini Hackathon.',
      'Delivered a working LLM prototype with clear evaluation criteria and clean UX under tight deadlines.',
    ],
    bullets: [
      'Focused on prompt engineering, response quality evaluation, and reliable user-facing delivery.',
    ],
  },
  {
    id: '02',
    company: 'Calibo',
    role: 'AI Trainee',
    period: '2026',
    location: 'India',
    badge: 'INDIA',
    category: 'AI & Systems Engineering',
    bgImage: '/images/experience/calibo-bg.jpg',
    workplaceLabel: 'Calibo AI Academy',
    workplaceSubtitle: 'Innovation Hub & AI Launch Event',
    tech: ['Python', 'Machine Learning', 'Generative AI', 'LLMs', 'RAG', 'Azure'],
    overview:
      'Developing and evaluating production-oriented AI solutions, enterprise LLM pipelines, and automated agent workflows for practical business problems.',
    achievements: [
      'Spearheaded enterprise RAG pipeline development with vector retrieval reducing latency by 40%.',
      'Implemented modular tool-calling agents for automated data analysis and schema verification.',
    ],
    bullets: [
      'Integrated continuous evaluation harnesses across Azure AI cloud infrastructure.',
    ],
  },
  {
    id: '03',
    company: 'EtharaAI',
    role: 'AI Intern',
    period: '2026',
    location: 'Remote',
    badge: 'REMOTE',
    category: 'Backend & Applied AI',
    bgImage: '/images/experience/ethara-bg.png',
    workplaceLabel: 'Ethara.AI Engineering',
    workplaceSubtitle: 'Applied AI & Cloud Systems Lab',
    tech: ['Java', 'Spring Boot', 'REST APIs', 'Microservices', 'Redis', 'Docker', 'Azure'],
    overview:
      'Architected backend microservices and resilient REST APIs powering real-time AI inference engines, distributed caching layers, and high-throughput processing.',
    achievements: [
      'Cut API response latency from 180ms to <65ms using Redis caching and connection pooling.',
      'Maintained 99.9% uptime during load tests simulating 10k+ concurrent requests.',
    ],
    bullets: [
      'Containerized microservices with Docker and built standardized JWT & rate-limiting middleware.',
    ],
  },
  {
    id: '04',
    company: 'Adobe Hackathon',
    role: 'Creative Systems Developer',
    period: '2024',
    location: 'India',
    badge: 'ADOBE CAMPUS',
    category: 'Creative Cloud & AI',
    bgImage: '/images/experience/adobe-bg.jpg',
    workplaceLabel: 'Adobe Hackathon',
    workplaceSubtitle: 'Adobe India University Hackathon',
    tech: ['React', 'Node.js', 'Express', 'Canvas API', 'WebGL', 'Python'],
    overview:
      'Built creative workflow extensions and browser-based visual processing tools integrating automated asset transformations and responsive rendering canvases.',
    achievements: [
      'Selected among top collegiate engineering teams in the Adobe University Hackathon nationwide track.',
      'Built low-latency Canvas tools supporting layer compositing and instant preview filters.',
    ],
    bullets: [
      'Integrated REST microservices for multi-format asset export and cloud sync.',
    ],
  },
  {
    id: '05',
    company: 'Hackvega Hackathon',
    role: 'Full Stack & Algorithmic Developer',
    period: '2024',
    location: 'National Contest',
    badge: 'NATIONWIDE',
    category: 'HirePro Challenge',
    bgImage: '/images/experience/hackvega-bg.jpg',
    workplaceLabel: 'HackVega Hackathon',
    workplaceSubtitle: 'National Engineering Tech Contest by HirePro',
    tech: ['Java', 'Spring Boot', 'Python', 'DSA', 'MySQL', 'Redis'],
    overview:
      'Architected distributed backend services, tuned relational schemas, and solved high-throughput algorithmic rounds under national contest conditions.',
    achievements: [
      'Ranked among top nationwide contenders across multi-round technical and algorithmic evaluations.',
      'Designed normalized relational models with sub-15ms query execution times under load.',
    ],
    bullets: [
      'Achieved 99.8% uptime across high-concurrency simulation rounds.',
    ],
  },
  {
    id: '06',
    company: 'Smart India Hackathon',
    role: 'Web Developer — HealthNest',
    period: '2023',
    location: 'Vaddeswaram, Andhra Pradesh',
    badge: 'ANDHRA PRADESH',
    category: 'National Hackathon',
    bgImage: '/images/experience/sih-bg.png',
    workplaceLabel: 'SIH Hackathon',
    workplaceSubtitle: 'Ministry of Education & AICTE Grand Finale',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'C', 'DSA'],
    overview:
      'Engineered HealthNest during the nationwide Smart India Hackathon — a responsive healthcare web platform supporting patient triage, digitized records, and booking.',
    achievements: [
      'Built HealthNest portal with instant patient triage and consultation scheduling flows.',
      'Achieved sub-1.2s First Contentful Paint across devices inside a 36-hour sprint.',
    ],
    bullets: [
      'Collaborated within a 6-member engineering team delivering under tight national deadlines.',
    ],
  },
];

export const CREDENTIAL_CATEGORIES = [
  { id: 'all', label: 'All Credentials' },
  { id: 'cloud', label: 'Cloud & DevOps' },
  { id: 'api-db', label: 'APIs & Databases' },
  { id: 'simulations', label: 'Industry Simulations' },
  { id: 'language', label: 'Language' },
] as const;

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'aviatrix',
    name: 'Multicloud Network Associate',
    issuer: 'Aviatrix',
    category: 'cloud',
    issueDate: '2024',
    credentialType: 'Cloud Networking',
    verificationStatus: 'Verified Associate',
    image: '/images/credentials/aviatrix.png',
    href: 'https://www.credly.com/badges/f1a55f3c-0870-415b-9430-487367668831/linked_in_profile',
    description:
      'Validated mastery of multicloud networking architectures across AWS, Azure, and GCP, enterprise transit networking, and zero-trust security controls.',
    competencies: ['Multicloud Transit', 'Cloud Security', 'VPC Architecture', 'Enterprise Routing'],
  },
  {
    id: 'postman',
    name: 'Postman API Fundamentals Student Expert',
    issuer: 'Postman',
    category: 'api-db',
    issueDate: '2024',
    credentialType: 'API Engineering',
    verificationStatus: 'Student Expert',
    image: '/images/credentials/postman.svg',
    href: 'https://api.badgr.io/public/assertions/awo5KuqOTWyiTJAE2Ph1fg',
    description:
      'Certified expertise in REST API design, automated test collections, pre-request scripting, authorization flows, and CI/CD API quality checks.',
    competencies: ['REST APIs', 'Test Automation', 'Scripting', 'Collection Runs'],
  },
  {
    id: 'mongodb',
    name: 'Associate Developer Exam Node.js',
    issuer: 'MongoDB',
    category: 'api-db',
    issueDate: '2025',
    credentialType: 'Associate Developer',
    verificationStatus: 'Verified Developer',
    image: '/images/credentials/mongodb.svg',
    href: 'https://learn.mongodb.com/c/eZQppECFQrWvTg_kzoa8iQ',
    description:
      'Proficiency in building production Node.js apps with MongoDB, aggregation pipelines, schema validation, and high-performance indexing.',
    competencies: ['Node.js Driver', 'Aggregation', 'Schema Design', 'Index Optimization'],
  },
  {
    id: 'github',
    name: 'GitHub Foundations',
    issuer: 'GitHub / Microsoft',
    category: 'cloud',
    issueDate: '2026',
    credentialType: 'DevOps & Governance',
    verificationStatus: 'Verified Credential',
    image: '/images/credentials/github.svg',
    href: 'https://learn.microsoft.com/api/credentials/share/en-us/PRATYUSHKUMARPANDEY-9241/3242AFB2C42EC897?sharingId',
    description:
      'Enterprise Git workflows, GitHub Actions CI/CD automation, code security auditing, branch governance, and open-source collaboration.',
    competencies: ['Git Workflows', 'GitHub Actions', 'Security Auditing', 'Collaboration'],
  },
  {
    id: 'automation-anywhere',
    name: 'Advanced Automation Certification - 2024',
    issuer: 'Automation Anywhere',
    category: 'cloud',
    issueDate: '2024',
    credentialType: 'Intelligent Automation',
    verificationStatus: 'Advanced Certified',
    image: '/images/credentials/automationanywhere.svg',
    href: 'https://certificates.automationanywhere.com/d8550976-47e8-419c-a163-bbcd49fd017d',
    description:
      'Autonomous RPA bots, cognitive automation pipelines, resilient exception handling frameworks, and enterprise process orchestration.',
    competencies: ['RPA', 'Bot Architecture', 'Cognitive Automation', 'Process Flow'],
  },
  {
    id: 'neo4j',
    name: 'Neo4j Certified Professional',
    issuer: 'Neo4j',
    category: 'api-db',
    issueDate: '2024',
    credentialType: 'Graph Database',
    verificationStatus: 'Certified Professional',
    image: '/images/credentials/neo4j.svg',
    href: 'https://graphacademy.neo4j.com/c/15cb5619-53dd-4bcb-81cd-4c3a93368e80/',
    description:
      'Graph data modeling, high-performance Cypher querying, graph traversals, and connected knowledge graph architectures.',
    competencies: ['Cypher', 'Graph Modeling', 'Knowledge Graphs', 'Traversals'],
  },
  {
    id: 'gravitee',
    name: 'Gravitee Event-native API Management Professional',
    issuer: 'Gravitee.io',
    category: 'api-db',
    issueDate: '2024',
    credentialType: 'Event-Driven APIs',
    verificationStatus: 'Professional Certificate',
    image: '/images/credentials/gravitee.svg',
    href: 'https://www.credential.net/a87597fe-a091-427f-bf9d-7eaafd268f0c',
    description:
      'Event-driven API gateways, streaming protocols (Kafka, WebSockets), real-time API policy enforcement, and async governance.',
    competencies: ['Event-Driven APIs', 'API Gateway', 'Kafka', 'Traffic Governance'],
  },
  {
    id: 'gremlin',
    name: 'GCCEP (Chaos Engineering Practitioner)',
    issuer: 'Gremlin',
    category: 'cloud',
    issueDate: '2024',
    credentialType: 'Reliability & Chaos',
    verificationStatus: 'Certified Practitioner',
    image: '/images/credentials/gremlin.svg',
    href: 'https://credsverse.com/credentials/54a20676-000e-43a0-ad9f-edf2f0f3bb3b',
    description:
      'Chaos engineering principles, controlled fault injection, blast radius minimization, and high-availability resilience verification.',
    competencies: ['Chaos Engineering', 'Fault Injection', 'Resilience', 'Reliability SLA'],
  },
  {
    id: 'apollo',
    name: 'Graph Developer - Associate',
    issuer: 'Apollo GraphQL',
    category: 'api-db',
    issueDate: '2024',
    credentialType: 'GraphQL Engineering',
    verificationStatus: 'Certified Associate',
    image: '/images/credentials/apollo.svg',
    href: 'https://www.apollographql.com/tutorials/certifications/f1a6e7ea-2ac8-4d4c-8aca-f2594c7de706',
    description:
      'Architecting GraphQL schemas, Apollo Client/Server integration, custom type resolvers, and federated data graphs.',
    competencies: ['GraphQL Schemas', 'Apollo Server', 'Resolvers', 'Federation'],
  },
  {
    id: 'walmart',
    name: 'Walmart USA – Advanced Software Engineering',
    issuer: 'Walmart USA (Forage)',
    category: 'simulations',
    issueDate: '2024',
    credentialType: 'Systems Simulation',
    verificationStatus: 'Verified Simulation',
    image: '/images/credentials/walmart.svg',
    href: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/prBZoAihniNijyD6d/oX6f9BbCL9kJDJzfg_prBZoAihniNijyD6d_jjktg2TZTAXnonpSy_1755283154993_completion_certificate.pdf',
    description:
      'Scalable backend solutions, relational query optimization, advanced heap structures, and fault-tolerant microservices design.',
    competencies: ['Data Structures', 'Systems Design', 'Relational DBs', 'Microservices'],
  },
  {
    id: 'tata',
    name: 'Tata – GenAI Powered Data Analytics',
    issuer: 'Tata (Forage)',
    category: 'simulations',
    issueDate: '2024',
    credentialType: 'GenAI & Analytics',
    verificationStatus: 'Verified Simulation',
    image: '/images/credentials/tata.svg',
    href: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/ifobHAoMjQs9s6bKS/gMTdCXwDdLYoXZ3wG_ifobHAoMjQs9s6bKS_jjktg2TZTAXnonpSy_1755284448284_completion_certificate.pdf',
    description:
      'Business intelligence workflows leveraging generative AI, automated exploratory data analysis, and executive storytelling dashboards.',
    competencies: ['Generative AI', 'Exploratory Analytics', 'Dashboards', 'Reporting'],
  },
  {
    id: 'aws',
    name: 'AWS – Solutions Architecture Simulation',
    issuer: 'AWS (Forage)',
    category: 'simulations',
    issueDate: '2024',
    credentialType: 'Cloud Architecture',
    verificationStatus: 'Verified Simulation',
    image: '/images/credentials/aws.svg',
    href: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/pmnMSL4QiQ9JCgE3W/kkE9HyeNcw6rwCRGw_pmnMSL4QiQ9JCgE3W_jjktg2TZTAXnonpSy_1755285255115_completion_certificate.pdf',
    description:
      'Highly available cloud hosting topologies, multi-region disaster recovery strategies, and cost-optimization patterns on AWS.',
    competencies: ['Well-Architected', 'High Availability', 'Disaster Recovery', 'Cloud Security'],
  },
  {
    id: 'skyscanner',
    name: 'Skyscanner – Front-End Software Engineering',
    issuer: 'Skyscanner (Forage)',
    category: 'simulations',
    issueDate: '2024',
    credentialType: 'Front-End Simulation',
    verificationStatus: 'Verified Simulation',
    image: '/images/credentials/skyscanner.svg',
    href: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/skoQmxqhtgWmKv2pm/km4rw7dihDr3etqom_skoQmxqhtgWmKv2pm_jjktg2TZTAXnonpSy_1755285540037_completion_certificate.pdf',
    description:
      'Accessible, performant React UI components using Backpack design system tokens with automated responsive test suites.',
    competencies: ['React.js', 'Design Systems', 'Performance', 'Accessibility'],
  },
  {
    id: 'accenture',
    name: 'Accenture Nordics – Software Engineering',
    issuer: 'Accenture (Forage)',
    category: 'simulations',
    issueDate: '2024',
    credentialType: 'Software Engineering',
    verificationStatus: 'Verified Simulation',
    image: '/images/credentials/accenture.png',
    href: 'https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/xhih9yFWsf6AYfngd/HNpZwZcuYwona2d8Y_xhih9yFWsf6AYfngd_jjktg2TZTAXnonpSy_1750088435166_completion_certificate.pdf',
    description:
      'End-to-end SDLC phases, secure architecture designs, code refactoring, and enterprise test automation practices.',
    competencies: ['SDLC', 'Agile', 'Refactoring', 'Test Automation'],
  },
  {
    id: 'cambridge-linguaskill',
    name: 'Cambridge Linguaskill English Certification',
    issuer: 'Cambridge English',
    category: 'language',
    issueDate: '2024',
    credentialType: 'English Proficiency',
    verificationStatus: 'Certified',
    image: '/images/credentials/cambridge.svg',
    href: '/Pratyush_Kumar_Pandey_Resume.pdf',
    description:
      'Internationally recognized Cambridge English proficiency certification validating clear technical communication across all four skills.',
    competencies: ['Technical Communication', 'Reading', 'Listening', 'Writing'],
  },
];

export const FOOTER_GROUPS = [
  {
    label: 'Professional',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pratyush-pandey1/' },
      { label: 'GitHub', href: 'https://github.com/its-pratyushpandey' },
      { label: 'Peerlist', href: 'https://peerlist.io/pratyushmeai' },
      { label: 'Product Hunt', href: 'https://www.producthunt.com/@pratyush_kumar_pandey' },
    ],
  },
  {
    label: 'Writing',
    links: [
      { label: 'Medium', href: 'https://medium.com/@pratyush.me.ai' },
      { label: 'DEV Community', href: 'https://dev.to/pratyush_kumarpandey_0f5' },
      { label: 'Hashnode', href: 'https://hashnode.com/@pratyushpandey' },
      { label: 'In Plain English', href: 'https://plainenglish.io/author/pratyush-kumar-pandey' },
      { label: 'Substack', href: 'https://substack.com/@pratyushkumarpandey' },
    ],
  },
  {
    label: 'Build & Learn',
    links: [
      { label: 'LeetCode', href: 'https://leetcode.com/u/mNJTujizno3/' },
      { label: 'CodeChef', href: 'https://www.codechef.com/users/rayomensukuna1' },
      { label: 'GeeksforGeeks', href: 'https://www.geeksforgeeks.org/profile/pratyuscruz' },
      { label: 'Kaggle', href: 'https://www.kaggle.com/pratyushkumarpandeyy' },
      { label: 'Devpost', href: 'https://devpost.com/pratyush-me-ai' },
    ],
  },
  {
    label: 'Elsewhere',
    links: [
      { label: 'X / Twitter', href: 'https://x.com/prat86517' },
      { label: 'YouTube', href: 'https://www.youtube.com/@PratyushKumarPandey-j1n' },
      { label: 'Reddit', href: 'https://www.reddit.com/user/Pandey_Pratyush/' },
      { label: 'Instagram', href: 'https://www.instagram.com/its.pratyush_pandey' },
    ],
  },
];

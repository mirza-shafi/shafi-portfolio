export interface ResumeVariant {
  id: string;
  label: string;
  role: string;
  filename: string;
  url: string;
  available: boolean;
  isDefault?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  current?: boolean;
  website?: string;
  responsibilities: string[];
  stack: string[];
}

export interface ProjectCaseStudy {
  overview: string;
  problem: string;
  solution: string;
  contributions: string[];
  architectureSummary: string;
  architectureNodes?: { layer: string; items: string[] }[];
  implementationDetails: string[];
  challenges: { title: string; detail: string }[];
  verifiedResults: string[];
  futureImprovements: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  projectType: string;
  shortDesc: string;
  achievements: string[];
  tags: string[];
  image: string | null;
  imageAlt: string;
  videoUrl?: string | null;
  githubUrl?: string | null;
  demoUrl?: string | null;
  featured: boolean;
  isFlagship?: boolean;
  hasCaseStudy: boolean;
  caseStudy?: ProjectCaseStudy;
}

export const siteConfig = {
  siteUrl: 'https://mirzashafi.com',
  name: 'Mirza Md. Shafi Uddin',
  shortName: 'Mirza Shafi',
  primaryTitle: 'AI & Software Engineer',
  specialties: [
    'Generative AI',
    'Agentic Systems',
    'Backend Engineering',
    'Software Architecture',
  ],
  headline: 'Building Intelligent Systems and Scalable Software Products',
  heroDescription:
    'I develop production AI applications, intelligent agents, scalable backend systems, and real-world software products. My work combines Generative AI, software engineering, and automation to solve complex business problems.',
  location: 'Dhaka, Bangladesh',
  email: 'mirza.md.shafi.uddin@gmail.com',
  githubUrl: 'https://github.com/mirza-shafi',
  linkedinUrl: 'https://www.linkedin.com/in/mirza-shafi/',
  nairoChatUrl: 'https://nairochat.com/',
  whatsappUrl: 'https://wa.me/8801938820835',
  profileImage:
    'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20picture/shafi_formal_picture.jpg',
  seo: {
    defaultTitle: 'Mirza Md. Shafi Uddin | AI & Software Engineer',
    defaultDescription:
      'AI and Software Engineer specializing in Generative AI, RAG, AI agents, Python backend development, and scalable SaaS applications. Founder of NairoChat.',
    ogImage: '/images/nairochat-showcase.jpg',
  },
  // Configurable employment availability — update here without editing templates
  availability: {
    active: true,
    statusLabel: 'Open to Engineering Roles',
    detail:
      'Open to full-time AI Engineer, LLM Engineer, Python Backend, and Software Engineering roles (Remote or Dhaka).',
    targetRoles: [
      'AI Engineer',
      'Generative AI / LLM Engineer',
      'Python Backend Developer',
      'Software Engineer',
      'Full-Stack Developer',
      'Data Engineer',
    ],
  },
  resumes: [
    {
      id: 'default',
      label: 'General AI & Software Engineer CV',
      role: 'Primary Verified Resume',
      filename: 'Mirza_Shafi_Uddin_Resume.pdf',
      url: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/cv/Mirza_Md_Shafi_Uddin_AI_Engineer_CV.pdf',
      available: true,
      isDefault: true,
    },
    {
      id: 'ai-engineer',
      label: 'AI Engineer Resume',
      role: 'Generative AI, RAG & Agentic Systems',
      filename: 'Mirza_Shafi_Uddin_AI_Engineer_Resume.pdf',
      url: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/cv/Mirza_Md_Shafi_Uddin_AI_Engineer_CV.pdf',
      available: false,
    },
    {
      id: 'python-backend',
      label: 'Python Backend Developer Resume',
      role: 'FastAPI, Microservices & Distributed APIs',
      filename: 'Mirza_Shafi_Uddin_Backend_Resume.pdf',
      url: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/cv/Mirza_Md_Shafi_Uddin_AI_Engineer_CV.pdf',
      available: false,
    },
    {
      id: 'software-engineer',
      label: 'Software Engineer Resume',
      role: 'Product Architecture & Systems Engineering',
      filename: 'Mirza_Shafi_Uddin_SWE_Resume.pdf',
      url: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/cv/Mirza_Md_Shafi_Uddin_AI_Engineer_CV.pdf',
      available: false,
    },
    {
      id: 'full-stack',
      label: 'Full-Stack Developer Resume',
      role: 'React, TypeScript, Node.js & FastAPI',
      filename: 'Mirza_Shafi_Uddin_FullStack_Resume.pdf',
      url: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/cv/Mirza_Md_Shafi_Uddin_AI_Engineer_CV.pdf',
      available: false,
    },
    {
      id: 'data-engineer',
      label: 'Data Engineer Resume',
      role: 'Data Pipelines, Vector Search & SQL',
      filename: 'Mirza_Shafi_Uddin_Data_Engineer_Resume.pdf',
      url: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/cv/Mirza_Md_Shafi_Uddin_AI_Engineer_CV.pdf',
      available: false,
    },
  ] as ResumeVariant[],
};

export const heroAchievements = [
  { value: '13+', label: 'Microservices Built' },
  { value: '5+', label: 'AI Agents Developed' },
  { value: '5th', label: 'Rank in AI Engineering Bootcamp' },
];

export const aboutContent = {
  paragraphs: [
    'I am an AI and Software Engineer specializing in Generative AI, agentic systems, backend engineering, and scalable software development.',
    'My professional experience includes building production RAG systems, autonomous AI agents, real-time communication platforms, and business automation solutions.',
    'I am also the founder and developer of NairoChat, a multi-tenant AI-powered sales and customer support automation platform built using a microservices architecture.',
    "I hold a Bachelor's degree in Computer Science from BRAC University and am currently pursuing a Professional Master's in Artificial Intelligence and Data Engineering at the University of Dhaka.",
    'I am passionate about solving real-world problems through reliable, scalable, secure, and intelligent software systems.',
  ],
  focusAreas: [
    {
      title: 'Generative AI and RAG Systems',
      detail: 'Hybrid retrieval, cross-encoder reranking, grounded generation, and evaluation pipelines.',
    },
    {
      title: 'AI Agents and Workflow Automation',
      detail: 'Stateful multi-step agents, tool calling, human handoff, and event-driven business workflows.',
    },
    {
      title: 'Backend and API Engineering',
      detail: 'FastAPI, Node.js, gRPC, REST, WebSockets, PostgreSQL, Redis, and async task processing.',
    },
    {
      title: 'Scalable Software Architecture',
      detail: 'Multi-tenant SaaS design, microservices boundaries, RBAC, and Dockerized deployments.',
    },
    {
      title: 'Full-Stack Product Development',
      detail: 'End-to-end engineering with React, TypeScript, and clean, maintainable UI systems.',
    },
  ],
};

export const experiences: ExperienceItem[] = [
  {
    id: 'autofy-solution',
    company: 'Autofy Solution',
    role: 'AI Engineer & Backend Developer',
    duration: 'June 2026 – Present',
    location: 'Dhaka, Bangladesh',
    current: true,
    responsibilities: [
      'Designed and deployed a production RAG chatbot using hybrid search to retrieve relevant business knowledge and reduce hallucinations.',
      'Integrated an n8n-powered AI agent fallback to handle customer queries when human agents were unavailable.',
      'Developed automated Facebook lead capture workflows.',
      'Integrated WhatsApp and Messenger communication workflows with CRM systems.',
      'Reduced customer response times from hours to seconds through automated workflows.',
      'Developed AI-powered solutions for real-world business requirements.',
    ],
    stack: ['Python', 'FastAPI', 'RAG', 'n8n', 'LLMs', 'CRM Integration', 'Meta APIs'],
  },
  {
    id: 'mevrik',
    company: 'Mevrik',
    role: 'AI Agent & LLM Intern',
    duration: 'December 2025 – February 2026',
    location: 'Dhaka, Bangladesh',
    responsibilities: [
      'Developed and deployed more than five AI agents for customer experience automation.',
      'Implemented stateful workflows, tool calling, and multi-step task orchestration.',
      'Optimized LLM prompts to improve response quality.',
      'Improved grounding and prompt efficiency to reduce hallucination rates and API token usage (internal evaluation).',
      'Developed real-time voice agents using Twilio and WebSockets.',
    ],
    stack: ['Python', 'LLMs', 'AI Agents', 'LangChain', 'LangGraph', 'Twilio', 'WebSockets'],
  },
];

export const nairoChatData = {
  name: 'NairoChat',
  subtitle: 'AI-Powered Omnichannel CRM & Sales Automation SaaS',
  role: 'Founder & Developer',
  company: 'NairoBD Technology',
  status: 'Pre-launch',
  projectType: 'Commercial SaaS · Proprietary Software',
  website: 'https://nairochat.com/',
  screenshot: '/images/nairochat-showcase.jpg',
  screenshotAlt:
    'NairoChat Omnichannel Inbox & Customer Engagement Platform interface showing unified multi-channel conversations across Instagram, Facebook, and WhatsApp alongside customer panel, orders, notes, and history sync.',
  summary:
    'NairoChat is a multi-tenant SaaS platform designed to help e-commerce and social commerce businesses manage customer conversations, automate sales and support workflows, and provide intelligent AI-powered responses across multiple communication channels.',
  extendedSummary:
    'The platform combines omnichannel messaging, configurable AI agents, business workflow automation, CRM, and commerce integrations within a unified system.',
  technologies: [
    'Python',
    'FastAPI',
    'React',
    'TypeScript',
    'PostgreSQL',
    'Redis',
    'gRPC',
    'Docker',
    'Cloudflare R2',
    'Generative AI',
  ],
  architectureHighlights: [
    '13+ independently organized microservices',
    'Multi-tenant application architecture with strict tenant isolation',
    'Python & FastAPI backend services with gRPC inter-service communication and REST APIs',
    'PostgreSQL primary storage, Redis caching/sessions, and Cloudflare R2 object storage',
    'React & TypeScript frontend with real-time conversation updates',
    'Webhook-driven messaging pipelines with Docker containerization & CI/CD across dev/staging/prod',
  ],
  aiImplemented: [
    'Configurable AI sales and support agents with business-specific prompt controls',
    'Retrieval-Augmented Generation (RAG) with knowledge base integration',
    'Context-aware grounded response generation to reduce hallucinations',
    'AI-powered product recommendations and intelligent customer query handling',
    'AI-powered comment moderation and seamless human agent handoff',
  ],
  aiPlanned: [
    'Automated multi-turn voice channel support and advanced proactive campaign optimization',
    'Expanded cross-tenant evaluation dashboards for custom agent benchmarking',
  ],
  omnichannelChannels: [
    { name: 'Facebook Messenger', status: 'Implemented' },
    { name: 'Instagram DM & Comments', status: 'Implemented' },
    { name: 'WhatsApp Business Cloud API', status: 'Implemented' },
    { name: 'Website Live Chat Widget', status: 'In Roadmap' },
  ],
  omnichannelFeatures: [
    'Unified inbox with real-time messaging and conversation history sync',
    'Seamless collaboration between human agents and AI replies',
    'Customer profiles, tags, internal notes, quick replies, and media/attachment handling',
    'Self-serve channel connection management and webhook lifecycle handling',
  ],
  automationFeatures: [
    'Visual drag-and-drop Flow Builder with node-based workflow configuration',
    'Automated messaging, comment-triggered automation, and event-based triggers',
    'Reusable workflow templates, dynamic variables, conditional logic, and lead automation',
  ],
  commerceFeatures: [
    'Built-in CRM with customer profiles, conversation history, and order tracking',
    'Product catalog integration powering AI-based product recommendations',
    'Meta Lead Ads integration for instant lead capture',
    'Local courier integrations: Pathao, Steadfast, and RedX order/shipment tracking',
  ],
  securityFeatures: [
    'Strict multi-tenant data isolation and Role-Based Access Control (RBAC)',
    'Encrypted channel token storage and secure credential management',
    'Super Admin control plane protected by Cloudflare Access SSO',
    'Append-only audit logs, API authorization, and cryptographic webhook validation',
    'Compliant data deletion and channel deauthorization workflows',
  ],
  architectureLayers: [
    {
      title: 'Channels & Clients',
      items: ['Facebook Messenger', 'Instagram', 'WhatsApp Cloud API', 'React + TS Web App'],
    },
    {
      title: 'Edge & Ingress',
      items: ['Cloudflare Edge / Access SSO', 'API Gateway & Webhook Ingress', 'Signature Validation'],
    },
    {
      title: 'Core Microservices (13+ FastAPI / gRPC)',
      items: [
        'Auth & Tenant RBAC',
        'Messaging & Unified Inbox',
        'AI Agent & RAG Service',
        'Flow Automation Engine',
        'CRM, Catalog & Courier Integrations',
      ],
    },
    {
      title: 'Data & Infrastructure',
      items: ['PostgreSQL (Multi-Tenant)', 'Redis (Cache / PubSub / Locks)', 'Cloudflare R2 (Media)', 'Docker & CI/CD'],
    },
  ],
  challenges: [
    {
      title: 'Multi-Tenant Isolation & Security',
      detail:
        'Enforcing strict tenant scoping across 13+ microservices, database queries, Redis keys, and encrypted channel credentials so no customer conversation or token can ever cross tenant boundaries.',
    },
    {
      title: 'Real-Time Omnichannel Messaging & Webhook Reliability',
      detail:
        'Handling bursty Meta/WhatsApp webhooks with idempotent deduplication, signature verification, media ingestion to Cloudflare R2, and low-latency delivery to the React unified inbox.',
    },
    {
      title: 'Inter-Service Communication at Scale',
      detail:
        'Designing clean gRPC contracts between messaging, AI orchestration, CRM, and automation services while keeping REST APIs ergonomic for the frontend.',
    },
    {
      title: 'Grounded AI Responses & Human Handoff',
      detail:
        'Constraining AI sales and support agents to each business’s verified knowledge base and product catalog, while detecting low-confidence or sensitive queries for clean escalation to human agents.',
    },
    {
      title: 'Deterministic Visual Workflow Execution',
      detail:
        'Executing node-based flows with dynamic variables, conditional branching, and comment triggers without blocking real-time message ingestion.',
    },
  ],
  lessonsLearned: [
    'Clear service boundaries and shared gRPC schemas pay off early when a solo founder/lead engineer maintains 13+ services.',
    'Treating webhook deduplication, retry safety, and audit logging as first-class primitives prevents subtle production bugs in social commerce.',
    'Combining deterministic workflow automation with grounded RAG agents gives businesses far more reliability than pure open-ended LLM prompts.',
  ],
};

export const projects: ProjectItem[] = [
  {
    slug: 'nairochat',
    title: 'NairoChat',
    subtitle: 'AI-Powered Omnichannel CRM & Sales Automation SaaS',
    category: 'Flagship SaaS',
    projectType: 'Commercial SaaS · Proprietary Software',
    shortDesc:
      'Multi-tenant omnichannel CRM and AI sales automation SaaS built with 13+ Python/FastAPI microservices, gRPC, PostgreSQL, Redis, React, and grounded RAG agents across Facebook, Instagram, and WhatsApp.',
    achievements: [
      'Architected 13+ microservices with gRPC, multi-tenant isolation, and RBAC',
      'Unified Messenger, Instagram, and WhatsApp inbox with visual Flow Builder & RAG agents',
      'Integrated Meta Lead Ads plus Pathao, Steadfast, and RedX courier tracking',
    ],
    tags: ['Python', 'FastAPI', 'gRPC', 'React', 'TypeScript', 'PostgreSQL', 'Redis', 'Docker', 'RAG'],
    image: '/images/nairochat-showcase.jpg',
    imageAlt: 'NairoChat omnichannel inbox and customer engagement platform screenshot',
    githubUrl: null,
    demoUrl: 'https://nairochat.com/',
    featured: true,
    isFlagship: true,
    hasCaseStudy: true,
  },
  {
    slug: 'askmydocs',
    title: 'AskMyDocs',
    subtitle: 'Production Hybrid-Search RAG System with Source Citations',
    category: 'Generative AI & RAG',
    projectType: 'Open-Source Engineering Project',
    shortDesc:
      'A document question-answering system using hybrid retrieval (pgvector dense search + PostgreSQL full-text/BM25 fusion), cross-encoder reranking, and grounded answer generation with enforced source citations.',
    achievements: [
      'Hybrid retrieval fusing pgvector semantic search with keyword search via Reciprocal Rank Fusion',
      'Cross-encoder reranking stage to surface high-precision context chunks before generation',
      'Automated Ragas evaluation pipeline in CI to catch retrieval and faithfulness regressions',
    ],
    tags: ['Python', 'FastAPI', 'RAG', 'pgvector', 'Hybrid Search', 'Cross-Encoder', 'Ragas', 'Docker'],
    image: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20picture/askmydocs.png',
    imageAlt: 'AskMyDocs hybrid RAG document Q&A interface with cited answers',
    videoUrl: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20video/askmydocs.mp4',
    githubUrl: 'https://github.com/mirza-shafi/AskMyDocs',
    demoUrl: 'https://askmydocs.mirzashafi.com/',
    featured: true,
    hasCaseStudy: true,
    caseStudy: {
      overview:
        'AskMyDocs is a production-oriented Retrieval-Augmented Generation (RAG) system built to answer complex questions over uploaded documents with verifiable source citations and reproducible quality checks.',
      problem:
        'Naive vector-only RAG pipelines frequently miss exact domain terms, acronyms, and identifiers while pulling loosely related chunks that cause LLMs to hallucinate.',
      solution:
        'Designed a multi-stage retrieval pipeline combining semantic vector search in PostgreSQL (pgvector) with lexical keyword retrieval fused via Reciprocal Rank Fusion (RRF), followed by cross-encoder reranking and citation-enforced LLM generation.',
      contributions: [
        'Engineered document ingestion with semantic and parent-child chunking strategies.',
        'Implemented hybrid search (pgvector dense embeddings + PostgreSQL full-text search) fused via Reciprocal Rank Fusion.',
        'Added local BAAI/bge-small-en-v1.5 embeddings and a cross-encoder reranker to improve top-k context relevance.',
        'Built a FastAPI backend, Docker deployment setup, and a Ragas evaluation suite integrated into CI.',
      ],
      architectureSummary:
        'Documents are parsed, split with parent-child chunking, embedded locally, and indexed in PostgreSQL with pgvector. At query time, dense + keyword candidates are fused with RRF, reranked by a cross-encoder, and passed to Groq Llama-3.3-70B for grounded, citation-backed synthesis.',
      architectureNodes: [
        { layer: 'Ingestion', items: ['PDF/Doc Parser', 'Parent-Child Chunker', 'BAAI/bge-small-en-v1.5'] },
        { layer: 'Storage & Index', items: ['PostgreSQL', 'pgvector (Dense)', 'Full-Text / BM25 (Lexical)'] },
        { layer: 'Retrieval & Generation', items: ['Reciprocal Rank Fusion', 'Cross-Encoder Reranker', 'Groq Llama-3.3-70B'] },
        { layer: 'Quality Gate', items: ['Ragas Evaluation', 'Faithfulness & Context Checks', 'Dockerized FastAPI'] },
      ],
      implementationDetails: [
        'Verified vector store: PostgreSQL with pgvector (unifying relational metadata, full-text search, and vector embeddings in a single store).',
        'Parent-child chunking indexes concise child chunks for sharp retrieval while supplying richer parent context to the generator.',
        'Prompt templates enforce inline citations and explicit refusal when retrieved context does not support an answer.',
      ],
      challenges: [
        {
          title: 'Balancing Retrieval Recall and Latency',
          detail:
            'Running cross-encoder reranking over too many candidates hurts latency; tuning candidate pool sizes before reranking kept responses fast while preserving precision.',
        },
        {
          title: 'Preventing Silent Quality Regressions',
          detail:
            'Chunking or prompt tweaks can subtly degrade retrieval. Wiring Ragas metrics into CI provided a repeatable regression check before deployment.',
        },
      ],
      verifiedResults: [
        'Deployed live at askmydocs.mirzashafi.com with containerized FastAPI backend.',
        'Evaluated retrieval faithfulness, answer relevance, context precision, and recall via Ragas in CI.',
      ],
      futureImprovements: [
        'Add multi-document comparison views and table-aware PDF extraction.',
        'Publish a public benchmark report comparing hybrid + reranked vs dense-only retrieval on a fixed test set.',
      ],
    },
  },
  {
    slug: 'hospital-management-portal',
    title: 'Hospital Management Portal',
    subtitle: 'Full-Stack Healthcare Platform with RBAC, Real-Time Messaging & RAG Assistant',
    category: 'Full-Stack & AI',
    projectType: 'Full-Stack Application',
    shortDesc:
      'A full-stack hospital management application integrating multi-role portals (admin, doctor, patient), JWT authentication, real-time communication, and an intelligent RAG assistant grounded in live hospital data.',
    achievements: [
      'Built multi-role MERN architecture with JWT auth, RBAC, and Socket.io real-time updates',
      'Integrated a live-data RAG assistant using Hugging Face MiniLM embeddings and parent-child retrieval',
      'Containerized full-stack deployment with live demo and analytics dashboard',
    ],
    tags: ['MongoDB', 'Express.js', 'React', 'Node.js', 'Socket.io', 'JWT', 'Hugging Face', 'RAG', 'Docker'],
    image: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20picture/hmp_website.png',
    imageAlt: 'Hospital Management Portal dashboard and role-based healthcare interface',
    videoUrl: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20video/hmp_website.mp4',
    githubUrl: 'https://github.com/mirza-shafi/Hospital_Management_Portal',
    demoUrl: 'https://hmp.mirzashafi.com/',
    featured: true,
    hasCaseStudy: true,
    caseStudy: {
      overview:
        'HealingWave Hospital Management Portal is a full-stack web application that unifies hospital operations—appointments, doctor schedules, blood bank inventory, pharmacy stock, ward/cabin booking, and billing—with a live-data RAG patient assistant.',
      problem:
        'Hospital operations often fragment across disconnected spreadsheets and static portals, forcing patients and staff to manually search across departments for doctor availability, blood stock, or medicine inventory.',
      solution:
        'Built a unified MERN application with strict role-based portals for admins, doctors, and patients, real-time Socket.io messaging, and an embedded RAG assistant that automatically re-indexes live hospital records.',
      contributions: [
        'Designed MongoDB schemas and RESTful Express.js APIs with JWT authentication and role-based access control.',
        'Implemented real-time notifications and messaging via Socket.io.',
        'Built the patient-facing RAG chatbot using Hugging Face MiniLM embeddings, MongoDB Atlas Vector Search, parent-child retrieval, and Llama-3.1 with rule-based fallback.',
        'Developed responsive React dashboards with Chart.js analytics and Docker deployment.',
      ],
      architectureSummary:
        'React frontend communicates with a Node.js/Express REST API and Socket.io server backed by MongoDB Atlas. An integrated RAG service embeds live operational records with Hugging Face MiniLM and queries MongoDB Atlas Vector Search.',
      architectureNodes: [
        { layer: 'Frontend', items: ['React SPA', 'Admin / Doctor / Patient Portals', 'Chart.js Analytics'] },
        { layer: 'Backend & Realtime', items: ['Node.js & Express REST API', 'JWT + RBAC Middleware', 'Socket.io'] },
        { layer: 'AI Assistant', items: ['Hugging Face MiniLM', 'MongoDB Atlas Vector Search', 'Llama-3.1 + Rule Fallback'] },
      ],
      implementationDetails: [
        'Role middleware enforces strict route and data scoping between Admin, Doctor, and Patient accounts.',
        'The RAG index automatically refreshes when admin inventory or schedule records change, preventing stale answers.',
        'A deterministic rule-based fallback keeps essential lookup queries working if the external LLM provider is unavailable.',
      ],
      challenges: [
        {
          title: 'Keeping RAG Grounded in Mutable Operational Data',
          detail:
            'Hospital availability and blood stock change frequently. Triggering index updates on data mutations kept retrieved answers aligned with live database state.',
        },
        {
          title: 'Enforcing Clean Multi-Role Access Boundaries',
          detail:
            'Separated admin inventory mutations, doctor appointment workflows, and patient read/booking permissions via consistent JWT claims and middleware guards.',
        },
      ],
      verifiedResults: [
        'Live full-stack deployment at hmp.mirzashafi.com with end-to-end Docker configuration.',
        'Supports multi-role workflows across appointments, pharmacy, blood bank, ward booking, and live RAG Q&A.',
      ],
      futureImprovements: [
        'Add automated integration tests covering RBAC edge cases and appointment race conditions.',
        'Introduce structured audit trails for sensitive clinical and billing updates.',
      ],
    },
  },
  {
    slug: 'production-rag-chatbot',
    title: 'Production RAG Chatbot',
    subtitle: 'Enterprise Customer Support RAG & Agentic Fallback Architecture',
    category: 'Generative AI & RAG',
    projectType: 'Production Industry Work (Confidential Code)',
    shortDesc:
      'Production-grade customer support RAG chatbot built with FastAPI, hybrid retrieval, and n8n AI agent fallback to ground customer responses in verified business knowledge and accelerate response times.',
    achievements: [
      'Hybrid search retrieval grounded in official product docs, feature guides, and pricing data',
      'Integrated n8n AI agent fallback for 24/7 coverage when human support staff are offline',
      'Reduced customer response times from hours to seconds across live support channels',
    ],
    tags: ['Python', 'FastAPI', 'RAG', 'pgvector', 'Hybrid Search', 'n8n', 'LLMs', 'Meta APIs'],
    image: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20picture/whatsapp_messenger.png',
    imageAlt: 'Omnichannel customer support RAG and automated messaging workflow overview',
    githubUrl: null,
    demoUrl: null,
    featured: true,
    hasCaseStudy: true,
    caseStudy: {
      overview:
        'A production RAG-based customer support system engineered to deliver fast, grounded answers from official company documentation and seamlessly hand off or fall back across WhatsApp, Messenger, and CRM workflows.',
      problem:
        'Manual customer support teams faced long response delays outside office hours and repetitive inquiries about pricing, features, and onboarding—while generic LLM chatbots risked inventing incorrect policies.',
      solution:
        'Architected a custom FastAPI RAG pipeline backed by pgvector hybrid retrieval and integrated it with n8n automation workflows so the AI agent handles incoming queries when human agents are unavailable.',
      contributions: [
        'Designed document chunking, embedding, and hybrid retrieval pipelines grounded in official business documentation.',
        'Implemented FastAPI inference endpoints with strict grounding prompts and fallback routing.',
        'Connected WhatsApp, Messenger, and CRM workflows through n8n with Redis deduplication and session tracking.',
      ],
      architectureSummary:
        'Incoming customer messages from Meta channels enter webhook handlers, pass through Redis deduplication and availability checks, and route to the FastAPI hybrid-search RAG service when human agents are offline. (Proprietary employer code and internal data are omitted.)',
      implementationDetails: [
        'Custom FastAPI pipeline avoids brittle no-code bottlenecks for core retrieval and prompt construction.',
        'n8n orchestrates CRM synchronization, Facebook Lead Ads capture, and human-agent escalation.',
        'Strict system prompts instruct the model to cite retrieved documentation and escalate rather than speculate.',
      ],
      challenges: [
        {
          title: 'Minimizing Hallucinations on Pricing & Policy Queries',
          detail:
            'Structured documentation chunks cleanly by product and pricing section, and enforced grounded generation with fallback handoff when retrieval confidence is low.',
        },
        {
          title: 'Handling Webhook Retries and Message Bursts',
          detail:
            'Used Redis-backed deduplication and debouncing so rapid multi-message customer inputs are processed cleanly without duplicate replies.',
        },
      ],
      verifiedResults: [
        'Reduced customer response times from hours to seconds for automated support workflows.',
        'Provided continuous after-hours query coverage with CRM-integrated escalation.',
      ],
      futureImprovements: [
        'Add automated weekly retrieval drift audits whenever product documentation is updated.',
      ],
    },
  },
  {
    slug: 'local-slm-benchmark-suite',
    title: 'Local SLM Benchmark Suite',
    subtitle: 'Privacy-First Evaluation Platform for Small Language Models',
    category: 'AI / ML Engineering',
    projectType: 'Open-Source Engineering Project',
    shortDesc:
      'Full-stack benchmarking suite for evaluating and comparing locally hosted small language models (TinyLlama, Phi-2, Mistral-7B) across latency, throughput, memory usage, and output similarity.',
    achievements: [
      'Measures real inference latency, tokens/sec throughput, and memory footprint on local hardware',
      'FastAPI + PyTorch/Transformers backend with Apple Silicon (MPS) acceleration support',
      'React + TypeScript dashboard for side-by-side output comparison and semantic similarity scoring',
    ],
    tags: ['Python', 'FastAPI', 'PyTorch', 'Transformers', 'React', 'TypeScript', 'LLM Evaluation'],
    image: '/images/project_slm.png',
    imageAlt: 'Local SLM Benchmark Suite comparing model latency and outputs',
    githubUrl: 'https://github.com/mirza-shafi/local-slm-benchmark-suite',
    demoUrl: null,
    featured: true,
    hasCaseStudy: true,
    caseStudy: {
      overview:
        'Local SLM Benchmark Suite enables engineers and privacy-focused teams to run repeatable, side-by-side benchmarks of Small Language Models directly on local hardware before committing to a model for production.',
      problem:
        'Public LLM leaderboards rarely reflect real-world latency, RAM pressure, or prompt-specific quality on constrained local machines.',
      solution:
        'Built a FastAPI + PyTorch evaluation harness paired with a React + TypeScript interface to run identical prompt suites across multiple SLMs and inspect latency, throughput, memory, and semantic similarity.',
      contributions: [
        'Implemented model loading and hardware-accelerated inference profiling (CPU / Apple Metal) in FastAPI.',
        'Added semantic similarity scoring and structured metric capture per prompt run.',
        'Built a typed React + TypeScript UI for side-by-side model output inspection.',
      ],
      architectureSummary:
        'React + TypeScript frontend submits evaluation runs to a FastAPI backend that orchestrates Hugging Face Transformers / PyTorch models locally and returns structured performance and quality telemetry.',
      implementationDetails: [
        'Supports comparing models such as TinyLlama, Phi-2, and Mistral-7B under identical decoding parameters.',
        'Captures wall-clock latency, token generation rate, and memory overhead per inference pass.',
      ],
      challenges: [
        {
          title: 'Memory Management Across Sequential Model Loads',
          detail:
            'Explicitly releasing model weights and clearing accelerator caches between runs prevented OOM crashes on local hardware.',
        },
      ],
      verifiedResults: [
        'Open-source repository available on GitHub with reproducible local setup.',
      ],
      futureImprovements: [
        'Add quantized GGUF / Ollama backend adapters and CSV/JSON benchmark export.',
      ],
    },
  },
  {
    slug: 'heart-disease-prediction-api',
    title: 'Heart Disease Prediction API',
    subtitle: 'Production ML Service with SHAP Explainability & Async Batching',
    category: 'Backend & MLOps',
    projectType: 'Open-Source Engineering Project',
    shortDesc:
      'Production-grade FastAPI microservice serving a Random Forest heart disease risk classifier with SHAP feature explanations, JWT auth, PostgreSQL persistence, Celery/Redis async batching, and Pytest integration tests.',
    achievements: [
      'Per-prediction SHAP explainability alongside JWT auth, Redis caching, and rate limiting',
      'Async batch inference via Celery + Redis with PostgreSQL/Alembic persistence',
      'Structured JSON logging and transactional Pytest integration test suite',
    ],
    tags: ['Python', 'FastAPI', 'scikit-learn', 'SHAP', 'PostgreSQL', 'Celery', 'Redis', 'Docker'],
    image: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20picture/heart_disease_prediction_picture.png',
    imageAlt: 'Heart Disease Prediction API Swagger documentation and SHAP response overview',
    videoUrl: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20video/heart%20disease%20prediction%20api.mp4',
    githubUrl: 'https://github.com/mirza-shafi/Heart-Disease-Prediction',
    demoUrl: 'https://heartdisease.mirzashafi.com/docs',
    featured: true,
    hasCaseStudy: true,
    caseStudy: {
      overview:
        'An end-to-end production ML backend demonstrating how to wrap a scikit-learn model in an observable, authenticated, explainable, and scalable FastAPI service.',
      problem:
        'Many ML projects stop at Jupyter notebooks without authentication, input validation, explainability, async batch processing, or automated integration tests.',
      solution:
        'Engineered a FastAPI service with Pydantic schemas, SHAP explanations for every prediction, PostgreSQL + Alembic persistence, Celery/Redis workers for batch jobs, Redis caching/rate limiting, and Pytest coverage.',
      contributions: [
        'Built REST API endpoints with JWT authentication, rate limiting, and Redis response caching.',
        'Integrated SHAP value computation so every risk prediction includes human-readable feature attributions.',
        'Configured SQLAlchemy + Alembic migrations, Celery async batch workers, and structured JSON logging.',
        'Wrote isolated transactional Pytest integration tests.',
      ],
      architectureSummary:
        'FastAPI serves synchronous predictions (with Redis caching and SHAP attribution) and dispatches batch workloads to Celery workers backed by Redis and PostgreSQL.',
      implementationDetails: [
        'Strict Pydantic request/response validation prevents malformed feature vectors from reaching the model.',
        'Transactional Pytest fixtures roll back database state after every test for fast, deterministic CI runs.',
      ],
      challenges: [
        {
          title: 'Keeping SHAP Computation Responsive',
          detail:
            'Reused loaded TreeExplainer instances in memory and cached identical feature payloads in Redis to avoid redundant compute.',
        },
      ],
      verifiedResults: [
        'Live interactive OpenAPI docs deployed at heartdisease.mirzashafi.com/docs.',
      ],
      futureImprovements: [
        'Add model registry versioning and automated data-drift monitoring hooks.',
      ],
    },
  },

  /* ── Additional Completed Projects (shown on /projects) ── */
  {
    slug: 'virtual-try-on-system',
    title: 'Virtual Try-On System',
    subtitle: 'Semantic Clothing Segmentation & Diffusion Inpainting Pipeline',
    category: 'AI / ML Engineering',
    projectType: 'Computer Vision Project',
    shortDesc:
      'Computer vision pipeline for virtual clothing try-on via text prompts, combining Segformer B2 semantic segmentation with Stable Diffusion Inpainting and a Dockerized Gradio interface.',
    achievements: [
      'Isolates upper/lower body garments using Segformer B2 semantic segmentation',
      'Generates photorealistic garment replacements via Stable Diffusion Inpainting',
      'Dockerized with GPU support and step-by-step Gradio visual inspection',
    ],
    tags: ['Python', 'PyTorch', 'Segformer', 'Stable Diffusion', 'Gradio', 'Docker'],
    image: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20picture/vertual_try_on_system.png',
    imageAlt: 'Virtual Try-On System showing segmentation mask and generated garment',
    videoUrl: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20video/vertual_try_on_system.mp4',
    githubUrl: 'https://github.com/mirza-shafi/Virtual-Try-On-System',
    demoUrl: null,
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'Full-Stack Task, Habit & Team Workspace Suite',
    category: 'Full-Stack & AI',
    projectType: 'Full-Stack Application',
    shortDesc:
      'Full-stack productivity suite combining task management, notes, habit tracking heatmaps, and role-based team workspaces built with FastAPI, React, TypeScript, and MongoDB Atlas.',
    achievements: [
      'Dual JWT (access/refresh) auth with Argon2 hashing and Google OAuth',
      'Async FastAPI + Motor MongoDB backend with TanStack Query frontend',
      'Dockerized production deployment with live demo',
    ],
    tags: ['FastAPI', 'React', 'TypeScript', 'MongoDB', 'JWT', 'Docker'],
    image: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20picture/taskflow.png',
    imageAlt: 'TaskFlow workspace and habit tracker interface',
    githubUrl: 'https://github.com/mirza-shafi/TaskFlow',
    demoUrl: 'https://task-flow.mirzashafi.com/',
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: 'sturent',
    title: 'StuRent',
    subtitle: 'Student Housing & Equipment Rental Marketplace',
    category: 'Full-Stack & AI',
    projectType: 'Full-Stack Application',
    shortDesc:
      'Student rental marketplace built with Django REST Framework, React, and PostgreSQL featuring dynamic property listings, deposit calculations, tenant-landlord messaging, and admin approvals.',
    achievements: [
      'RESTful Django backend with PostgreSQL and silent-refresh JWT auth',
      'Listing approval workflow, direct messaging, and KPI analytics dashboard',
      'Live deployment at sturent.mirzashafi.com',
    ],
    tags: ['Python', 'Django REST Framework', 'React', 'PostgreSQL', 'JWT'],
    image: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20picture/sturent_picture.png',
    imageAlt: 'StuRent student housing and equipment rental marketplace',
    videoUrl: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20video/sturent.mp4',
    githubUrl: 'https://github.com/mirza-shafi/Sturent',
    demoUrl: 'https://sturent.mirzashafi.com/',
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: 'facebook-lead-automation',
    title: 'Facebook Lead Capture Automation',
    subtitle: 'Webhook-Driven Meta Lead Ads to CRM Pipeline',
    category: 'Automation & Agents',
    projectType: 'Production Automation Workflow',
    shortDesc:
      'Automated lead capture workflow on n8n listening to Facebook Lead Ads webhooks, validating fields, and routing leads directly into the internal CRM.',
    achievements: [
      'Eliminated manual spreadsheet entry with real-time webhook routing',
      'Built structured error handling and CRM field mapping',
    ],
    tags: ['n8n', 'Meta Graph API', 'Webhooks', 'CRM Integration'],
    image: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20picture/facebook_lead_automation.png',
    imageAlt: 'Facebook Lead Capture n8n workflow diagram',
    githubUrl: null,
    demoUrl: null,
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: 'ai-article-agent',
    title: 'AI Article Summarization Agent',
    subtitle: 'FastAPI + n8n + Gemini Research Digest Pipeline',
    category: 'Automation & Agents',
    projectType: 'AI Workflow Project',
    shortDesc:
      'End-to-end article ingestion and summarization pipeline combining a FastAPI trigger service, n8n scraping workflow, Gemini AI insight extraction, Google Sheets archiving, and email delivery.',
    achievements: [
      'Automated URL scraping, text cleaning, and structured Gemini summarization',
      'Archives structured digests in Google Sheets and delivers formatted email reports',
    ],
    tags: ['Python', 'FastAPI', 'n8n', 'Gemini', 'Webhooks'],
    image: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20picture/ai%20artical.png',
    imageAlt: 'AI Article Summarization Agent workflow',
    githubUrl: null,
    demoUrl: null,
    featured: false,
    hasCaseStudy: false,
  },
  {
    slug: 'personal-ai-news-agent',
    title: 'Personal AI News Agent',
    subtitle: 'Scheduled Daily AI News Aggregator & Newsletter',
    category: 'Automation & Agents',
    projectType: 'AI Workflow Project',
    shortDesc:
      'Scheduled n8n automation agent that aggregates daily AI engineering news, deduplicates and summarizes stories using Groq LLMs, and emails a morning HTML digest.',
    achievements: [
      'Automated 7 AM daily ingestion, LLM deduplication, and HTML email formatting',
      'Managed subscriber list natively via Google Sheets and Gmail API',
    ],
    tags: ['n8n', 'Groq', 'LLMs', 'Automation'],
    image: 'https://pub-2e228f0de4e14489b5acc58b8a133c05.r2.dev/project%20picture/personal_ai%20_news_agent.png',
    imageAlt: 'Personal AI News Agent n8n workflow',
    githubUrl: null,
    demoUrl: null,
    featured: false,
    hasCaseStudy: false,
  },
];

export const skillCategories = [
  {
    category: 'Programming Languages',
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    category: 'Generative AI & LLM Engineering',
    items: [
      'Retrieval-Augmented Generation (RAG)',
      'Agentic AI',
      'Hybrid Search',
      'Cross-Encoder Reranking',
      'Tool Calling',
      'Prompt Engineering',
      'LLM Evaluation',
      'Model Context Protocol (MCP)',
      'Grounded Generation',
    ],
  },
  {
    category: 'AI Frameworks & Tools',
    items: ['LangChain', 'LangGraph', 'CrewAI', 'Hugging Face', 'OpenAI', 'Gemini', 'Ragas'],
  },
  {
    category: 'Backend Engineering',
    items: [
      'FastAPI',
      'Node.js',
      'Express.js',
      'REST APIs',
      'gRPC',
      'WebSockets',
      'Microservices',
      'Auth & Authorization',
    ],
  },
  {
    category: 'Frontend Engineering',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Astro'],
  },
  {
    category: 'Databases & Storage',
    items: ['PostgreSQL', 'pgvector', 'MongoDB', 'Redis', 'Pinecone', 'ChromaDB', 'Cloudflare R2'],
  },
  {
    category: 'Cloud & DevOps',
    items: ['Docker', 'Linux', 'Git', 'CI/CD', 'AWS', 'DigitalOcean', 'Cloudflare'],
  },
  {
    category: 'Business Automation & Integrations',
    items: [
      'n8n',
      'Meta Graph API',
      'WhatsApp Business Cloud API',
      'Twilio',
      'Webhooks',
      'CRM Integration',
    ],
  },
  {
    category: 'Software Architecture',
    items: [
      'Microservices Architecture',
      'Multi-tenancy',
      'Event-driven Systems',
      'API Design',
      'Real-time Systems',
      'RBAC',
    ],
  },
];

export const researchData = {
  title:
    'The Exiled Prince: A Human-Centered Digital Game for Promoting Cybersecurity Awareness and Engagement among Non-CS University Students in Bangladesh',
  institution: 'BRAC University',
  type: 'Undergraduate Thesis',
  status: 'Completed Undergraduate Thesis (Unpublished Manuscript)',
  focusAreas: [
    'Cybersecurity Awareness',
    'Human-Computer Interaction',
    'Game-Based Learning',
    'Educational Technology',
    'Gamification',
    'Human-Centered Design',
  ],
  summary: [
    'The research explores how a story-driven digital game can improve cybersecurity awareness and engagement among non-computer science university students in Bangladesh.',
    'The project investigates scenario-based learning, interactive decision-making, immediate feedback, and gamification as alternatives to traditional cybersecurity awareness education.',
  ],
  cybersecurityTopics: [
    { name: 'Password Security', detail: 'Credential hygiene, reuse risks, and passphrase strength.' },
    { name: 'Ransomware', detail: 'Recognizing extortion traps, suspicious attachments, and backup resilience.' },
    { name: 'Identity Theft', detail: 'Protecting personal data against impersonation and social profiling.' },
    { name: 'Phishing', detail: 'Spotting spoofed domains, urgent lures, and credential harvesting.' },
    { name: 'Malware', detail: 'Identifying trojans, unsafe downloads, and compromised software sources.' },
    { name: 'Malicious Pop-ups', detail: 'Avoiding scareware, fake system alerts, and deceptive overlays.' },
    { name: 'Cryptojacking', detail: 'Understanding unauthorized browser/device resource hijacking.' },
  ],
  methodology: [
    {
      title: 'Research Problem',
      detail:
        'Non-CS university students rely heavily on digital services yet often find lecture-style cybersecurity awareness materials passive, abstract, and easy to forget.',
    },
    {
      title: 'Literature Review (30+ Studies)',
      detail:
        'Synthesized more than 30 peer-reviewed studies across cybersecurity education, serious games, gamification, and human-centered design to identify engagement gaps.',
    },
    {
      title: 'Human-Centered Design Process',
      detail:
        'Designed iteratively around student mental models, relatable campus/daily digital threats, and low-friction narrative onboarding.',
    },
    {
      title: 'Game Mechanics & Scenarios',
      detail:
        'Embedded the seven threat areas into branching narrative quests with interactive choices, immediate contextual feedback, and progression rewards.',
    },
    {
      title: 'Learning Assessment Approach',
      detail:
        'Structured around pre/post awareness evaluation and engagement feedback to measure comprehension alongside player motivation.',
    },
  ],
};

export const educationList = [
  {
    institution: 'University of Dhaka',
    degree: "Professional Master's in Artificial Intelligence & Data Engineering",
    duration: 'August 2026 – Present',
    location: 'Dhaka, Bangladesh',
    status: 'Ongoing',
  },
  {
    institution: 'BRAC University',
    degree: 'Bachelor of Science in Computer Science',
    duration: 'June 2021 – October 2025',
    location: 'Dhaka, Bangladesh',
    cgpa: '3.22 / 4.00',
    status: 'Completed',
  },
];

export const credentials = {
  certifications: [
    {
      title: 'AI Engineering Bootcamp',
      issuer: 'Ostad',
      duration: 'December 2025 – July 2026',
      highlight: 'Ranked 5th · Score: 97.99%',
      topics: ['Agentic AI', 'Advanced RAG', 'Hybrid Search', 'Small Language Model Fine-Tuning'],
    },
    {
      title: 'Associate AI Engineer for Developers',
      issuer: 'DataCamp',
      duration: 'Completed in 2025',
      highlight: 'Verified Certification Track',
      topics: ['LLM Application Development', 'AI APIs', 'Prompt Engineering', 'Embeddings'],
    },
  ],
  leadership: {
    role: 'Secretary, IT Department',
    organization: 'Robotics Club of BRAC University',
    duration: 'February 2024 – June 2025',
    highlights: [
      'Managed IT operations for more than 10 events involving over 200 students.',
      'Contributed to an Arduino-based soccer robot.',
    ],
  },
  competitions: [
    {
      award: '3rd Place',
      event: 'TechSpectra Soccer Bot Competition',
      organizer: 'BRAC University',
    },
    {
      award: '5th Place',
      event: 'IUBAT Soccer Bot Competition',
      organizer: 'IUBAT',
    },
  ],
};

import { baseTranslations, Translations } from './baseTranslations';

/**
 * English translations
 */
export const en: Translations = {
  ...baseTranslations,
  meta: {
    title: "Ezequiel Garibotto - Portfolio",
    description: "Applied AI engineer and creator of ProString Manage. I build full-stack software and tools for teams working with AI coding agents.",
  },
  navigation: {
    profile: "Profile",
    projects: "Projects",
    experience: "Experience",
    training: "Training",
    gaming: "About Me",
    contact: "Contact"
  },
  tooltips: {
    github: "Visit my GitHub profile",
    linkedin: "Connect with me on LinkedIn",
    email: "Copy email",
    emailCopied: "✓ Copied!",
    competition: "View competition details",
    solvedProblems: "View solved problems",
    playGame: "Play the game",
    playStore: "Download from Play Store",
    appStore: "Download from App Store",
    sourceCode: "View source code",
    logo: "Visit my GitHub profile",
    expandImage: "Expand image",
    closeImage: "Close image",
    playArcadeGame: "Play Arcade Game",
    viewPresentation: "View Presentation",
    viewWebsite: "Visit website",
    viewImage: "View image"
  },
  contact: {
    title: "Contact",
    email: "Email",
  },
  carousel: {
    previous: "Previous image",
    next: "Next image",
    goTo: "Go to image {n}",
    pause: "Pause slideshow",
    play: "Play slideshow",
    imageAlt: "{title} image {n}",
    unavailable: "Image unavailable",
  },
  a11y: {
    home: "Back to top",
    menu: "Open menu",
    closeMenu: "Close menu",
    switchToDark: "Switch to dark mode",
    switchToLight: "Switch to light mode",
    switchToSpanish: "Switch to Spanish",
    switchToEnglish: "Switch to English",
    githubRepo: "GitHub repository",
    projectImage: "Project image",
    language: "Language",
    skipToContent: "Skip to content",
  },
  footer: {
    disclaimer: "© 2026 Ezequiel Garibotto.",
    githubLink: "GitHub repo"
  },
  aboutMe: {
    title: "Ezequiel Garibotto",
    proof: "Built ProString Manage solo, a SaaS in production",
    proofLink: "ProString Manage",
    description: "Applied AI Engineer | AI-Assisted Software Development | Full-Stack Engineering",
    photoAlt: "Photo of Ezequiel Garibotto",
    availability: "Barcelona, Spain · Open to Spain, EU and remote roles",
    scopesLabel: "Areas of work",
  },
  cv: {
    download: "Download CV",
    spanish: "Spanish CV (2 pages)",
    spanish_ats: "Spanish CV (1 page, ATS)",
    english: "English CV (2 pages)",
    english_ats: "English CV (1 page, ATS)",
    preview: "Preview CV",
    unableToDisplay: "Unable to display PDF file.",
    downloadInstead: "Download Instead",
    lastUpdated: "Last updated",
    otherVersions: "Other versions",
    downloadAts: "Download CV, English, 1 page (ATS)",  },
  tagHints: {
    appliedAI: "Applied AI: AI inside a product.\nScope: from the LLM call up to the interface the end user touches. It includes agentic workflows: chains of LLM calls that automate a task.",
    aiEngineering: "AI Engineering: working on the models and systems behind AI features, not only using them in a product.\nScope: broader than Applied AI. Depending on the company, it also reaches infrastructure (MLOps) or model fine-tuning.",
    agenticAI: "Agentic AI: building the agents themselves.\nScope: reaches the agent's runtime: its reliability, the evaluation of its behavior and its scalability (agent frameworks, planner-executor architectures, multi-agent orchestration, multi-turn state).",
    agenticDevelopment: "Agentic Development: using AI agents (planner, subagents, skills, MCP servers) to build software.\nIt is part of Applied AI and AI-assisted development. It is not the same as building agent systems (Agentic AI).",
    dataEngineering: "Data Engineering: getting data ready to use.\nScope: ends at a clean, reliable dataset: ingestion, parsing, quality checks and scheduling.",
  },
  techHints: {
    inProject: "Used in this project:",
    inProgram: "Used in this program:",
    acrossProjects: "Used across my projects:",
  },
  tagExamples: {
    appliedAI: "Examples from my projects:\n• Facts: LLM-generated neutral news summaries inside an Android app\n• Shopping-cart chatbot with LangGraph: intent recognition, conversation state and validation",
    aiEngineering: "Examples from my projects:\n• AI & Big Data: CNNs with Keras and PyTorch\n• House-price models (Random Forest, XGBoost, grid search) served through a Flask API\n• Facts: embeddings and semantic clustering pipeline over 10+ news feeds",
    agenticAI: "Examples from my projects:\n• None built yet\n• Planned for ProString: critical bug reports trigger an LLM-proposed fix that I review and approve, and incidents, emails and feedback get routed to the right person or group",
    agenticDevelopment: "Examples from my projects:\n• ProString: custom agent harness with subagents, skills, hooks and persistent memory\n• I use Claude Code, Codex and T3 Code with a local launcher for session management. Hooks transfer context between sessions and request approval for sensitive T3 Code actions.\n• Built Equipo, a Kanban board where non-technical teammates describe requirements and share feedback. A custom skill lets coding agents read production tasks directly.\n• 7 MCP servers under least-privilege access (Supabase, GitHub, Stripe, Context7, Chrome DevTools, Hostinger, Laravel Boost)\n• Token-cost reporting per release gate\n• LLM-assisted competitor analysis that feeds the roadmap",
    dataEngineering: "Examples from my projects:\n• Facts: scraping of 10+ RSS feeds and an ETL pipeline with XML parsing\n• ProString: weekly ingestion of public datasets with pg_cron and Edge Functions\n• ProString: import pipeline with column auto-detection, catalog deduplication and confidence scoring",
  },
  projectTagHints: {
    "prostring": {
      appliedAI: "In this project:\n• In progress: RAG help assistant\n• In progress: LLM-assisted data import and analytics",
      agenticAI: "In this project:\n• Planned: critical bug reports trigger an LLM-proposed fix that I review and approve\n• Planned: incidents, emails and feedback routed to the right person or group",
      agenticDevelopment: "In this project:\n• Custom agent harness: subagents, skills, hooks and persistent memory\n• I use Claude Code, Codex and T3 Code with a local launcher for session management. Hooks transfer context between sessions and request approval for sensitive T3 Code actions.\n• Built Equipo, a Kanban board where non-technical teammates describe requirements and share feedback. A custom skill lets coding agents read production tasks directly.\n• 7 MCP servers under least-privilege access (Supabase, GitHub, Stripe, Context7, Chrome DevTools, Hostinger, Laravel Boost)\n• Token-cost reporting per release gate\n• LLM-assisted competitor analysis that feeds the roadmap",
      dataEngineering: "In this project:\n• Weekly ingestion of public datasets with pg_cron and Edge Functions\n• Import pipeline: column auto-detection, catalog deduplication and confidence scoring\n• In progress: Python pipelines aggregating public tennis data (rankings, racquets, brands, models)",
    },
    "neutral-news": {
      appliedAI: "In this project:\n• LLM-generated neutral news summaries inside the Android app",
      aiEngineering: "In this project:\n• Embeddings and semantic clustering of news from 10+ RSS feeds",
      dataEngineering: "In this project:\n• Scraping of 10+ RSS feeds\n• ETL pipeline with XML parsing",
    },
    "ia-bigdata": {
      aiEngineering: "In this project:\n• CNNs with Keras and PyTorch\n• House-price models (Random Forest, XGBoost, grid search) served through a Flask API\n• Capstone: daily sales forecasting (time-dependent regression) and customer segmentation (clustering)",
    },
    "shoppingcart-chatbot": {
      appliedAI: "In this project:\n• LangGraph chatbot with a full purchase flow: intent recognition, conversation state, validation and automated tests",
    },
    "linkia": {
      aiEngineering: "In this program:\n• CNNs with Keras and PyTorch\n• House-price models (Random Forest, XGBoost, grid search) served through a Flask API\n• Capstone: daily sales forecasting (time-dependent regression) and customer segmentation (clustering)",
    },
  },
  scopeStatus: {
    planned: "planned",
    inProgress: "in progress",
    noneBuilt: "none built yet",
  },
  links: {
    source: "Source",
    solved: "Solved problems",
    website: "Website",
    playStore: "Play Store",
    appStore: "App Store",
    play: "Play",
    competition: "Competition",
    presentation: "Presentation",
  },
  tags: {
    showMore: "+{count} more",
    showLess: "Show less",
  },
  documents: {
    preview: "Preview",
    download: "Download",
    close: "Close",
    pages: "{count} pp",
    inSpanish: "ES",
  },
  search: {
    scopeLabel: "Scope",
    techLabel: "Tech",
    placeholder: "Search projects or technologies...",
    clearFilters: "Clear filters",
    noResults: "No projects found matching your criteria",
    showingAll: "Showing all {count} projects",
    showingLimited: "Showing {count} projects out of {total}",
    showingFiltered: "Showing {filtered} of {total} projects",
    filtered: "(filtered)",
    tryAdjusting: "Try adjusting your search criteria or remove some filters.",
    showAllLink: "Show all {count} projects",
    showLessLink: "Show less",
    sortBy: "Sort by",
    sortByRelevance: "Relevance",
    sortByDate: "Date",
    byRelevance: "most relevant first",
    byDate: "newest first",
    explainerLabel: "About the selected scope",
  },
  projects: {
    title: "Projects",
    current: "present",
    since: "since",
    neutralNews: {
      title: "Neutral News / Facts",
      description: "App with an ETL flow that generates neutral news. The backend combines scraping, XML parsing, ML embeddings and clustering, and text generation APIs.\n" +
        "• Implemented periodic semantic clustering of news articles sourced from the RSS feeds of more than 10 Spanish media outlets.\n" +
        "• Built the system that generates a neutral version for each cluster of semantically grouped news.\n" +
        "• Developed the backend and the Android application.",
      footer: "Paused",
      startDate: "December 2024",
      websiteLink: "https://getfacts.app"
    },
    ctennisstudio: {
      title: "Custom Tennis Studio",
      description: "Development of a tennis services sales website.\n\n" +
        "• Responsive landing page built with React, Next.js and TailwindCSS\n" +
        "• Pages for professional services, tournament experience and training programs\n" +
        "• Contact system by email so clients can reach out\n" +
        "• Optimized web performance and SEO for the business's online visibility",
      footer: "Freelance Project",
      startDate: "November 2025"
    },
    eulix: {
      title: "Eulix",
      description: "Android development of an app designed to recommend content (movies, series) based on user personality, mood, and preferences.",
      footer: "Internship",
      startDate: "October 2024",
      endDate: "April 2025"
    },
    competitiveProgramming: {
      title: "Competitive Programming",
      description: "Participation in competitive programming contests in teams, representing the institute, finishing fourth in the national contest. Problems solved on JO-EL and AceptaElReto for the ProgramaMe 2024 contest.",
      footer: "Academic Elective",
      startDate: "September 2023",
      endDate: "June 2025"
    },
    rickAndMorty: {
      title: "Efficient API List",
      description: "A typical API list app, built in Android with Java8, DataBinding, caching, pagination, an SDK-like architecture, quick response times and simple efficiency tracking.",
      footer: "Learning Project",
      startDate: "April 2025",
      endDate: "April 2025"
    },
    zomb: {
      title: "Zomb - Retro Game",
      description: "Infinite horizontal scroller retro game made with Makecode Arcade, with collision systems, enemies that follow the player and survival mechanics in a zombie environment.",
      footer: "Learning Project",
      startDate: "November 2024",
      endDate: "December 2024"
    },
    cronScheduleEditor: {
      title: "CRON Schedule Editor",
      description: "Visual editor for creating and managing cron expressions. Web tool for building cron schedules without memorizing the syntax, developed to improve my understanding of useEffect.",
      footer: "Learning Project",
      startDate: "January 2025",
      endDate: "January 2025"
    },
    portfolioWebsite: {
      title: "Portfolio Website",
      description: "Personal portfolio website built with React, Next.js and TypeScript. It has a responsive design, theme switching and multiple languages, and lists my projects and professional experience.",
      footer: "Learning Project",
      startDate: "April 2025",
      endDate: "July 2025"
    },
    mapsApp: {
      title: "Maps CRUD Application",
      description: "Complete Android CRUD app for map markers with user registration, login, and Firebase Database storage for user data (name, profile picture, captured photos).",
      footer: "Academic Project",
      startDate: "March 2024",
      endDate: "June 2024"
    },
    peleaDeGallos: {
      title: "Pelea De Gallos",
      description: "Client-server communication with Ktor, file processing, data access.",
      footer: "Academic Project",
      startDate: "May 2024",
      endDate: "May 2024"
    },
    hackerNewsAPI: {
      title: "HackerNews Scraper API",
      description: "Python FastAPI web scraper that fetches news articles from Hacker News with a caching strategy. Uses Docker and test-driven development, with efficient data processing.",
      footer: "Learning Project",
      startDate: "June 2025",
      endDate: "June 2025"
    },
    barcelonaInequality: {
      title: "Barcelona Neighborhoods Inequality Analysis",
      description: "Machine Learning project analyzing inequality patterns across Barcelona neighborhoods using Python. Data processing, classification algorithms, and statistical analysis to identify socioeconomic disparities. Final project for Python Machine Learning course covering data preprocessing, AI techniques, and visualization.",
      footer: "Academic Project",
      startDate: "March 2025",
      endDate: "March 2025"
    },
    shoppingCartChatbot: {
      title: "Shopping Cart Conversational Chatbot with LangGraph",
      description: "An e-commerce chatbot based on LangGraph that implements a complete purchasing workflow through state management and the orchestration of large language models (LLMs). It includes intent recognition, entity extraction, validation and automated testing.",
      footer: "Learning Project",
      startDate: "January 2026",
      endDate: "January 2026"
    },
    iaBigData: {
      title: "AI & Big Data Specialization Portfolio",
      description: "Learning repository of the Specialization in AI and Big Data: machine learning, deep learning (CNNs with Keras and PyTorch), house-price models (Random Forest, XGBoost) served through a Flask API, and a capstone on daily sales forecasting (time-dependent regression) and customer segmentation (clustering).",
      footer: "Learning Project",
      startDate: "December 2025",
      endDate: "December 2026",
      docs: {
        ames: "Ames Housing: house-price prediction report (PDF, in Spanish)",
        keras: "CNN with Keras/TensorFlow: exercise report (PDF, in Spanish)",
        pytorch: "CNN with PyTorch: exercise report (PDF, in Spanish)",
        sklearn: "Multilayer perceptron with scikit-learn: exercise report (PDF, in Spanish)",
      },
      docShort: {
        ames: "Ames Housing",
        keras: "Keras/TensorFlow",
        pytorch: "PyTorch",
        sklearn: "scikit-learn",
      },
    },
    prostring: {
      title: "ProString Manage - SaaS for Stringing Workshop & Tournament Management",
      description: "SaaS platform for racket stringing workshops, specialized shops, sports clubs and tournament teams. Manage stringing orders, client and racket history, product inventory, invoicing, and multi-location businesses. Organize tournaments with machine and stringer assignment, workload statistics, and prize money tracking. It also has subscription plans, automated receipt and label printing, barcode scanning, data import with smart matching, immutable consecutively numbered invoices, database-enforced MFA and internationalization in 6 languages. Orders, players and vouchers sync incrementally across devices. Support cases stay in sync between the app and the admin panel. Built solo with a custom agent harness (subagents, skills and 7 MCP servers).",
      footer: "Current Professional Project",
      summary: "Offline-first SaaS for racket stringing workshops, shops, clubs and tournaments. Teams manage orders, inventory and billing across devices.",
      startDate: "May 2026",
      endDate: null
    },
    readMoreExperience: "Full write-up under Experience →",
    showAllProjects: "Show all projects",
    showLess: "Show less"
  },
  experiences: {
    title: "Work experience",
    eulix: {
      company: "Eulix",
      position: "Junior Android Developer",
      period: "October 2024 - April 2025 (7 months)",
      description: "Development of an application that recommends content (movies, series) based on the user's personality, mood and preferences.\n" +
        "• Built a chatbot (virtual assistant) that recommends content from the user's prompt, mood and tracked behavior (which content they click, how long they stay), and covers onboarding and the 'How It Works' section.\n" +
        "• Created many new screens, onboarding among them, and edited most of the existing ones across the app.\n" +
        "• Integrated a RESTful API with Retrofit, working with the back-end team.\n" +
        "• Coordinated with an international team in India across different time zones.",
      location: "Spain, Barcelona · Hybrid",
    },
    telus: {
      company: "TELUS Digital",
      position: "Data Annotator",
      period: "July 2023 - January 2025 (1 year 7 months)",
      description: "• Classified, evaluated and described queries, audio, video, images and other data types for relevance and quality.\n" +
        "• Fully remote with a self-managed workload (no fixed weekly hours), using professional English, general knowledge and digital literacy.",
      location: "Spain · Fully Remote",
    },
    seidor: {
      company: "SEIDOR NTS",
      position: "Salesforce Technical Assistant",
      period: "Aug 2025 - Oct 2025",
      location: "Spain, Barcelona · Hybrid",
      description:
        "• Service and API development (Apex)\n" +
        "• Web development and interactive components (LWC)\n" +
        "• Low-code solutions (Flow Builder)\n" +
        "• Enterprise application architecture design (Sales/Service Cloud)\n" +
        "• Asynchronous classes and unit testing\n" +
        "• Integration of external services using HTTP calls and Postman",
    },
    prostring: {
      company: "ProString Manage",
      position: "Applied AI Junior Developer",
      period: "",
      location: "Remote",
      description:
        "Solo design, development and deployment of a multi-tenant SaaS web application for racket stringing workshops and tournament management, combining a Vue 3 + Vite frontend with a serverless Supabase backend, built with a custom agent harness.\n\n" +
        "• Engineered a dual-mode architecture (Tournament / Shop) with 25 Pinia stores, 50+ views, 280+ components and 90+ composables in Vue 3 + TypeScript\n" +
        "• Enforced tenant/role data isolation with 210+ Row-Level Security policies, server-side price validation and atomic operations, TOTP MFA with AAL2 enforced at the database level, rate-limited Edge Functions, HMAC-hashed PINs and an enforced CSP verified end-to-end with Playwright\n" +
        "• Implemented RBAC across 2 modes, 3 roles and 29 features with 130+ granular permissions\n" +
        "• Built a serverless backend of 19 Deno Edge Functions and 100+ transactional PL/pgSQL RPCs covering user lifecycle, authentication flows, email delivery and automatic tenant provisioning via Stripe webhooks (4 plans, pay-per-tournament credits on an idempotent ledger, GRSA member discounts)\n" +
        "• Implemented invoicing: server-allocated consecutive invoice numbers, immutable issued invoices enforced by database triggers with rectificative-invoice corrections, and invoice formats for 7 countries\n" +
        "• Developed data pipelines: scheduled weekly ingestion of public datasets with pg_cron and Edge Functions, a configurable report engine, retention-based snapshots with restore, and an import pipeline with column auto-detection, split detection, catalog deduplication and confidence scoring\n" +
        "• Delivered optimized UX for live tournaments: keyboard-first order entry with auto-jump between fields, one-click receipt/label printing via QZ Tray and ESC/POS (no browser print dialog) and Supabase Realtime sync with store-level caching\n" +
        "• Made the app an offline-first PWA with responsive phone/tablet layouts: shop orders, vouchers and prices work without a connection; queued writes replay on reconnect and conflicts are resolved across devices\n" +
        "• Implemented incremental sync for orders, players and vouchers. Devices fetch only changed rows and deletions.\n" +
        "• Synced support cases in both directions between the app and the admin panel. Monitored server errors and notification delivery.\n" +
        "• Maintained quality and observability with 2,200+ automated tests, 10 GitHub Actions CI/CD workflows, from-scratch migration validation, client/server error capture and production monitoring (metrics endpoint, alert rules, uptime checks); localized the UI in 6 languages with a per-tenant translation override system\n" +
        "• Built a custom agent harness: subagents, skills, hooks, token-cost reporting per release gate, persistent memory and a UI element picker for exact screen context, with 7 MCP servers (Supabase, GitHub, Stripe, Context7, Chrome DevTools, Hostinger, Laravel Boost) under least-privilege access. I use Claude Code, Codex and T3 Code with a local launcher for session management. Hooks transfer context between sessions and request approval for sensitive T3 Code actions.\n" +
        "• Built Equipo, a Kanban board where non-technical teammates describe requirements and share feedback. A custom skill lets coding agents read production tasks directly.\n" +
        "• Drive the product roadmap by combining LLM-assisted competitor analysis (structured feature comparisons, gaps and next-step insights) with my own ideas and interpretation",
    }
  },
  training: {
    title: "Academic training",
    itb: {
      institution: "Institut Tecnològic de Barcelona (ITB)",
      course: "Cross-Platform Application Development - Intelligent Systems",
      period: "2023 - 2025",
      location: "Nou Barris, Barcelona, Spain",

      description: "Higher vocational degree in cross-platform mobile and web application development, with a focus on agile practices.\n\n" +
        "• Kotlin, Jetpack Compose / XML, Retrofit for Android development\n" +
        "• Machine Learning, Web Scraping, Sentiment Analysis, Classification, Decision and Prediction Algorithms\n" +
        "• SQL and NoSQL database management including PostgreSQL, MongoDB and Firebase\n" +
        "• Client-server communications with Ktor, file processing, data access\n" +
        "• Participation in competitive programming contests using Java and Kotlin\n\n" +
        "Grade: 9.08",
    },
    linkia: {
      institution: "Linkia FP",
      course: "Specialization in Artificial Intelligence and Big Data",
      period: "February 2026 - December 2026 (expected)",
      location: "Remote",
      description: "Specialization in artificial intelligence and big data, focused on AI engineering and agentic development on top of machine learning and big data foundations.\n\n" +
        "• Hands-on: CNNs (Keras, PyTorch) and house-price models (XGBoost, grid search) served through a Flask API\n" +
        "• Capstone: daily sales forecasting (time-dependent regression) and customer segmentation (clustering)\n" +
        "• Modules: AI programming, machine learning systems, applied big data, AI models, big data systems and an AI and big data project\n\n" +
        "Grade: 9",
    },
    upf: {
      institution: "Universitat Pompeu Fabra (UPF)",
      course: "Engineering in Audiovisual Systems",
      period: "2021 - 2022 (discontinued academic program)",
      location: "Barcelona, Spain",
      description: "Degree in engineering in audiovisual systems with a focus on theoretical and practical foundations of computer science, including programming, algorithms, and data structures.",
    },
    rb4: {
      institution: "Ramón Berenguer IV (RB4)",
      course: "Technological Baccalaureate",
      period: "2019 - 2021",
      location: "Santa Coloma de Gramenet, Spain",
      description: "Baccalaureate with a focus on science and technology, preparing for higher studies in engineering and software development.",
    }
  },
  aboutMeSection: {
    title: "About Me",
    personalInfo: "I built ProString Manage for racket stringing workshops and tournament teams. Orders need to keep moving even when the connection drops, so the app works offline and syncs changes when devices reconnect. I also build tools for the people behind the product. On Equipo, our Kanban board, teammates can explain a problem in their own words. A custom skill lets coding agents read those details directly. I use Claude Code, Codex and T3 Code, with a local launcher to manage sessions and review sensitive actions. I represented my institute in the national ProgramaMe finals in 2024 and 2025 and placed 4th. I'm doing a Specialization in AI and Big Data and co-developing Facts: News AI Summary, an Android + Python solution with an end-to-end ETL pipeline that generates neutral news. Facts is paused for now, but I plan to continue it.",
    lifestyleInfo: "And the second best decision was starting to train. I enjoy staying active and healthy, maintaining a balanced lifestyle.",
    musicInfo: "I mostly listen to metal, rock, Spanish rap, national rock (Argentinean). I used to listen to electronic music a lot, now that music gives me nostalgia.",
    hobbiesInfo: "As for other hobbies, I used to play Minecraft a lot, but not building or making redstone mechanisms like many programmers I know. I enjoyed the competitive PvP of version 1.7.10. But I'm a normal person, I swear, I also enjoy immersive single-player experiences with strong stories and open-world exploration, like The Elder Scrolls saga, Red Dead Redemption, Spore, Atomic Heart, to mention a few.",
    heavyProfile: "You can add me on Hevy, if you're into lifting",
    spotifyPlaylist: "I gift you my playlist"
  },
};
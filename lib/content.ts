export const site = {
  name: "Webinfitech Solutions",
  shortName: "Webinfitech",
  tagline: "Software, built without the guesswork",
  domain: "webinfitechsolutions.com",
  email: "sales@webinfitechsolutions.com",
  phone: "+91 6355569490",
  location: "Ahmedabad, Gujarat, India",
  linkedin: "#",
  instagram: "https://www.instagram.com/webinfitech_solutions",
  github: "#",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export type Service = {
  slug: string;
  index: string;
  name: string;
  short: string;
  summary: string;
  description: string;
  deliverables: string[];
  stack: string[];
  timeline: string;
  goodFor: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    index: "01",
    name: "Website development",
    short: "Fast, conversion-focused business websites.",
    summary:
      "Marketing sites and web platforms that load fast, rank on search, and turn visitors into enquiries.",
    description:
      "We design and build responsive websites on modern frameworks—clean information architecture, real SEO foundations, and interactions that feel considered rather than templated. Every build ships with analytics, a CMS your team can actually use, and performance budgets we hold ourselves to.",
    deliverables: [
      "UX wireframes & visual design system",
      "Responsive, accessible front-end build",
      "CMS integration for editable content",
      "On-page SEO, sitemap & analytics setup",
      "Performance budget: sub-2s load target",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Sanity / Contentful", "Vercel"],
    timeline: "2–6 weeks",
    goodFor: ["Startups launching a public site", "Rebrands", "Landing pages for campaigns"],
  },
  {
    slug: "custom-software",
    index: "02",
    name: "Custom software & SaaS",
    short: "Multi-tenant products built around your workflow.",
    summary:
      "Full-stack SaaS platforms—auth, billing, dashboards, and the boring-but-critical plumbing done right the first time.",
    description:
      "From a validated idea to a product real users can log into: multi-tenant architecture, role-based access, subscription billing, and admin tooling your team can operate without engineering support. We favour boring, well-understood technology over trend-chasing, because your uptime shouldn't be an experiment.",
    deliverables: [
      "Product architecture & data modelling",
      "Auth, roles & billing integration",
      "Admin dashboard & internal tooling",
      "API layer with documentation",
      "CI/CD pipeline & staging environment",
    ],
    stack: ["Node.js", "PostgreSQL", "React", "AWS / GCP", "Stripe"],
    timeline: "6–16 weeks",
    goodFor: ["Founders validating a SaaS idea", "Internal tools", "Platform rebuilds"],
  },
  {
    slug: "mobile-apps",
    index: "03",
    name: "Mobile app development",
    short: "Cross-platform apps that feel native.",
    summary:
      "iOS and Android apps from one codebase—offline states, push notifications, and store-ready builds.",
    description:
      "We build with React Native so you ship to both stores from a single codebase without the UX compromises that usually come with it. Offline handling, push notifications, deep links, and analytics are built in from day one, not bolted on before launch.",
    deliverables: [
      "Cross-platform build (iOS & Android)",
      "Offline-first state handling",
      "Push notifications & deep linking",
      "App Store & Play Store submission",
      "Crash reporting & analytics",
    ],
    stack: ["React Native", "Expo", "TypeScript", "Firebase", "REST / GraphQL"],
    timeline: "6–14 weeks",
    goodFor: ["Consumer apps", "Field-service tools", "Companion apps for an existing product"],
  },
  {
    slug: "ecommerce",
    index: "04",
    name: "E-commerce systems",
    short: "Storefronts built to convert and scale.",
    summary:
      "Custom or headless commerce builds—checkout flows, inventory sync, and the details that lower cart abandonment.",
    description:
      "Whether it's a headless storefront on top of Shopify or a fully custom checkout, we optimise for the parts that actually move revenue: page speed, checkout friction, and inventory that never goes out of sync between your warehouse and your website.",
    deliverables: [
      "Storefront design & build",
      "Payment gateway integration",
      "Inventory & order sync",
      "Discount, coupon & loyalty logic",
      "Post-launch conversion tracking",
    ],
    stack: ["Next.js", "Shopify / Medusa", "Razorpay / Stripe", "PostgreSQL"],
    timeline: "4–10 weeks",
    goodFor: ["D2C brands", "B2B ordering portals", "Marketplace MVPs"],
  },
  {
    slug: "api-cloud-devops",
    index: "05",
    name: "API, cloud & DevOps",
    short: "Infrastructure that stays out of your way.",
    summary:
      "API design, cloud architecture, and deployment pipelines that scale predictably and fail loudly, never silently.",
    description:
      "We design APIs that other teams enjoy integrating with, set up cloud infrastructure sized for where you are today with room for where you're going, and build deployment pipelines with real monitoring—so incidents get caught by an alert, not a customer.",
    deliverables: [
      "REST / GraphQL API design",
      "Cloud architecture (AWS / GCP / Azure)",
      "CI/CD pipeline setup",
      "Monitoring, logging & alerting",
      "Infrastructure-as-code handover",
    ],
    stack: ["AWS", "Docker", "Terraform", "GitHub Actions", "Datadog / Grafana"],
    timeline: "2–8 weeks",
    goodFor: ["Scaling engineering teams", "Legacy migrations", "Reliability audits"],
  },
  {
    slug: "product-design",
    index: "06",
    name: "Product design (UI/UX)",
    short: "Interfaces designed around real user behaviour.",
    summary:
      "Research-backed UX, design systems, and interactive prototypes that de-risk engineering before a line of code ships.",
    description:
      "Good design is the cheapest bug fix you'll ever buy. We run lightweight user research, design in component systems so engineering can build faster, and prototype key flows so you can test decisions before committing sprint time to them.",
    deliverables: [
      "User research & flow mapping",
      "Wireframes & interactive prototypes",
      "Component-based design system",
      "Developer handoff documentation",
      "Usability testing round",
    ],
    stack: ["Figma", "Design tokens", "Storybook"],
    timeline: "2–6 weeks",
    goodFor: ["Pre-development validation", "Design system creation", "UX audits"],
  },
  {
    slug: "maintenance-support",
    index: "07",
    name: "Maintenance & support",
    short: "Ongoing care after launch day.",
    summary:
      "Monitoring, security patching, and a real human response time—so launch day isn't the last day we think about your product.",
    description:
      "Software needs upkeep the same way anything running in production does. We offer monitored support plans with defined response times, regular dependency and security updates, and a monthly health report so nothing surprises you.",
    deliverables: [
      "Uptime & error monitoring",
      "Security patching & dependency updates",
      "Monthly performance & health report",
      "Defined SLA response times",
      "Feature-request backlog management",
    ],
    stack: ["Sentry", "Uptime monitoring", "Automated backups"],
    timeline: "Ongoing, monthly retainer",
    goodFor: ["Post-launch products", "Teams without in-house DevOps", "Legacy codebases"],
  },
];

export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  title: string;
  summary: string;
  challenge: string;
  approach: string;
  result: string;
  stats: { label: string; value: string }[];
  tags: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "orchard-retail-platform",
    client: "Orchard Retail",
    sector: "Retail & inventory",
    title: "A single dashboard for 40 stores that used to run on spreadsheets",
    summary:
      "Replaced a patchwork of spreadsheets and phone calls with one inventory and order platform across 40 retail locations.",
    challenge:
      "Store managers tracked stock in local spreadsheets that never matched head office numbers, causing stockouts and duplicate orders every week.",
    approach:
      "We built a custom inventory and ordering platform with real-time sync across locations, role-based dashboards for store and regional managers, and automated low-stock alerts.",
    result:
      "Stockouts dropped and head office got a live view of every location for the first time, cutting manual reconciliation work down to a fraction of what it was.",
    stats: [
      { label: "Stockout incidents", value: "-64%" },
      { label: "Manual reporting time", value: "-80%" },
      { label: "Store locations connected", value: "40" },
    ],
    tags: ["Custom software", "Dashboards", "Multi-location"],
  },
  {
    slug: "fintrail-mobile-app",
    client: "FinTrail",
    sector: "Personal finance",
    title: "A budgeting app that survived its own App Store launch week",
    summary:
      "Built and shipped a cross-platform budgeting app engineered to hold up under a paid-acquisition launch spike.",
    challenge:
      "An early prototype worked for a handful of test users but hadn't been built to handle real signup volume or offline usage on patchy mobile networks.",
    approach:
      "We rebuilt the core on React Native with an offline-first sync layer, load-tested the backend ahead of a planned paid launch, and shipped with crash reporting from day one.",
    result:
      "The app held a 99.9% crash-free session rate through its highest-traffic week and kept syncing correctly for users on unreliable connections.",
    stats: [
      { label: "Crash-free sessions", value: "99.9%" },
      { label: "Launch-week signups handled", value: "18k" },
      { label: "Platforms shipped", value: "iOS & Android" },
    ],
    tags: ["Mobile app", "React Native", "Scalability"],
  },
  {
    slug: "northbridge-b2b-portal",
    client: "Northbridge Supply",
    sector: "B2B wholesale",
    title: "Turning a fax-and-email order process into a self-serve portal",
    summary:
      "Digitised a wholesale ordering process that ran on faxed order forms into a self-service B2B commerce portal.",
    challenge:
      "Business customers placed orders by fax or email, which the sales team then re-typed into an internal system by hand—slow, error-prone, and hard to scale.",
    approach:
      "We designed and built a self-serve B2B ordering portal with account-specific pricing, saved order templates, and direct sync into their existing ERP.",
    result:
      "Order processing time dropped from days to minutes, and the sales team redirected their time from data entry to actual account management.",
    stats: [
      { label: "Order processing time", value: "Days → minutes" },
      { label: "Manual re-entry errors", value: "-91%" },
      { label: "Active accounts onboarded", value: "600+" },
    ],
    tags: ["E-commerce", "B2B portal", "ERP integration"],
  },
];

export type Project = {
  slug: string;
  sector: string;
  title: string;
  summary: string;
  tags: string[];
  liveUrl: string;
};

export const projects: Project[] = [
  {
    slug: "lumiere-eye",
    sector: "Healthcare",
    title: "Lumiere Eye",
    summary: "A polished digital presence for an eye-care brand, designed for clarity, trust, and effortless appointment booking.",
    tags: ["Healthcare", "Website", "Brand experience"],
    liveUrl: "https://lumiere-eye.vercel.app/",
  },
  {
    slug: "finance-tracker",
    sector: "Personal finance",
    title: "Finance Tracker",
    summary: "A clear, focused web app for keeping everyday finances visible and organised.",
    tags: ["Web app", "Fintech", "Dashboard"],
    liveUrl: "https://my-finance-trackerr.vercel.app/",
  },
  {
    slug: "habitflow",
    sector: "Productivity",
    title: "HabitFlow",
    summary: "A purpose-built habit-tracking experience designed to make progress feel simple and motivating.",
    tags: ["Web app", "Productivity", "UX/UI"],
    liveUrl: "https://habittflow.vercel.app/",
  },
  {
    slug: "oakstead-furniture",
    sector: "E-commerce",
    title: "Oakstead Furniture",
    summary: "An inviting furniture storefront built to let products and materials take centre stage.",
    tags: ["E-commerce", "Retail", "Website"],
    liveUrl: "https://oak-stead-furniture.vercel.app/",
  },
  {
    slug: "saffron-smoke",
    sector: "Hospitality",
    title: "Saffron Smoke",
    summary: "A refined restaurant web experience that brings atmosphere, menu, and brand together online.",
    tags: ["Website", "Hospitality", "Brand experience"],
    liveUrl: "https://saffron-smokee.vercel.app/",
  },
  {
    slug: "prompt-manager",
    sector: "AI productivity",
    title: "Prompt Manager",
    summary: "A practical workspace for saving, organising, and reusing AI prompts when they matter.",
    tags: ["AI tools", "Web app", "Productivity"],
    liveUrl: "https://my-prompt-manager.vercel.app/",
  },
];

export const processSteps = [
  {
    step: "01",
    title: "Discover",
    description:
      "We map your goals, users, and constraints before anyone touches a design tool—so we're building the right thing, not just building fast.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "Key flows get prototyped and reviewed with you before engineering starts, so decisions are tested when they're still cheap to change.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Focused sprints with working demos every week, clean architecture, and code review discipline from day one—not bolted on before launch.",
  },
  {
    step: "04",
    title: "Launch & support",
    description:
      "We deploy, monitor, and train your team, then stay on to patch, improve, and answer the phone when something needs attention.",
  },
];

export const stats = [
  { label: "Products shipped", value: "60+" },
  { label: "Average client rating", value: "4.9/5" },
  { label: "Years of combined team experience", value: "20+" },
  { label: "Support response time", value: "< 4 hrs" },
];

export const testimonials = [
  {
    quote:
      "They shipped in weeks what our previous agency quoted six months for, and the code didn't fall apart the moment we asked for a change.",
    name: "Priya Shah",
    role: "Founder, Orchard Retail",
  },
  {
    quote:
      "The team thinks like product people, not just contractors. Every recommendation came with a reason tied back to our actual users.",
    name: "Karan Mehta",
    role: "CEO, FinTrail",
  },
  {
    quote:
      "Support after launch has genuinely been better than when we had an in-house developer. Issues get fixed before we notice them.",
    name: "Ritu Desai",
    role: "Operations Head, Northbridge Supply",
  },
];

export const faqs = [
  {
    question: "How do you price a project?",
    answer:
      "Fixed-scope projects (most websites, MVPs) are quoted after a scoping call, based on deliverables. Ongoing product work runs on a monthly retainer sized to your roadmap. You'll always get a number before we start.",
  },
  {
    question: "Do you work with early-stage startups?",
    answer:
      "Yes—about half our engagements are pre-seed to Series A teams building their first real product. We're comfortable working from a rough idea and helping you scope an MVP that's actually buildable in your budget.",
  },
  {
    question: "Who actually writes the code?",
    answer:
      "A senior engineer stays on your project from kickoff to launch—no handoffs to a different team mid-project. You'll know exactly who's building your product.",
  },
  {
    question: "What happens after launch?",
    answer:
      "Every project can move onto a support retainer: monitoring, security patches, and a defined response time. You're never left with a product nobody understands but you.",
  },
  {
    question: "Can you work with our existing codebase?",
    answer:
      "Often, yes. We start with a short technical audit to understand what's there before quoting new work, rather than assuming a rebuild is the answer.",
  },
];

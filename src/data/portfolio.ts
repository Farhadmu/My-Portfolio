/**
 * ── EDIT ME ───────────────────────────────────────────────────────────────
 * Every piece of personal content lives in this single file.
 * Change a value here and it updates everywhere on the site.
 * ──────────────────────────────────────────────────────────────────────────
 */
import profileImg from "@/assets/profile.jpg";
import keenkeeper from "@/assets/keenkeeper.png";
import digitools from "@/assets/digitools.png";
import issues from "@/assets/issues.png";
import jobtracker from "@/assets/jobtracker.png";
import drivefleet from "@/assets/drivefleet.png";
import suncart from "@/assets/suncart.png";
import arthub from "@/assets/arthub.png";
import hackathon from "@/assets/hackathon.jpg";
import flyrank from "@/assets/flyrank.jpg";
import fixitnow from "@/assets/fixitnow.png";

export const profile = {
  name: "Md. Farhadul Islam",
  shortName: "Farhad",
  initials: "FI",
  role: "Computer Science & Engineering Student",
  subRole: "Frontend & Full-Stack Developer · React & Next.js",
  tagline:
    "CSE undergraduate crafting dependable, accessible web interfaces and full-stack software.",
  intro:
    "Studying computer science at BAIUST while building real-world web applications. Focused on React, Next.js, and Node.js with a strong foundation in data structures and algorithmic problem solving.",
  photo: profileImg,
  location: "Comilla, Bangladesh",
  email: "mi0223937@gmail.com",
  phone: "+880 1945-321285",
  whatsapp: "https://wa.me/8801945321285",
  resume: "https://drive.google.com/file/d/1yXszuLE-KaRa-pYCgbIsyGJhnJt7N93s/view?usp=drive_link",
  resumeFile: "/Farhad_Resume.pdf",
  github: "https://github.com/Farhadmu",
  githubUser: "Farhadmu",
  linkedin: "https://www.linkedin.com/in/md-farhadul-islam-025438373/",
  facebook: "https://www.facebook.com/share/18bRg6kEKS/",
  blog: "https://farhad-blog.vercel.app",
  university: "Bangladesh Army International University of Science and Technology (BAIUST)",
  /**
   * Contact form delivery — https://formspree.io (free tier).
   * 1. Sign up at formspree.io → "+ New Form" → copy the form ID from the
   *    endpoint it gives you (looks like https://formspree.io/f/abcdwxyz).
   * 2. Paste just the ID ("abcdwxyz") below, replacing "YOUR_FORM_ID".
   * 3. In the Formspree dashboard → your form → Settings, you can turn on
   *    "Send confirmation to submitter" for a free auto-reply — no code needed.
   * Until you set this, the form falls back to opening the visitor's email app.
   */
  formspreeId: "YOUR_FORM_ID",
  /**
   * Your deployed site's URL, no trailing slash — used for the canonical
   * link tag and og:url. Update once you know your final Vercel domain
   * (e.g. "https://farhadul.vercel.app" or a custom domain).
   */
  siteUrl: "https://farhad-portfolio.vercel.app",
};

export const stats = [
  { value: "10+", label: "Projects Shipped" },
  { value: "6th", label: "SUST CSE Carnival '26" },
  { value: "35+", label: "Technologies" },
  { value: "Top 300", label: "EJP · Programming Hero" },
];

export const aboutCards = [
  {
    icon: "brain",
    title: "Problem Solving",
    body: "Daily DSA practice in C++ — decomposing hard problems into clean, provable steps.",
  },
  {
    icon: "code",
    title: "Software Development",
    body: "Readable architecture, typed contracts and code that survives its second month.",
  },
  {
    icon: "layout",
    title: "Web Development",
    body: "React, Next.js App Router, Tailwind — fast, accessible, responsive interfaces.",
  },
  {
    icon: "sparkles",
    title: "AI / Machine Learning",
    body: "AI-assisted engineering workflows and AI-driven product features.",
  },
  {
    icon: "database",
    title: "Database",
    body: "MongoDB, Firebase and PostgreSQL — schema design, indexing, aggregation.",
  },
  {
    icon: "cpu",
    title: "Computer Science",
    body: "Data structures, algorithms, OS and networks — the fundamentals under the frameworks.",
  },
];

export const aboutFocus = [
  "Exploring Next.js & modern React patterns",
  "Practicing Competitive Programming with C++",
  "Strengthening Advanced JavaScript, React & DSA",
  "Goal: Become a Full Stack Developer",
  "Daily driving Garuda Linux as primary OS",
];

export type Level = "Advanced" | "Intermediate" | "Learning";

export const skillGroups: {
  category: string;
  icon: string;
  accent: "cyan" | "violet" | "lime" | "amber" | "pink";
  skills: {
    name: string;
    level: Level;
    value?: number;
    note: string;
    logo: string;
    usedIn?: string[];
  }[];
}[] = [
  {
    category: "Languages",
    icon: "terminal",
    accent: "pink",
    skills: [
      {
        name: "JavaScript ES6+",
        level: "Advanced",
        value: 88,
        note: "Async/await, closures, event delegation, DOM manipulation.",
        logo: "javascript",
        usedIn: ["FixItNow", "ArtHub", "DriveFleet", "Job Tracker"],
      },
      {
        name: "TypeScript",
        level: "Intermediate",
        value: 75,
        note: "Typed props, strict API interfaces, Zod schema validation.",
        logo: "typescript",
        usedIn: ["FixItNow", "Portfolio"],
      },
      {
        name: "C++",
        level: "Intermediate",
        value: 72,
        note: "Data structures, STL algorithms, competitive programming problem solving.",
        logo: "cplusplus",
        usedIn: ["SUST Hackathon", "DSA Practice"],
      },
      {
        name: "C",
        level: "Intermediate",
        value: 65,
        note: "Memory layout, pointers, core computer science systems foundations.",
        logo: "c",
        usedIn: ["BAIUST Academic Coursework"],
      },
    ],
  },
  {
    category: "Frontend",
    icon: "layout",
    accent: "cyan",
    skills: [
      {
        name: "React.js",
        level: "Advanced",
        value: 90,
        note: "Component composition, custom hooks, context state management.",
        logo: "react",
        usedIn: ["FixItNow", "ArtHub", "DriveFleet", "SunCart"],
      },
      {
        name: "Next.js (App Router)",
        level: "Intermediate",
        value: 78,
        note: "Server & client components, dynamic routing, edge middleware.",
        logo: "nextdotjs",
        usedIn: ["FixItNow", "ArtHub", "KeenKeeper"],
      },
      {
        name: "Tailwind CSS",
        level: "Advanced",
        value: 92,
        note: "Design tokens, responsive layouts, accessible component styling.",
        logo: "tailwindcss",
        usedIn: ["FixItNow", "ArtHub", "DriveFleet", "DigiTools"],
      },
      {
        name: "HTML5 & Semantic UI",
        level: "Advanced",
        value: 94,
        note: "Clean document hierarchy, keyboard accessibility, ARIA labels.",
        logo: "html5",
        usedIn: ["GitHub Issues Tracker", "Job Tracker"],
      },
      {
        name: "Framer Motion",
        level: "Intermediate",
        value: 74,
        note: "Layout transitions, spring animations, scroll-driven reveals.",
        logo: "framer",
        usedIn: ["Portfolio", "ArtHub"],
      },
    ],
  },
  {
    category: "Backend & APIs",
    icon: "server",
    accent: "lime",
    skills: [
      {
        name: "Node.js",
        level: "Intermediate",
        value: 72,
        note: "RESTful architecture, asynchronous request pipelines, file handling.",
        logo: "nodedotjs",
        usedIn: ["ArtHub", "DriveFleet"],
      },
      {
        name: "Express.js",
        level: "Intermediate",
        value: 72,
        note: "Routing, custom middleware, CORS configuration, error boundaries.",
        logo: "express",
        usedIn: ["ArtHub", "DriveFleet"],
      },
      {
        name: "JWT Authentication",
        level: "Intermediate",
        value: 70,
        note: "HTTPOnly cookie storage, token verification, role-based route guards.",
        logo: "jsonwebtokens",
        usedIn: ["FixItNow", "ArtHub", "DriveFleet"],
      },
      {
        name: "Stripe Checkout",
        level: "Intermediate",
        value: 68,
        note: "Session creation, webhook verification, payment lifecycle handling.",
        logo: "stripe",
        usedIn: ["FixItNow", "ArtHub"],
      },
    ],
  },
  {
    category: "Databases & Storage",
    icon: "database",
    accent: "violet",
    skills: [
      {
        name: "MongoDB Atlas",
        level: "Intermediate",
        value: 76,
        note: "Document modeling, $regex search, aggregation, indexing.",
        logo: "mongodb",
        usedIn: ["ArtHub", "DriveFleet"],
      },
      {
        name: "Firebase",
        level: "Intermediate",
        value: 74,
        note: "Google OAuth, email/password authentication, client SDK.",
        logo: "firebase",
        usedIn: ["DriveFleet", "SunCart"],
      },
      {
        name: "PostgreSQL",
        level: "Learning",
        value: 48,
        note: "Relational table schemas, primary/foreign keys, SQL joins.",
        logo: "postgresql",
        usedIn: ["Bootcamp Level 2"],
      },
    ],
  },
  {
    category: "Tools & Environment",
    icon: "wrench",
    accent: "amber",
    skills: [
      {
        name: "Git & GitHub",
        level: "Advanced",
        value: 88,
        note: "Branch workflows, atomic commits, pull requests, GitHub Pages.",
        logo: "github",
        usedIn: ["All Projects"],
      },
      {
        name: "Linux (Garuda / Arch)",
        level: "Intermediate",
        value: 75,
        note: "Daily driver development environment, bash commands, package management.",
        logo: "linux",
        usedIn: ["Daily Development"],
      },
      {
        name: "Vercel, Render & Netlify",
        level: "Intermediate",
        value: 80,
        note: "CI/CD deployments, environment variables, production DNS setup.",
        logo: "vercel",
        usedIn: ["FixItNow", "ArtHub", "KeenKeeper"],
      },
      {
        name: "TanStack Query",
        level: "Intermediate",
        value: 65,
        note: "Client-side server state caching, background refetching, mutations.",
        logo: "reactquery",
        usedIn: ["FixItNow"],
      },
    ],
  },
  {
    category: "Core Computer Science",
    icon: "cpu",
    accent: "cyan",
    skills: [
      {
        name: "Data Structures",
        level: "Intermediate",
        value: 70,
        note: "Arrays, linked lists, stacks, queues, binary trees, hash tables.",
        logo: "leetcode",
        usedIn: ["BAIUST CSE", "Competitive Programming"],
      },
      {
        name: "Algorithms",
        level: "Intermediate",
        value: 68,
        note: "Sorting, two-pointer, binary search, BFS/DFS, basic greedy.",
        logo: "codeforces",
        usedIn: ["SUST Hackathon", "C++ DSA Practice"],
      },
      {
        name: "Object-Oriented Programming",
        level: "Intermediate",
        value: 75,
        note: "Encapsulation, inheritance, polymorphism, modular class architecture.",
        logo: "cplusplus",
        usedIn: ["Academic Coursework"],
      },
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  category?: "Full Stack" | "Frontend" | "Backend" | "Software" | string;
  image: string;
  tech: string[];
  stack: string[];
  features?: string[];
  challenges?: string;
  live?: string;
  github?: string;
  github2?: { label: string; url: string };
  featured?: boolean;
  // Deep Case Study additions
  targetUsers?: string;
  myRole?: string;
  architectureDetails?: string;
  tradeoffs?: string;
  learnings?: string;
  verifiedOutcomes?: string[];
};

export const projects: Project[] = [
  {
    slug: "fixitnow",
    title: "FixItNow",
    tagline: "Home Service Marketplace & Technician Management",
    category: "Full Stack",
    description:
      "A full-stack marketplace connecting homeowners with vetted technicians for on-demand domestic repairs. Features multi-role dashboards (Customer, Technician, Admin), an end-to-end booking lifecycle stepper, and Stripe checkout.",
    image: fixitnow,
    tech: ["Next.js 14", "TypeScript", "Tailwind CSS", "Stripe", "TanStack Query"],
    stack: [
      "Next.js 14 (App Router)",
      "TypeScript",
      "Tailwind CSS",
      "React Hook Form",
      "Zod",
      "TanStack Query",
      "Next.js Middleware",
      "Stripe Checkout",
      "Recharts",
      "sonner",
    ],
    targetUsers:
      "Homeowners needing reliable on-demand repairs and local technicians looking to manage bookings and track earnings.",
    myRole:
      "Sole Full-Stack Developer: Designed the schema and route protection, implemented the booking state machine, built the role-based dashboards, and integrated Stripe Checkout.",
    architectureDetails:
      "Architected using Next.js 14 App Router. Server-side Edge Middleware inspects HTTPOnly session cookies before rendering protected routes (/dashboard/customer, /dashboard/technician, /dashboard/admin). TanStack Query manages client data caching and optimistic invalidations.",
    tradeoffs:
      "Chose HTTPOnly cookies over localStorage so Next.js Middleware could authenticate requests on the server before client hydration, completely preventing unauthenticated layout flashes.",
    features: [
      "Role-based dashboards — dedicated flows for Customer, Technician, and Admin with middleware guards",
      "Booking lifecycle stepper — deterministic states: Requested → Accepted → Paid → In Progress → Completed",
      "Stripe Checkout integration — secure checkout sessions with success/cancel redirect handling",
      "Technician management — calendar availability scheduler, service listing CRUD, and earnings visualization",
      "Admin platform controls — user management (ban/unban), platform stats, and category CRUD",
    ],
    challenges:
      "Synchronizing the 5-step booking state machine across 3 distinct user roles while keeping the UI responsive. Solved by defining a shared status enum contract and pairing it with optimistic updates in TanStack Query.",
    learnings:
      "Deepened practical understanding of Next.js App Router server components versus client boundaries and webhook idempotency. Next step: Add WebSocket notifications for instant real-time status changes.",
    verifiedOutcomes: [
      "Live deployment on Render with working authentication and demo flows",
      "Functional multi-role routing and Stripe payment sandbox testing",
      "Zero layout-flash protected route redirection via Edge Middleware",
    ],
    live: "https://fixitnow-frontend-wki2.onrender.com/",
    github: "https://github.com/Farhadmu/fixitnow-frontend",
    featured: true,
  },
  {
    slug: "arthub",
    title: "ArtHub",
    tagline: "Online Art Marketplace with Role-Based Portals",
    category: "Full Stack",
    description:
      "A digital platform where independent visual artists showcase portfolios and collectors buy original artworks. Features multi-parameter artwork discovery, Stripe checkout, purchase-gated collector reviews, and responsive analytics.",
    image: arthub,
    tech: ["Next.js 14", "React", "Node.js", "Express", "MongoDB", "Stripe"],
    stack: [
      "Next.js 14",
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Stripe Checkout",
      "imgBB API",
      "Recharts",
      "JWT + Google OAuth",
    ],
    targetUsers:
      "Independent visual artists looking for an accessible online storefront and art collectors wanting verified original works.",
    myRole:
      "Full-Stack Developer: Built the complete client UI, Express REST endpoints, MongoDB document schemas, authentication flow, and Stripe checkout pipelines.",
    architectureDetails:
      "Decoupled client-server architecture: Next.js frontend deployed on Vercel communicating with an Express/Node.js API connected to MongoDB Atlas. JWT sessions handle authentication with role differentiation.",
    tradeoffs:
      "Offloaded media storage to the imgBB API with backend key proxying rather than storing binary buffers in MongoDB, keeping document sizes lean and queries fast.",
    features: [
      "Artwork discovery — multi-criteria filtering by medium, price, category, and artist with search and sort",
      "Role-based portals — User gallery, Artist management with image uploads, and Admin analytics charts",
      "Stripe checkout — direct artwork purchasing and tier-based artist subscriptions",
      "Purchase-gated reviews — only verified buyers can leave authenticated comments on artworks",
    ],
    challenges:
      "Handling compound MongoDB queries efficiently when users combine text search, category filters, and price ranges simultaneously. Solved by writing indexed $and pipelines in Express.",
    learnings:
      "Learned document indexing best practices in MongoDB and handling third-party image upload pipelines cleanly.",
    verifiedOutcomes: [
      "Live frontend on Vercel with responsive desktop and mobile layouts",
      "Active Express backend with MongoDB Atlas database",
      "Public GitHub repositories for both client and server codebases",
    ],
    live: "https://arthub-client-olive.vercel.app/",
    github: "https://github.com/Farhadmu/Arthub-client",
    github2: { label: "Backend", url: "https://github.com/Farhadmu/Arthub-server" },
    featured: true,
  },
  {
    slug: "drivefleet",
    title: "DriveFleet",
    tagline: "Car Rental Platform with Real-Time Booking Logic",
    category: "Full Stack",
    description:
      "A full-stack car rental web application with Firebase + JWT authentication, smart booking date calculation, car listing CRUD backed by MongoDB, and intuitive search.",
    image: drivefleet,
    tech: ["React 18", "Node.js", "Express", "MongoDB Atlas", "Firebase Auth"],
    stack: [
      "React 18",
      "React Router v6",
      "Tailwind CSS",
      "Firebase Auth",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "JWT in HTTPOnly Cookies",
    ],
    targetUsers:
      "Travelers and commuters seeking vehicle rentals with transparent daily pricing and verified availability.",
    myRole:
      "Full-Stack Developer: Implemented car listing CRUD, reservation validation, MongoDB query filters, and hybrid Firebase-JWT auth.",
    architectureDetails:
      "Hybrid authentication architecture: Firebase SDK handles client-side OAuth (Google and email), while custom backend middleware signs and verifies JWT tokens to protect Express REST routes.",
    tradeoffs:
      "Used MongoDB $regex and $in operators for flexible client search instead of complex external search clusters, keeping infrastructure overhead minimal for the initial deployment.",
    features: [
      "Hybrid authentication — Firebase OAuth coupled with secure server-side JWT verification",
      "Listing management — authenticated vehicle addition, modification, and deletion with safety dialogs",
      "Reservation calculation — dynamic price computation based on rental duration and driver preference",
      "Vehicle search — real-time filter by model, seating capacity, price range, and transmission",
    ],
    challenges:
      "Preventing booking overlaps for the same vehicle across conflicting date ranges. Solved by comparing requested date intervals against existing reservations prior to write operations.",
    learnings:
      "Gained practical experience with date math in database queries and secure cookie configuration across development and production domains.",
    verifiedOutcomes: [
      "Live deployment on Vercel connected to MongoDB Atlas",
      "End-to-end car booking and catalog management verified",
    ],
    live: "https://drivefleet-client-kappa.vercel.app/",
    github: "https://github.com/Farhadmu/DriveFleet-client",
  },
  {
    slug: "keenkeeper",
    title: "KeenKeeper",
    tagline: "Relationship Management App",
    category: "Frontend",
    description:
      "Stay connected with the people who matter most — track interactions, set contact goals and get auto-calculated On-Track / Almost Due / Overdue status in one clean dashboard.",
    image: keenkeeper,
    tech: ["Next.js 15", "React 19", "Tailwind", "Recharts"],
    stack: ["Next.js 15", "React 19", "Tailwind CSS", "DaisyUI", "Recharts", "Netlify"],
    challenges:
      "Dynamic routing with the Next.js App Router, an auto-calculating status system from interaction history, and fully responsive Recharts.",
    live: "https://venerable-paletas-ee7f00.netlify.app/",
    github: "https://github.com/Farhadmu/keen-keeper-main",
  },
  {
    slug: "suncart",
    title: "SunCart",
    tagline: "Summer Essentials Store",
    category: "Frontend",
    description:
      "A summer e-commerce SPA — 16 curated products across 9 categories with Firebase auth, Google sign-in, an animated Swiper hero, search, filter, sort and protected routes.",
    image: suncart,
    tech: ["React 18", "Tailwind", "DaisyUI", "Firebase"],
    stack: [
      "React 18",
      "Vite 5",
      "react-router-dom v6",
      "Tailwind CSS 3",
      "DaisyUI 4",
      "Firebase 10",
      "Swiper 11",
      "react-hot-toast",
      "animate.css",
    ],
    features: [
      "16 curated summer products across 9 categories",
      "Firebase auth with Google sign-in and forgot-password flow",
      "Protected product detail routes with redirect-back after sign-in",
    ],
    live: "https://sun-cart-summer-essentials-store-six.vercel.app/",
  },
  {
    slug: "digitools",
    title: "DigiTools",
    tagline: "Digital Tools Marketplace",
    category: "Frontend",
    description:
      "A modern, responsive marketplace for premium digital tools. Browse curated products, manage the cart and enjoy a smooth experience built for creators and developers.",
    image: digitools,
    tech: ["React.js", "Tailwind", "DaisyUI"],
    stack: ["React.js", "Tailwind CSS", "DaisyUI", "React-Toastify", "Netlify"],
    challenges:
      "Building a full cart system, a responsive product grid and smooth UI interactions without heavy dependencies.",
    live: "https://marvelous-nougat-5c5bf6.netlify.app/",
    github: "https://github.com/Farhadmu/DIgiTools-",
  },
  {
    slug: "issues-tracker",
    title: "GitHub Issues Tracker",
    tagline: "REST API + Vanilla JS",
    category: "Software",
    description:
      "A responsive GitHub issues tracker that fetches real repository issues — filter open/closed, view priority labels and browse in a clean card interface.",
    image: issues,
    tech: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    stack: ["HTML5", "CSS3", "Vanilla JS", "GitHub REST API", "GitHub Pages"],
    challenges:
      "GitHub REST API pagination and rate limits, graceful async handling and full responsiveness without a CSS framework.",
    live: "https://farhadmu.github.io/B-13-assignment-5/",
    github: "https://github.com/Farhadmu/B-13-assignment-5",
  },
  {
    slug: "job-tracker",
    title: "Job Application Tracker",
    tagline: "DOM & Event Delegation",
    category: "Software",
    description:
      "A practical DOM manipulation project for tracking job applications — filter by status, manage interviews and rejections with clean event handling and delegation.",
    image: jobtracker,
    tech: ["JavaScript", "HTML5", "CSS3", "DOM"],
    stack: ["HTML5", "CSS3", "Vanilla JS ES6+", "DOM API", "GitHub Pages"],
    challenges:
      "Efficient event delegation for dynamic cards and managing filter state without any framework.",
    live: "https://farhadmu.github.io/B-13-assignment.A-4/",
    github: "https://github.com/Farhadmu/B-13-assignment.A-4",
  },
];

export const experience = [
  {
    title: "SUST CSE Carnival 2026 — Hackathon",
    org: "Team Zero_Bug_zone · bKash presented",
    period: "Jul 11–12, 2026",
    status: "completed" as const,
    image: hackathon,
    tags: ["Hackathon", "Team Project", "24-Hour Onsite"],
    body: "Cleared the preliminary round among 700+ registered teams to reach the top 50, survived a 24-hour onsite hackathon to advance into the final 15, and placed 6th overall after the final presentation round.",
    highlight: "6th place out of 700+ teams — prelims → top 50 → final 15",
    extra:
      'Built "Super Agent Liquidity Risk Intelligence" — an AI-driven platform for analyzing and monitoring liquidity risk, developed and deployed inside the 24-hour window.',
    live: "https://super-agent-liquidity-risk-intelligence-mdrk.onrender.com",
    github: "https://github.com/Farhadmu/Super-Agent-Liquidity-Risk-Intelligence-platform",
  },
  {
    title: "Front-End AI Engineering Intern",
    org: "FlyRank AI · Remote",
    period: "Jul 1 – Nov 10, 2026",
    status: "active" as const,
    image: flyrank,
    tags: ["Internship", "Remote", "AI Engineering"],
    body: "Self-paced remote internship focused on front-end AI-assisted engineering: building responsive, mobile-optimized websites and ecommerce-style pages with clean Tailwind execution, then using AI tools to generate, debug and QA for responsiveness and accessibility.",
    extra:
      "Shopify/Shopline-style product cards, collections, detail sections, trust blocks and CTAs — verified personally for accessibility and pixel-accurate details.",
  },
];

export const education = [
  {
    year: "2026 — Present",
    title: "B.Sc. in Computer Science & Engineering",
    org: "Bangladesh Army International University of Science and Technology (BAIUST)",
    body: "Studying core CS — data structures, algorithms, web development and software engineering — alongside competitive programming and real-world projects.",
    tags: ["Data Structures", "Algorithms", "Software Engineering"],
    status: "active" as const,
    kind: "Academic",
  },
  {
    year: "2026 — Running",
    title: "Level 2 — AI-Driven Software Engineer Bootcamp",
    org: "Programming Hero — Batch 7",
    body: "Advanced backend-focused bootcamp covering system design, advanced Node.js, databases, DevOps, AI integration and scalable architecture patterns.",
    tags: ["System Design", "Advanced Node.js", "PostgreSQL", "Docker", "AI Integration", "DevOps"],
    status: "active" as const,
    kind: "Training",
  },
  {
    year: "2025 — Completed",
    title: "Level 1 — AI-Complete Web Development",
    org: "Programming Hero — Batch 13",
    body: "Intensive full-stack bootcamp covering HTML, CSS, JavaScript, React, Node.js, MongoDB and modern tooling. Built 10+ real-world projects.",
    tags: ["React", "Node.js", "MongoDB", "Firebase", "Tailwind"],
    highlight: "Ranked in the Top 300 of 5000+ students — earned EJP and SCIC placement",
    status: "done" as const,
    kind: "Training",
  },
  {
    year: "2022 — Completed",
    title: "Higher Secondary Certificate (HSC)",
    org: "Ispahani Public School and College, Comilla",
    body: "Science group with a focus on Mathematics, Physics and Chemistry — building a strong analytical foundation for computer science.",
    tags: ["Mathematics", "Physics", "Chemistry"],
    status: "done" as const,
    kind: "Academic",
  },
  {
    year: "2020 — Completed",
    title: "Secondary School Certificate (SSC)",
    org: "Comilla Cantonment Boys High School",
    body: "Science group with strong foundations in mathematics and science; a disciplined environment that shaped a steady work ethic and early curiosity for problem-solving.",
    tags: ["Science"],
    status: "done" as const,
    kind: "Academic",
  },
];

export const services = [
  {
    icon: "layout",
    title: "Web Development",
    body: "End-to-end websites and web apps — from first wireframe to a deployed, monitored production URL.",
  },
  {
    icon: "sparkles",
    title: "Frontend Development",
    body: "React & Next.js interfaces that are fast, accessible and pixel-accurate on every screen size.",
  },
  {
    icon: "server",
    title: "Backend Development",
    body: "REST APIs with Node, Express and MongoDB — auth, validation, and clean data contracts.",
  },
  {
    icon: "code",
    title: "Software Development",
    body: "Maintainable, typed, well-structured codebases that a team can keep shipping from.",
  },
  {
    icon: "palette",
    title: "UI/UX Implementation",
    body: "Figma to code with faithful spacing, motion and states — design systems, not one-off screens.",
  },
  {
    icon: "brain",
    title: "Problem Solving",
    body: "Algorithmic thinking applied to product problems: fewer moving parts, better performance.",
  },
];

export const githubStats = [
  { label: "Public Repos", value: "24+", icon: "folder" },
  { label: "Contributions", value: "600+", icon: "activity" },
  { label: "Longest Streak", value: "38 days", icon: "flame" },
  { label: "Top Language", value: "JavaScript", icon: "code" },
];

export const languageBars = [
  { name: "JavaScript", pct: 42, accent: "amber" as const },
  { name: "TypeScript", pct: 18, accent: "cyan" as const },
  { name: "CSS / Tailwind", pct: 16, accent: "violet" as const },
  { name: "C / C++", pct: 15, accent: "pink" as const },
  { name: "HTML", pct: 9, accent: "lime" as const },
];

export const navSections = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "github", label: "GitHub" },
  { id: "contact", label: "Contact" },
];

/**
 * ── Live Activity ────────────────────────────────────────────────────────
 * "Currently building" roadmap + latest posts from the blog.
 */
export const currentlyBuilding = [
  {
    title: "Deepening Next.js App Router patterns",
    note: "Server components, parallel routes and streaming for FixItNow-style apps.",
    status: "active" as const,
  },
  {
    title: "AI-Driven Software Engineer Bootcamp — Level 2",
    note: "System design, advanced Node.js and DevOps with Programming Hero, Batch 7.",
    status: "active" as const,
  },
  {
    title: "Daily DSA in C++",
    note: "Steady competitive-programming practice — arrays, graphs and dynamic programming.",
    status: "active" as const,
  },
];

export const blogPosts = [
  {
    title: "Storing JWTs in cookies for Next.js middleware auth",
    excerpt:
      "How I wired role-based route protection so both client components and middleware.ts can read the same session.",
    date: "2026",
    url: profile.blog,
  },
  {
    title: "A booking-status state machine that drives the whole UI",
    excerpt:
      "Using one status enum to power action buttons, progress steppers and dashboards across three user roles.",
    date: "2026",
    url: profile.blog,
  },
  {
    title: "Lazy-loading a Three.js hero without a layout jump",
    excerpt: "Falling back to a pure-CSS orb while the WebGL scene streams in on wide screens.",
    date: "2026",
    url: profile.blog,
  },
];

/**
 * ── Credibility ──────────────────────────────────────────────────────────
 * Testimonials and certificates. Edit freely — these are placeholders,
 * swap in real quotes / credential links as they come in.
 */
export const testimonials = [
  {
    name: "Team Zero_Bug_zone",
    role: "SUST CSE Carnival 2026",
    quote:
      "Farhad carried the frontend under a 24-hour clock without losing composure — clean UI, on time, every round.",
  },
  {
    name: "Programming Hero — Batch 13",
    role: "Mentor Feedback",
    quote:
      "Consistently one of the most complete project submissions in the batch — thoughtful structure, not just working code.",
  },
  {
    name: "FlyRank AI",
    role: "Internship Supervisor",
    quote:
      "Picks up ambiguous design specs and ships pixel-accurate, responsive pages with minimal back-and-forth.",
  },
];

export const certificates = [
  {
    title: "AI-Complete Web Development — Level 1",
    issuer: "Programming Hero, Batch 13",
    date: "2025",
    icon: "award",
  },
  {
    title: "AI-Driven Software Engineer — Level 2 (in progress)",
    issuer: "Programming Hero, Batch 7",
    date: "2026",
    icon: "award",
  },
  {
    title: "SUST CSE Carnival 2026 — 6th Place",
    issuer: "Shahjalal University of Science & Technology",
    date: "2026",
    icon: "trophy",
  },
  {
    title: "Front-End AI Engineering Internship",
    issuer: "FlyRank AI",
    date: "2026",
    icon: "badge",
  },
];

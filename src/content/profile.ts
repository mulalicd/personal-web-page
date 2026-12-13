/**
 * profile.ts — single source of truth for every fact about Davor Mulalić
 * shown on the site or given to the chatbot (Commander M-7, project P-2).
 *
 * Sources, in order of authority (project CONSTITUTION.md P-2):
 *   1. LinkedIn profile export (2026-09-26)
 *   2. Davor_Mulalic_CV.pdf (private storage bucket `cv`)
 *   3. Director decisions recorded in CONSTITUTION.md P-3
 * Do not add a fact here that cannot be traced to one of them.
 *
 * Framework-free on purpose: imported by React (Vite) and by the Deno
 * Edge Function `chat-assistant`. Keep the `.ts` extension in imports.
 */
import type { Profile } from "../types/index.ts";

export const profile: Profile = {
  name: "Davor Mulalić",
  headline: "C-Level AI Leader",
  // Mandate v4.2 (2026-12-13), Director decisions K2/K4/K5 — CONSTITUTION.md P-3.
  roleLine: "C-Level Leader across 10 industries · Practical AI with measurable results · 25+ years in general management",
  availability: "Selective advisory engagements · alongside my role as CEO of IDSS",
  intro:
    "For 25+ years I have led organisations at C-level across 10 industries: manufacturing, construction materials, " +
    "logistics, sales, finance & banking, microfinance, medical & pharma, holding companies, NGOs and education. " +
    "I know how businesses actually work, where the time and money leak, and how to fix it. Today I use AI to fix " +
    "it faster: with AI coding tools I have personally built 35+ live web apps, from business-problem simulators " +
    "and leadership tools to HR, finance, quality and scheduling systems. I help owners and managers in any " +
    "industry do the same.",
  location: "Sarajevo, Bosnia and Herzegovina",
  email: "mulalic.davor@outlook.com",
  phoneDisplay: "+387 (0)61 787 331",
  phoneHref: "tel:+38761787331",
  linkedinUrl: "https://www.linkedin.com/in/davormulalic/",
  websiteUrl: "https://mulalic.ai-studio.wiki",

  // Director decision K5/Q2 (2026-12-13): the 10 industries, in the mandate's order.
  // Used by the hero chips AND the "How I can help" strip.
  industries: [
    "Manufacturing",
    "Construction materials",
    "Logistics",
    "Sales",
    "Finance & Banking",
    "Microfinance",
    "Medical & Pharma",
    "Holding",
    "NGO",
    "Education",
  ],

  // Mandate v4.2 §6.1 + Q1 (25+, not 29+). The old Xylon operating-income figure is withdrawn (K3).
  heroMetrics: [
    { value: "25+", label: "Years Experience", barPercentage: 85, color: "primary" },
    { value: "10", label: "Industries", barPercentage: 80, color: "accent" },
    { value: "35+", label: "Live web apps built", barPercentage: 100, color: "purple" },
    { value: "€11M+", label: "Contracts secured", barPercentage: 75, color: "amber" },
  ],

  // Director decision 2026-09-26 (Sprint 02): three eras, one orbit each in the hero.
  careerEras: [
    { id: "finance", name: "Finance & Operations", period: "1997 – 2013", color: "primary" },
    { id: "industry", name: "Industry & Global Business", period: "2013 – 2020", color: "purple" },
    { id: "education", name: "Education & AI Leadership", period: "2020 – today", color: "accent" },
  ],

  aboutParagraphs: [
    "Executive Leader and expert in AI Strategy and Digital Transformation with over 25 years of experience " +
      "driving growth, innovation, and operational excellence. In my roles as CEO and Managing Director, I have a " +
      "proven track record of delivering strong financial results, including leading a 197-person manufacturer and " +
      "building a medical-supply distributor from zero to €2M a year.",
    "Leveraging my deep understanding of business needs and emerging technologies, I bridge traditional leadership " +
      "with AI-powered solutions, creating strategic roadmaps, implementing no-code AI tools, and enabling data-driven " +
      "decision-making that accelerates sustainable growth.",
    "A skilled negotiator and relationship builder, I have secured contracts exceeding €11M and cultivated long-term " +
      "partnerships with key clients and suppliers. My initiatives have driven a 50% increase in employee engagement, " +
      "demonstrating my ability to combine results-driven leadership with people-centered management.",
    "Beyond the boardroom, I am a devoted husband, proud father, and active philanthropist. Guided by personal values, " +
      "I believe that empathy, meaningful relationships, and giving back to the community are essential for lasting " +
      "professional and personal success. Today, I focus on helping organizations navigate the era of AI " +
      "transformation—turning strategic vision into tangible business outcomes while fostering human-centered, " +
      "future-ready leadership.",
  ],

  // Director decision 2026-09-26: 500+ = professionals led across the whole career (kept: a real value).
  // Mandate v4.2 §6.5: "Operating Income" and "Revenue Boost" replaced.
  aboutMetrics: [
    { value: "25+", label: "Years Experience", barPercentage: 85, color: "primary" },
    { value: "35+", label: "Live web apps built", barPercentage: 95, color: "accent" },
    { value: "€3M → €12M", label: "Microfinance portfolio", barPercentage: 90, color: "purple" },
    { value: "500+", label: "Professionals Led (career)", barPercentage: 70, color: "amber" },
  ],

  competencies: [
    "Leadership & Future-Ready Management",
    "AI Strategy & Digital Transformation",
    "Workforce Development & Team Building",
    "Business Strategy & Sales Development",
    "Financial & Production Management",
    "Project Management",
    "School Management",
    "Complex Problem Solving",
    "Strong Decision Making",
    "Client Acquisition",
    "New Market Penetration",
    "Creative Design & Innovation",
  ],

  education: [
    {
      degree: "Master of International Business",
      institution: "Cambridge International Business Study",
      period: "2015 – 2017",
    },
    {
      degree: "Doctor of Veterinary Medicine",
      institution: "Veterinary Faculty Sarajevo",
      period: "1991 – 1999",
    },
  ],

  // Trophy Room (Sprint 03). Rarity = Director decision 2026-09-26.
  trophies: [
    {
      rarity: "legendary",
      icon: "🏆",
      headline: "2025",
      title: "Business Leader for Sustainable Development in BiH",
      period: "2025",
      source: "Internationale Deutsche Schule Sarajevo — Winner, Small Company category, thematic area “People”",
      detail:
        "Bosnia and Herzegovina’s highest national recognition for sustainable leadership, awarded by UNDP, the United Nations, the Embassy of Sweden and the Foreign Trade Chamber of BiH",
    },
    {
      rarity: "epic",
      icon: "🎯",
      headline: "673%",
      title: "Net Profit Growth — €51K → €394K",
      period: "Jul 2018 – Jul 2019",
      source: "CEO / Managing Director & COO, Blue Trade Ltd. (Krautz-Temax Group)",
      detail: "Strategic business plans for three divisions, delivered over 18 months",
    },
    {
      rarity: "epic",
      icon: "📈",
      // Mandate v4.2 §6.5 + K3/K5/Q6 (2026-12-13).
      headline: "€15M",
      title: "Wood-flooring manufacturer, 197 people, 7 departments",
      period: "Apr 2015 – Feb 2018",
      source: "CEO / COO — Assistant General Manager to the Group Owner, Xylon Corporation Ltd. (Plena Group)",
      detail: "Annual revenue of €15M and a 20% reduction in production costs",
    },
    {
      rarity: "rare",
      icon: "🤝",
      headline: "€11M+",
      title: "Contracts Secured",
      period: "Career total",
      source: "Long-term partnerships with key clients and suppliers",
      detail: "Negotiated across his executive career",
    },
    {
      rarity: "rare",
      icon: "🎓",
      headline: "220%",
      title: "Enrollment Growth — 80 → 256 students",
      period: "Aug 2020 – Aug 2025",
      source: "CEO / Managing Director, Internationale Deutsche Schule Sarajevo & International Montessori House",
      detail: "Strategic development plans and predictive analytics",
    },
  ],

  // Director decision 2026-09-26 (Sprint 03): founder badge for his own service.
  ventures: [
    {
      name: "Vibe-Coding Journal",
      role: "Creator",
      tagline: "Daily intelligence digest for vibe-coders",
      description:
        "A daily intelligence digest with a University, a Dictionary, an Assistant and a Prompt School for people who build software by directing AI coding tools.",
      url: "https://vbj.ai-studio.wiki/",
    },
  ],

  // Poster cards (Director, 2026-12-13): screenshots = the app's own public start page in
  // black-and-white, checked for personal data (Parent Guide: start page with a pupil photo,
  // child photo approved for public use by the Director). Internal systems: Unsplash photo
  // (Unsplash License, source in poster.photo), lock badge. Subtitles: the problem each
  // app solves, from the app's own start page or the Director's texts (2026-12-13).
  // Mandate v4.2 §6.2 (2026-12-13). Every PUBLIC link was opened on 2026-12-13 and
  // checked for personal data of staff, students, parents or clients: none found.
  // The timetable app is not linked (needs the Director's approval).
  aiAtWork: {
    heading: "I don't just advise on AI. I build with it.",
    intro: "35+ live web apps, personally built with AI coding tools. No developer team, no software licences.",
    groups: [
      {
        title: "Business & leadership tools",
        apps: [
          {
            name: "AISBP Operational Intelligence System",
            description: "50 business problems in 10 industries, simulation or your own data",
            url: "https://aisbpwa.ai-studio.wiki/",
            note: "login after purchase",
            // Built with: verified 2026-12-13 in the live app's bundle (react-dom, supabase
            // createClient) and response headers (Server: Vercel). Portrait ONLY here.
            poster: { headline: ["50 problems", "10 industries"], portrait: true, builtWith: ["React", "Supabase", "Vercel"] },
          },
          {
            name: "The Leadership Matrix™",
            description: "AI-generated crisis simulations with an AI coach",
            url: "https://lm.ai-studio.wiki/",
            // Built with: verified 2026-12-13 on the live app (bundle markers and Server header).
            poster: { image: "/ai-at-work/leadership-matrix.webp", builtWith: ["React", "Supabase", "Vercel"] },
          },
          {
            name: "BGT – Business Governance Tool",
            description: "Turns 5 plain questions into one structured prompt",
            url: "https://bgt.ai-studio.wiki/",
            // Built with: verified 2026-12-13 in the live app (_next/static + react-dom, Server: Vercel).
            poster: {
              headline: ["Governance", "in 5 questions"],
              image: "/ai-at-work/bgt.webp",
              builtWith: ["Next.js", "React", "Vercel"],
            },
          },
          {
            name: "Vibe-Coding Journal",
            description: "Daily intelligence digest, university, dictionary and prompt school",
            url: "https://vbj.ai-studio.wiki/",
            // Built with: verified 2026-12-13 on the live app (bundle markers and Server header).
            poster: { image: "/ai-at-work/vibe-coding-journal.webp", builtWith: ["Next.js", "React", "Vercel"] },
          },
          {
            name: "Clinical Predict AI",
            description: "Clinical decision-support demo",
            url: "https://vitalguard-ai.vercel.app/",
            // Built with: verified 2026-12-13 on the live app (bundle markers and Server header).
            poster: { image: "/ai-at-work/clinical-predict.webp", builtWith: ["React", "Supabase", "Vercel"] },
          },
        ],
      },
      {
        title: "Operations systems in daily use",
        apps: [
          {
            name: "HR & payroll moderation",
            description: "Payroll and HR changes need a check before they are final.",
            poster: { photo: { src: "https://images.unsplash.com/photo-1642043175009-5997b3a078d8?auto=format&fit=crop&q=80&w=800", source: "https://unsplash.com/photos/a-calculator-sitting-on-top-of-a-pile-of-papers-741iShluYhk", license: "Unsplash License" } },
          },
          {
            name: "Financial dashboard",
            description: "Management needs one up-to-date view of the finances.",
            poster: { photo: { src: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800", source: "https://unsplash.com/photos/turned-on-black-and-grey-laptop-computer-mcSDtbWXUZU", license: "Unsplash License" } },
          },
          {
            name: "ISO 9001:2015 quality management system with audit trail",
            description: "Quality records must stay traceable for ISO 9001:2015 audits.",
            poster: { photo: { src: "https://images.unsplash.com/photo-1754039985008-a15410211b67?auto=format&fit=crop&q=80&w=800", source: "https://unsplash.com/photos/someone-is-checking-items-off-a-checklist-weJ7qyjHYwk", license: "Unsplash License" } },
          },
          {
            name: "Deadline management (CHRONOS)",
            description: "Obligations and deadlines get missed when they are tracked in many places.",
            poster: { photo: { src: "https://images.unsplash.com/photo-1633526543814-9718c8922b7a?auto=format&fit=crop&q=80&w=800", source: "https://unsplash.com/photos/a-calendar-with-red-push-buttons-pinned-to-it-bwOAixLG0uc", license: "Unsplash License" } },
          },
          {
            name: "Staff-cover (substitution) and timetabling systems",
            description: "When a teacher is absent, cover and timetables must be rearranged quickly.",
            poster: { photo: { src: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&q=80&w=800", source: "https://unsplash.com/photos/white-ceramic-mug-with-coffee-on-top-of-a-planner-aQfhbxailCs", license: "Unsplash License" } },
          },
          {
            name: "Monthly reporting systems",
            description: "Monthly reports from teachers to parents and from specialists to the director take too long to compile.",
            poster: { photo: { src: "https://images.unsplash.com/photo-1554224155-1696413565d3?auto=format&fit=crop&q=80&w=800", source: "https://unsplash.com/photos/stack-of-papers-flat-lay-photography-tQQ4BwN_UFs", license: "Unsplash License" } },
          },
          {
            name: "Library / inventory with ISBN scan",
            description: "Books and inventory are hard to track without scanning their ISBN.",
            poster: { photo: { src: "https://images.unsplash.com/photo-1582087152266-3fbaf83bc952?auto=format&fit=crop&q=80&w=800", source: "https://unsplash.com/photos/brown-wooden-book-shelf-with-books-ux1iYpfnTqo", license: "Unsplash License" } },
          },
          // Built with: verified 2026-12-13 on each live app (Server header; framework markers where present).
          {
            name: "Competitions database",
            description: "Teachers need one overview of who can enter which competition, the conditions and the deadlines.",
            url: "https://idss123a.github.io/TAKMICENJA",
            poster: { image: "/ai-at-work/competitions.webp", builtWith: ["GitHub Pages"] },
          },
          {
            name: "Exam-preparation trainer",
            description: "Students need exam practice based only on the official exam catalogues.",
            url: "https://idss-ege-eksterna.vercel.app",
            poster: { image: "/ai-at-work/exam-trainer.webp", builtWith: ["Next.js", "React", "Vercel"] },
          },
          {
            name: "Parent Guide 2026/27",
            description: "Parents need the school's rules, contacts, calendar and procedures in one searchable guide.",
            url: "https://parent-guide-murex.vercel.app",
            poster: { image: "/ai-at-work/parent-guide.webp", builtWith: ["React", "Vercel"] },
          },
        ],
      },
      {
        title: "Community",
        apps: [
          {
            name: "Diver handbook with calculators and quizzes (KVS Scuba)",
            description: "Public",
            url: "https://kvsscubasarajevo-sketch.github.io/dive-handbook",
            // Built with: verified 2026-12-13 on the live app (bundle markers and Server header).
            poster: { image: "/ai-at-work/diver-handbook.webp", builtWith: ["GitHub Pages"] },
          },
        ],
      },
    ],
    footer: "Plus a portfolio of 60 AI solutions across 10+ industries (20 web apps, 40 prompt solutions)",
  },

  // Mandate v4.2 §6.3 (2026-12-13). No prices in this section.
  howIHelp: {
    heading: "For owners and managers in any industry",
    text:
      "I have led organisations in 10 industries, from manufacturing and logistics to finance, healthcare supply and " +
      "education. I read your processes like an operator, not like a software vendor, then apply AI where it pays off.",
    cards: [
      {
        title: "Operations & AI check",
        text: "A short review of your core processes and a ranked list of where AI saves the most time and money, in plain language.",
      },
      {
        title: "First tool, built with your team",
        text: "One working app or AI workflow for your biggest bottleneck, built the way I built mine.",
      },
      {
        title: "Ongoing advisory",
        text: "A monthly sparring partner for the owner or CEO: priorities, tools, adoption, results.",
      },
    ],
    // Industry strip: rendered from profile.industries (one list, M-7).
    cta: "Book a 30-minute call",
  },

  // Mandate v4.2 §6.5 (2026-12-13): replaces "Open for Mandates".
  workWithMe: {
    heading: "Work with me",
    text:
      "I take on a small number of advisory clients, alongside my role as CEO of IDSS. " +
      "Remote first, on-site visits by arrangement.",
  },

  gallery: [
    {
      imageKey: "awardCeremony",
      alt: "Davor Mulalić receiving the Business Leaders for Sustainable Development in BiH 2025 award for Internationale Deutsche Schule Sarajevo",
      caption: "Business Leader for Sustainable Development in BiH 2025",
      detail: "Winner, Small Company category, thematic area “People” · UNDP · UN · Embassy of Sweden · Foreign Trade Chamber of BiH",
    },
    {
      imageKey: "awardSpeech",
      alt: "Davor Mulalić speaking at the Business Leaders for Sustainable Development in BiH 2025 award ceremony",
      caption: "Speech at the 2025 award ceremony",
      detail: "Business Leaders for Sustainable Development in BiH 2025",
    },
  ],

  // LinkedIn "Certifications" (2026-09-26).
  certifications: [
    { name: "ISO 9001:2015 Lead Implementer", detail: "Quality Management Systems" },
    { name: "HACCP (Food Safety) Auditor", detail: "Food Safety Management" },
    { name: "LEAN Management", detail: "Lean operations" },
    { name: "Sandler Training – Sales Mastery", detail: "Sales leadership" },
    { name: "Licensed Diving Instructor 1*", detail: "CMAS 1* and SSI Dive Master Instructor" },
  ],

  // Standards and methods implemented in organizations he led (CV).
  standards: [
    { name: "ISO 9001:2015", detail: "Quality Management Systems" },
    { name: "HACCP", detail: "Food Safety Management" },
    { name: "FSC", detail: "Forest Stewardship Council" },
    { name: "PEFC", detail: "Forest Certification" },
    { name: "ERP", detail: "Enterprise Resource Planning" },
    { name: "KAIZEN", detail: "Continuous Improvement" },
    { name: "LEAN", detail: "Lean Management" },
    { name: "IAS", detail: "International Accounting Standards" },
  ],

  // Director decision 2026-09-26: English "Proficiency", Latin "Intermediate".
  languages: [
    { language: "Bosnian / Croatian / Serbian", level: "C2 Native", strong: true },
    { language: "English", level: "Proficiency", strong: true },
    { language: "German", level: "A2", strong: false },
    { language: "French", level: "A1", strong: false },
    { language: "Latin", level: "Intermediate", strong: false },
  ],

  skills: [
    "AISBP Framework™",
    "AI Strategy & Business Integration",
    "Computer Literacy — MS Office, Visual Basic, SQL, HTML (creator of the “MS Excel in practice” course)",
  ],

  experience: [
    {
      title: "CEO / Managing Director",
      organization: "Internationale Deutsche Schule Sarajevo & International Montessori House",
      location: "Sarajevo, Bosnia and Herzegovina",
      period: "Jul 2020 – Present",
      icon: "building",
      era: "education",
      current: true,
      achievements: [
        "Led operational management for IDSS and IMH, aligning Thuringia and Baden-Württemberg curricula through AI-supported performance tracking",
        "Designed and executed strategic development plans, delivering 220% enrollment growth (80 → 256) and optimized workflows via predictive analytics",
        "Led recruitment and leadership development initiatives, increasing employee retention by 30% and workforce efficiency through AI-driven HR insights",
        "Conducted market research, enabling two new branches and a 40% expansion in service capacity",
        "Guided the school to the “Business Leader for Sustainable Development 2025” award — Bosnia and Herzegovina’s highest national recognition for sustainable leadership, awarded by UNDP, the United Nations, the Embassy of Sweden, and the Foreign Trade Chamber",
        "Streamlined operations to ensure full compliance with legal frameworks and institutional standards, supported by AI-based risk monitoring",
        "Implemented ISO 9001:2015 and HACCP standards, reducing non-conformance by 30% and improving safety and quality metrics",
      ],
      metrics: [
        { value: "€815K", label: "Revenue" },
        { value: "▲240%", label: "Revenue growth" },
        { value: "▲220%", label: "Enrollments" },
        { value: "53", label: "Team" },
      ],
      technologies: ["AI Analytics", "Predictive Tools", "LMS", "IB MYP", "ISO 9001:2015"],
    },
    {
      title: "Corporate Sales Manager",
      organization: "Bisnode / Dun & Bradstreet",
      location: "Bosnia and Herzegovina / Sweden",
      period: "Jul 2019 – Jul 2020",
      icon: "trending",
      era: "industry",
      achievements: [
        "Advised 80+ companies on commercial strategies, driving a 25% average revenue increase across the client portfolio",
        "Built and coached a high-performing sales team of 6, boosting efficiency by 40% and client acquisition by 30%",
        "Conducted market analysis, identifying opportunities that increased market penetration and product offerings by 15%",
        "Launched two innovative product lines, generating €84,000 in annual sales while reducing sales cycle time by 25%",
        "Managed relationships with 50+ key accounts, driving 44% revenue growth and strengthening long-term partnerships",
      ],
      metrics: [
        { value: "€438K", label: "Sales income" },
        { value: "▲44%", label: "Growth" },
        { value: "80+", label: "Clients advised" },
      ],
    },
    {
      title: "CEO / Managing Director & COO",
      organization: "Blue Trade Ltd. (Krautz-Temax Group)",
      location: "Bosnia and Herzegovina / Belgium",
      period: "Feb 2018 – Jul 2019",
      icon: "briefcase",
      era: "industry",
      achievements: [
        "Formulated and implemented strategic business plans for three divisions — Temax® (construction materials), Nitta Trans (time-temperature sensitive transport) and Vivit Bio Line (bottled water) — driving €394,000 in net profit (+673%) over 18 months",
        "Delivered market analysis and strategic insights that directly influenced a 15% expansion in regional market share",
        "Designed operational strategies, boosting efficiency by 25% and expanding operations into two new markets",
        "Enforced strict compliance frameworks, achieving 100% adherence to EU regulations",
        "Strengthened partnerships with stakeholders, facilitating €1.2M in joint ventures",
        "Directed financial oversight achieving 40% ROI across business units",
        "Mentored executive teams using tailored training programs, leading to a 20% increase in leadership effectiveness",
      ],
      metrics: [
        { value: "€394K", label: "Net profit" },
        { value: "▲673%", label: "Growth" },
        { value: "8", label: "Team" },
      ],
    },
    {
      title: "CEO / COO — Assistant General Manager to the Group Owner",
      organization: "Xylon Corporation Ltd. (Plena Group)",
      location: "Bosnia and Herzegovina / UK",
      period: "Apr 2015 – Feb 2018",
      icon: "building",
      era: "industry",
      achievements: [
        // K3 (2026-12-13): the old operating-income figure is withdrawn; Q6: 197 everywhere.
        "Directed corporate strategy aligned with board directives",
        "Managed and coached a cross-functional team of 197 employees across seven departments, improving productivity by 35%",
        "Engineered production strategies, leading to €15M annual revenue and a 20% reduction in production costs",
        "Achieved certification for ISO, FSC, and PEFC, raising operational compliance by 25%",
        "Reorganized procurement systems, saving €400,000 annually through strategic vendor negotiations",
        "Orchestrated ERP implementation, cutting lead times by 30% and improving inventory accuracy by 40%",
      ],
      metrics: [
        { value: "€15M", label: "Revenue" },
        { value: "197", label: "Team" },
        { value: "−20%", label: "Production cost" },
      ],
      technologies: ["ERP Systems", "ISO", "FSC", "PEFC", "LEAN"],
    },
    {
      title: "CEO / COO — Assistant General Manager to the Owner & Business Development Director",
      organization: "D.I.K. International Limited",
      location: "Nigeria — Abuja HQ, Warri, Port Harcourt, Calabar",
      period: "Jan 2013 – Apr 2015",
      icon: "trending",
      era: "industry",
      achievements: [
        "Streamlined organizational strategy, resulting in a 32% increase in annual revenue to €10M",
        "Enhanced HR practices, improving employee retention by 20% and building a high-performing culture",
        "Managed high-impact projects, achieving 95% on-time delivery rates",
        "Implemented innovative strategies generating €2.4M in additional revenue across subsidiaries",
        "Led KAIZEN initiatives, cutting operational waste by 30% and driving €1.5M in cost savings",
      ],
      metrics: [
        { value: "€10M", label: "Revenue" },
        { value: "▲32%", label: "Growth" },
        { value: "42", label: "Team" },
      ],
    },
    {
      title: "CEO / Head of Regional Office",
      organization: "LOK Microcredit Foundation",
      location: "Bosnia and Herzegovina",
      period: "Apr 2007 – Jan 2013",
      icon: "landmark",
      era: "finance",
      achievements: [
        "Directed operations for 16 regional offices, expanding the portfolio by 300% (€3M → €12M) and the client base by 364% (1,400 → 6,500)",
        "Expanded operations by establishing 12 new offices and recruiting 33 credit officers within two years",
        "Chaired the loan committee with a 97% repayment rate, minimizing defaults and maintaining portfolio quality",
        "Implemented ISO 9001:2000 standards, reducing documentation errors by 40%",
        "Built strategic client partnerships, generating €2M in long-term business opportunities",
      ],
      metrics: [
        { value: "€12M", label: "Portfolio" },
        { value: "▲300%", label: "Growth" },
        { value: "43", label: "Team" },
      ],
    },
    {
      title: "CEO / Managing Director",
      organization: "Hospitalija Trgovina d.o.o.",
      location: "Bosnia and Herzegovina / Croatia",
      period: "Dec 2003 – Apr 2007",
      icon: "heart",
      era: "finance",
      achievements: [
        "Established operational systems, achieving €2M annual revenue within three years from inception",
        "Designed strategic business plans, increasing operational efficiency by 35% and reducing overhead costs by 20%",
        "Recruited and mentored an 8-member team, driving a 50% increase in client acquisition",
        "Executed targeted marketing strategies, boosting net sales by 45% and reducing distribution costs by 25%",
        "Supervised the complete sales pipeline, increasing customer retention by 30% and winning three key tender contracts",
        "Secured exclusive dealership agreements with Becton Dickinson and Improve, increasing revenue by €400,000 annually",
      ],
      metrics: [
        { value: "€2M", label: "Revenue" },
        { value: "From zero", label: "Growth" },
        { value: "8", label: "Team" },
      ],
    },
    {
      title: "Senior Operations Associate",
      organization: "USAID, KPMG — the largest business finance / banking project in the Balkans",
      location: "Bosnia and Herzegovina",
      period: "Mar 1997 – Dec 2003",
      icon: "landmark",
      era: "finance",
      achievements: [
        "Directed the Operations Unit and a team of 6 Operations Assistants, achieving a 25% improvement in efficiency",
        "Managed credit and loan approvals, disbursing €10M+ in funds with a 98% timeliness rate",
        "Implemented VBA / MS Access solutions reducing operational costs by €250,000 annually",
        "Delivered analytical reports to the US Ambassador on major funding allocations",
        "Designed IAS-driven policies, reducing accounting errors by 30%",
      ],
      metrics: [
        { value: "€10M+", label: "Disbursed" },
        { value: "€250K", label: "Annual savings" },
        { value: "6", label: "Team" },
      ],
    },
  ],

  volunteering: [
    {
      title: "Business Mentor / CMAS & SSI Dive Master Instructor",
      organization: "KVS Scuba",
      period: "Apr 2019 – Present",
      icon: "anchor",
      description:
        "Mentored 500+ diving enthusiasts in sports, commercial, and technical diving with a 100% certification success rate.",
      achievements: [
        "Advocated for water resource preservation through 80+ community events, reaching 7,000+ participants",
        "Developed therapeutic diving programs benefitting 50+ individuals with disabilities",
        "Led collaborative workshops with a team of 10 instructors, improving training quality scores by 20%",
      ],
      active: true,
    },
    {
      title: "Member of the Research Unit",
      organization: "Sharklab Malta",
      period: "2016 – Present",
      icon: "heart",
      description: "Contributing to marine conservation and research efforts.",
      achievements: [
        "Conducted species monitoring and public outreach programs",
        "Supporting conservation efforts that reduced harmful fishing practices",
      ],
      active: true,
    },
    {
      title: "President / Co-Founder",
      organization: "ELAN NGO – Youth-Sport-Environment",
      period: "Sep 2010 – Jun 2018",
      icon: "users",
      description: "Co-founded and led an organization promoting youth sports and environmental awareness.",
      achievements: [
        "Increased youth participation in sports by 40% and organized 15+ environmental events annually",
        "Designed engagement programs raising community involvement by 30%",
        "Secured €30,000 in funding for sustainability projects",
        "Partnered with local governments and schools benefitting 500+ participants annually",
      ],
      active: false,
    },
  ],

  interests: [
    { name: "Licensed Diving Instructor", detail: "CMAS 1* and SSI Dive Master Instructor" },
    { name: "Business Consulting", detail: "VISASQ / COLEMAN" },
  ],

  books: [
    {
      title: "AI for Business and Personal Excellence",
      subtitle: "Strategies for Growth and Productivity",
      description: "Applying AI strategies for business growth and personal productivity enhancement",
      topics: ["Business automation", "Personal productivity", "AI strategy"],
      coverKey: "aiBusinessExcellence",
    },
    {
      title: "The AI Teacher's Companion",
      subtitle: "Integrating Artificial Intelligence in Your Classroom",
      description: "Practical guide for educators to effectively integrate AI tools into daily teaching practice",
      topics: ["AI tools for teachers", "Lesson planning with AI", "Practical examples"],
      coverKey: "aiTeacherCompanion",
    },
    {
      title: "Mastering Prompt Engineering",
      subtitle: "A Practical Manual for Advanced Non-Coders",
      description:
        "Comprehensive guide to prompt engineering for educators and professionals without coding background",
      topics: ["Prompting techniques", "Educational applications", "Best practices"],
      coverKey: "promptEngineering",
    },
  ],

  aisbp: {
    summary:
      "An integrated executive decision system built on documented operational failure patterns, conservative " +
      "financial modeling, and structured AI reasoning frameworks.",
    websiteUrl: "https://aisbp.ai-studio.wiki/",
    book: {
      title: "AI Solved Business Problems",
      subtitle: "50 Real-World Challenges from 10 Industries — A Manager's Workbook",
      description:
        "Strategic field manual documenting 50 recurring operational breakdowns across 10 industries, including " +
        "documented failure modes and conservative ROI models. Part of the AISBP Framework™.",
      topics: ["Operational failure modes", "Conservative ROI models", "10 industries"],
      coverKey: "aiSolvedBusinessProblems",
    },
    stats: [
      { value: "€12M+", label: "Generated ROI" },
      { value: "47", label: "Pilot Implementations" },
      { value: "50", label: "Business Problems" },
      { value: "150", label: "Failure Modes" },
    ],
    products: [
      {
        title: "AISBP Framework™ – Complete System",
        price: "€100",
        description:
          "Includes:\n– AI Solved Business Problems (PDF)\n– AISBP Operational Intelligence System (Web App)\n– The Leadership Matrix™ Simulation",
        buttonText: "Secure Access via PayPal",
        link: "https://www.paypal.com/ncp/payment/TV29C24U3J5SE",
        featured: true,
      },
      {
        title: "AI Solved Business Problems – Strategic Field Manual (PDF)",
        price: "€30",
        description:
          "Structured documentation of 50 recurring operational breakdowns across 10 industries, including documented failure modes and conservative ROI models.",
        buttonText: "Purchase PDF",
        link: "https://www.paypal.com/ncp/payment/CKF79P6W4R93Q",
      },
      {
        title: "AISBP Operational Intelligence System – Interactive Access",
        price: "€50",
        description:
          "Interactive executive decision environment with indexed problems, structured prompts, and financial modeling tools.",
        buttonText: "Access Web Application",
        link: "https://www.paypal.com/ncp/payment/BH2JQCNN953EL",
      },
      {
        title: "The Leadership Matrix™ – Executive Simulation Environment",
        price: "€40",
        description:
          "Structured crisis simulation for senior operational leaders navigating capital constraints, stakeholder friction, and time-sensitive decision pressure.",
        buttonText: "Access Simulation",
        link: "https://www.paypal.com/ncp/payment/SVXDJYGJVHDLA",
      },
    ],
  },

  portfolioSummary:
    "Portfolio section: 20 AI-powered web application concepts and 40 advanced AI prompt engineering solutions " +
    "across 10+ industries (healthcare, banking, retail, manufacturing, education, energy, legal, HR, hospitality, " +
    "insurance, transport/logistics, finance and more).",

  // Portfolio cards: texts frozen (P-2.4); moved verbatim from PortfolioSection.tsx on 2026-12-13.
  portfolio: {
    apps: [
      { id: 1, name: "Sales Lead Scoring AI", industry: "Sales", purpose: "Lead prioritization", problem: "Sales teams waste time on contacts that will never buy.", solution: "Automatically ranks leads based on purchase likelihood using CRM and behavioral signals.", value: "Cuts sales qualification time ~60%; improves conversion 15–30%.", techStack: ["Python", "Scikit-learn", "FastAPI", "React", "PostgreSQL", "Redis"] },
      { id: 2, name: "Clinic Appointment Optimizer", industry: "Healthcare", purpose: "Appointment scheduling", problem: "Patients wait too long because scheduling isn't optimized.", solution: "AI reallocates appointments and fills unused time slots automatically.", value: "Reduces patient waiting 30–70%; increases utilization.", techStack: ["TypeScript", "Next.js", "Node.js", "MongoDB", "Google OR-Tools"] },
      { id: 3, name: "Credit Risk Automation Engine", industry: "Banking", purpose: "Credit decisioning", problem: "Banks manually process credit applications.", solution: "Automated credit scoring with transparent explanations.", value: "Loan processing time down 60–90%; bad loans reduced 10–20%.", techStack: ["Python", "XGBoost", "SHAP", "Django", "PostgreSQL", "Docker"] },
      { id: 4, name: "Enterprise Churn Prevention Hub", industry: "SaaS / IT", purpose: "Customer retention", problem: "Companies lose users because they don't know when customers are leaving.", solution: "Predicts churn and orchestrates automated retention workflows.", value: "Churn reduction 20–40%; revenue saved.", techStack: ["Python", "TensorFlow", "React", "Node.js", "Kafka", "Snowflake"] },
      { id: 5, name: "Hotel Revenue Dynamic Pricing", industry: "Hospitality", purpose: "Dynamic pricing", problem: "Hotels lose money because prices aren't dynamic.", solution: "Real-time pricing based on demand and competitive signals.", value: "RevPAR increase 5–20%; higher profitability.", techStack: ["Python", "Prophet", "FastAPI", "React", "Redis", "AWS Lambda"] },
      { id: 6, name: "Pharmacy Demand Forecaster", industry: "Pharmacy", purpose: "Stock management", problem: "Pharmacies run out of medications or have excess that expires.", solution: "Forecasts drug demand and recommends optimal purchase orders.", value: "Stock-outs reduced 60%; expired inventory down 25–50%.", techStack: ["Python", "ARIMA", "LightGBM", "Flask", "MySQL", "Tableau"] },
      { id: 7, name: "Production Line AI Monitor", industry: "Manufacturing", purpose: "Line optimization", problem: "Production lines have expensive downtime.", solution: "Real-time anomaly detection and process analytics.", value: "Downtime down 30–60%; higher throughput.", techStack: ["Python", "PyTorch", "Apache Kafka", "Grafana", "InfluxDB", "Docker"] },
      { id: 8, name: "Smart Accounting Validator", industry: "Finance", purpose: "Transaction audit", problem: "Manual validation of financial data takes days.", solution: "Automatic validation of bookkeeping entries and policy compliance.", value: "Manual review down 70%; lower error rate.", techStack: ["Python", "Pandas", "OpenAI API", "React", "PostgreSQL", "Airflow"] },
      { id: 9, name: "Route & Load Optimizer", industry: "Transport / Logistics", purpose: "Route planning", problem: "Trucks waste fuel and time on poor routes.", solution: "Optimizes delivery routes and vehicle load utilization.", value: "Fuel cost down 10–25%; faster cycle times.", techStack: ["Python", "Google OR-Tools", "React", "Mapbox", "PostgreSQL", "Celery"] },
      { id: 10, name: "Insurance Fraud Intelligence", industry: "Insurance", purpose: "Fraud detection", problem: "Too many fraudulent claims pass through.", solution: "Combines rules + ML to score suspicious claims.", value: "Loss reduction 25–60%; faster processing.", techStack: ["Python", "XGBoost", "Neo4j", "FastAPI", "Elasticsearch", "Docker"] },
      { id: 11, name: "Retail Demand Planner", industry: "Retail", purpose: "Inventory planning", problem: "Stores buy too much or too little.", solution: "SKU-level forecasts with regional modifiers.", value: "Inventory reduction 15–35%; availability increased.", techStack: ["Python", "Prophet", "Spark", "React", "Snowflake", "Airflow"] },
      { id: 12, name: "Contract Risk Analyzer", industry: "Legal", purpose: "Contract review", problem: "Lawyers spend hours reviewing documents.", solution: "Flags risky clauses and provides suggested amendments.", value: "Legal review effort down 40–70%.", techStack: ["Python", "spaCy", "Transformers", "React", "Elasticsearch", "AWS"] },
      { id: 13, name: "Fleet Predictive Maintenance", industry: "Transport", purpose: "Maintenance planning", problem: "Vehicles break down due to unplanned failures.", solution: "Predicts failures based on sensor analytics & ML.", value: "Downtime reduced 40–75%.", techStack: ["Python", "TensorFlow", "Apache Kafka", "TimescaleDB", "Grafana", "IoT Hub"] },
      { id: 14, name: "School Timetable Optimizer Pro", industry: "Education", purpose: "Schedule planning", problem: "Administrator spends days creating schedules.", solution: "Automates school timetable based on constraints & rules.", value: "Admin time reduced 80%.", techStack: ["Python", "Constraint Programming", "React", "Node.js", "PostgreSQL"] },
      { id: 15, name: "Construction Cost Planner", industry: "Construction", purpose: "Budget optimization", problem: "Projects are overpaid due to poor planning.", solution: "Tracks cost and optimizes supply planning.", value: "Budget overruns reduced 10–30%.", techStack: ["React", "Node.js", "PostgreSQL", "Power BI", "Azure Functions"] },
      { id: 16, name: "Energy Usage Forecaster", industry: "Energy", purpose: "Consumption prediction", problem: "Companies exceed energy limits and receive penalties.", solution: "Predicts usage and balances grids to avoid peaks.", value: "Energy cost optimization 8–25%.", techStack: ["Python", "LSTM", "FastAPI", "React", "InfluxDB", "Grafana"] },
      { id: 17, name: "Talent Screening & Ranking", industry: "HR", purpose: "Candidate pre-selection", problem: "HR spends weeks reviewing CVs.", solution: "Scores resumes and cultural compatibility.", value: "Shortlisting time cut 70–90%.", techStack: ["Python", "NLP", "OpenAI API", "React", "PostgreSQL", "Redis"] },
      { id: 18, name: "Menu Profit Maximizer", industry: "Hospitality", purpose: "Menu optimization", problem: "Restaurants don't know which items bring profit.", solution: "Profit analytics per dish with suggested mix.", value: "Margin increase 5–15%.", techStack: ["React", "Node.js", "PostgreSQL", "D3.js", "Python", "Pandas"] },
      { id: 19, name: "Adaptive Learning Companion", industry: "Education", purpose: "Personalized learning", problem: "Students get lost because they can't keep up.", solution: "Individual learning paths with analytics.", value: "Learning improvement 30–70%.", techStack: ["React", "Node.js", "MongoDB", "OpenAI API", "TensorFlow.js", "WebSocket"] },
      { id: 20, name: "Smart Warehouse Picker Routing", industry: "Logistics", purpose: "Warehouse efficiency", problem: "Workers waste time walking unnecessarily.", solution: "Optimizes picking sequence and workforce assignment.", value: "Picker productivity +20–50%.", techStack: ["Python", "OR-Tools", "React", "FastAPI", "Redis", "PostgreSQL"] },
    ],
    prompts: [
      { id: 21, industry: "Healthcare", title: "Clinical Summary Extractor", description: "Creates structured summaries from unstructured clinical notes.", value: "50–80% physician time saved.", techStack: ["GPT-4", "LangChain", "FHIR API", "Python"] },
      { id: 22, industry: "Banking", title: "Credit Underwriting Rationale", description: "Human-readable rationale for automated underwriting.", value: "Higher transparency; reduced regulatory risk.", techStack: ["GPT-4", "Prompt Chaining", "Python", "SHAP"] },
      { id: 23, industry: "Retail", title: "SKU Price Elasticity Modeler", description: "Hypotheses for elasticity + suggested tests per SKU.", value: "Revenue potential +3–12%.", techStack: ["GPT-4", "Python", "Pandas", "Statistical Modeling"] },
      { id: 24, industry: "Pharma", title: "Regulatory Compliance Drafter", description: "Generates documents for CTD submissions.", value: "Preparation time cut 40–70%.", techStack: ["GPT-4", "LangChain", "RAG", "Document AI"] },
      { id: 25, industry: "Manufacturing", title: "Production Bottleneck Solver", description: "Recommendations to increase throughput per station.", value: "Output up 10–25%.", techStack: ["GPT-4", "CoT Prompting", "Process Mining", "Python"] },
      { id: 26, industry: "Finance", title: "Financial Anomaly Investigator", description: "Detects unusual transactions and proposes root-cause hypotheses.", value: "Up to 80% faster incident identification.", techStack: ["GPT-4", "Few-Shot Learning", "Python", "SQL"] },
      { id: 27, industry: "Transport", title: "Multimodal Route Replanner", description: "Suggests alternative routes based on weather and traffic.", value: "Time savings 15–40%.", techStack: ["GPT-4", "Function Calling", "Maps API", "Python"] },
      { id: 28, industry: "Education", title: "Curriculum Gap Analyzer", description: "Analyzes assessments and identifies content gaps.", value: "Better outcomes; prep time reduced.", techStack: ["GPT-4", "RAG", "LangChain", "Vector DB"] },
      { id: 29, industry: "Insurance", title: "Claims Fraud Hypothesis Generator", description: "Suggests fraud hypotheses and case prioritization.", value: "Lower losses; effective audit focus.", techStack: ["GPT-4", "CoT Prompting", "Python", "Neo4j"] },
      { id: 30, industry: "Industry", title: "Predictive Maintenance Explainer", description: "Engineering-grade root cause report + maintenance plan.", value: "Faster decision making; lower downtime.", techStack: ["GPT-4", "RAG", "Sensor Data APIs", "Python"] },
      { id: 31, industry: "Tourism / Hotels", title: "Dynamic Rate Recommender", description: "Suggests pricing adjustments based on demand patterns.", value: "Revenue increase; better responsiveness.", techStack: ["GPT-4", "Few-Shot Learning", "Python", "Revenue APIs"] },
      { id: 32, industry: "HR", title: "Candidate Cultural Fit Assessor", description: "Generates assessments and interview questions.", value: "Lower attrition; better hires.", techStack: ["GPT-4", "Prompt Engineering", "Python", "ATS APIs"] },
      { id: 33, industry: "Legal", title: "Contract Clause Risk Scorer", description: "Rates and explains clause-level contractual risks.", value: "Less legal review effort.", techStack: ["GPT-4", "RAG", "LangChain", "spaCy"] },
      { id: 34, industry: "Education", title: "Personalized Lesson Generator", description: "Differentiated lessons per student style and level.", value: "Prep time down 60–80%.", techStack: ["GPT-4", "Prompt Chaining", "Bloom's Taxonomy", "LangChain"] },
      { id: 35, industry: "Construction / Procurement", title: "Procurement Price Negotiator", description: "Generates arguments, benchmarks, and tactics.", value: "Cost savings 5–15%.", techStack: ["GPT-4", "RAG", "Market Data APIs", "Python"] },
      { id: 36, industry: "Hospitality", title: "Menu Engineering Optimizer", description: "Suggests menu changes based on profitability.", value: "Higher menu profitability.", techStack: ["GPT-4", "CoT Prompting", "Python", "Pandas"] },
      { id: 37, industry: "Energy", title: "Grid Load Balancing Planner", description: "Simulates load and suggests dispatch schedules.", value: "Lower overload events.", techStack: ["GPT-4", "Function Calling", "Python", "SCADA APIs"] },
      { id: 38, industry: "Logistics", title: "Warehouse Picking Sequence AI", description: "Generates pick path and batching strategy.", value: "Picking time down 20–50%.", techStack: ["GPT-4", "CoT Prompting", "OR-Tools", "Python"] },
      { id: 39, industry: "Marketing", title: "Marketing Campaign ROI Estimator", description: "Projects campaign ROI and budget allocation.", value: "Higher ROI; smarter budget.", techStack: ["GPT-4", "Few-Shot Learning", "Python", "Analytics APIs"] },
      { id: 40, industry: "Finance / Tax", title: "Cross-border Tax Assistant", description: "Summarizes key tax implications for cross-border cases.", value: "Fewer filing errors.", techStack: ["GPT-4", "RAG", "Legal Databases", "LangChain"] },
      { id: 41, industry: "Pharma", title: "Clinical Trial Cohort Selector", description: "Recommends stratification criteria and priorities.", value: "Faster enrollment.", techStack: ["GPT-4", "RAG", "FHIR API", "Python"] },
      { id: 42, industry: "Banking", title: "AML Transaction Pattern Finder", description: "ML-augmented suspicious pattern hypotheses.", value: "Better AML detection.", techStack: ["GPT-4", "CoT Prompting", "Python", "Graph Analytics"] },
      { id: 43, industry: "Pharma", title: "Pharmacovigilance Signal Detector", description: "Detects adverse event signals in reports.", value: "Faster response; reduced risk.", techStack: ["GPT-4", "NER", "RAG", "MedDRA"] },
      { id: 44, industry: "Finance", title: "Financial Forecast Sensitivity Analyzer", description: "Generates stress test scenarios & sensitivities.", value: "Better preparedness.", techStack: ["GPT-4", "Monte Carlo", "Python", "Excel API"] },
      { id: 45, industry: "Manufacturing", title: "Supplier Risk Monitor", description: "Aggregates supplier performance and finance.", value: "Fewer supply interruptions.", techStack: ["GPT-4", "Web Scraping", "RAG", "Python"] },
      { id: 46, industry: "E-commerce", title: "UX Conversion Auditor", description: "Funnel analysis + A/B testing suggestions.", value: "Conversion uplift 5–30%.", techStack: ["GPT-4", "Vision API", "Analytics APIs", "Python"] },
      { id: 47, industry: "IT / Legal", title: "Privacy Impact Assessor", description: "Generates PIA with mitigation points.", value: "Lower compliance risk.", techStack: ["GPT-4", "RAG", "GDPR Framework", "LangChain"] },
      { id: 48, industry: "Management", title: "Executive Briefing Generator", description: "Creates concise 1-page insights from large data.", value: "Saves executive time.", techStack: ["GPT-4", "Summarization", "RAG", "Python"] },
      { id: 49, industry: "PR / Comms", title: "Crisis Comms Playbook Creator", description: "Generates steps and messages for crisis scenarios.", value: "Faster coordinated response.", techStack: ["GPT-4", "Prompt Chaining", "Scenario Modeling", "Python"] },
      { id: 50, industry: "Corporate", title: "M&A Target Quick-Scan", description: "Summarizes finance, risk, synergies.", value: "Faster pre-screening.", techStack: ["GPT-4", "RAG", "Financial APIs", "Python"] },
      { id: 51, industry: "AI / Tech", title: "Large-Scale Prompt Chain Architect", description: "Generates modular prompt-chain architecture.", value: "Development time -30–60%.", techStack: ["GPT-4", "Meta-Prompting", "LangChain", "Python"] },
      { id: 52, industry: "Legal", title: "High-Risk Contract Redline Generator", description: "Suggests clause edits and priority risk items.", value: "Faster negotiation.", techStack: ["GPT-4", "NLP", "RAG", "Document AI"] },
      { id: 53, industry: "Healthcare", title: "Patient Pathway Optimizer", description: "Maps optimal hospitalization steps.", value: "Reduced length of stay; cost savings.", techStack: ["GPT-4", "Process Mining", "FHIR API", "Python"] },
      { id: 54, industry: "Sales", title: "High-Value Sales Pitch Builder", description: "Generates evidence-based personalized pitches.", value: "Higher win rate.", techStack: ["GPT-4", "RAG", "CRM APIs", "LangChain"] },
      { id: 55, industry: "Regulatory", title: "Compliance-ready Report Formatter", description: "Turns reports into audit-ready documentation.", value: "Audit time reduced.", techStack: ["GPT-4", "Document AI", "RAG", "Python"] },
      { id: 56, industry: "Logistics", title: "Supply Chain Disruption Simulator", description: "Generates alternative flows and action plans.", value: "Faster recovery.", techStack: ["GPT-4", "Scenario Modeling", "Python", "Graph Analytics"] },
      { id: 57, industry: "Healthcare / AI", title: "High-Precision Medical Image Annotator", description: "Suggests annotation for radiology images.", value: "Faster annotation; better ML datasets.", techStack: ["GPT-4 Vision", "DICOM", "Python", "Label Studio"] },
      { id: 58, industry: "AI Governance", title: "Ethical AI Audit Checklist Generator", description: "Generates audit checklist + KPIs & mitigations.", value: "Lower ethical/regulatory risk.", techStack: ["GPT-4", "NIST AI RMF", "RAG", "Python"] },
      { id: 59, industry: "Management", title: "Cross-Functional OKR Synthesizer", description: "Aggregates team goals and proposes aligned OKRs.", value: "Faster alignment.", techStack: ["GPT-4", "Prompt Chaining", "Python", "Notion API"] },
      { id: 60, industry: "IT / DevOps", title: "Auto-Code Review & Refactor Advisor", description: "Suggests refactors and security fixes.", value: "Less tech debt; fewer bugs.", techStack: ["GPT-4", "AST Parsing", "GitHub API", "Python"] },
    ],
  },

  testimonials: [
    {
      text: "Davor stands out as an exceptional leader who leads by example rather than just authority. He is deeply organized and inspiring, never hesitating to work alongside his team to reach a goal. His open-minded approach fostered a culture where my ideas were not only heard but championed, pushing me to exceed my own expectations. He combines vast global experience with a genuine willingness to learn from his employees—a rare and motivating trait.",
      author: "Bianca Badrov",
      organization: "Blue Trade Ltd.",
      role: "Digital Marketing Enthusiast",
    },
    {
      text: "A major asset to our holding company, Davor demonstrated an exceptional ability to resourcefully manage and prioritize multiple high-stakes projects simultaneously. His integrity, connectedness, and persistence went far beyond the call of duty. Because of his unwavering commitment and strategic foresight, a critical $1 billion project was successfully extended for another ten-year period.",
      author: "Daniel Kanu",
      organization: "DIK International Limited, Nigeria",
      role: "Managing Director",
    },
    {
      text: "Mr. Mulalić's greatest assets are his tireless work ethic and versatile skillset. He possesses a unique ability to bridge divides, working effectively with diverse ethnic groups in complex environments. Beyond his management capabilities, his technical skills in design and his uplifting sense of humor make him a unifying force within any organization.",
      author: "Laura Brodrick",
      organization: "Danish Refugee Council",
      role: "Project Manager",
    },
    {
      text: "Davor is an enthusiastic champion of the team's mission who takes immense pride in complex problem-solving. He is assertive yet conscientious, bringing a consistently positive attitude that drives results. His approach to business finance operations is characterized by a dedication to finding solutions where others see only obstacles.",
      author: "James A. Gomez",
      organization: "USAID-Business Finance",
      role: "Chief Operating Officer",
    },
    {
      text: "In handling the most complex management tasks, Mr. Mulalić has proven himself to be indispensable. He is a profoundly trustworthy professional with a collaborative team approach, yet he possesses the distinct capability to initiate and drive business independently. His strategic instincts allow him to navigate complex operational challenges with confidence.",
      author: "Stipe Hrkać",
      organization: "Hospitalija Trgovina d.o.o.",
      role: "Director",
    },
    {
      text: "I unreservedly recommend Mr. Davor Mulalić for any high-level management position. His tenure was defined by unwavering responsibility and reliability. He possesses a rare talent for efficiently optimizing human, material, and financial resources simultaneously, ensuring that organizational potential is fully maximized.",
      author: "Nusret Čaušević",
      organization: "LOK Microcredit Foundation",
      role: "General Director",
    },
  ],
};

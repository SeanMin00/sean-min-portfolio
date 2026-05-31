import type { PortfolioData, Project } from "@/types/portfolio";

export const portfolio: PortfolioData = {
  name: "Sean Min",
  title: "Entry-Level Data, Finance, and Product Strategy Candidate",
  subtitle:
    "I combine analytics, finance, and product thinking to turn messy business questions into structured decisions, measurable workflows, and execution-ready insights.",
  introLead:
    "My work sits where data, finance, and product execution meet.",
  introCopy: [
    "I am a Business & Technology Management student at NYU Tandon with a Finance concentration and minors in Computer Science and Mathematics. My work sits at the intersection of analytics, product strategy, and operational decision-making.",
    "I am targeting entry-level Data Analyst, Data Engineering, Financial Analyst / FP&A, and product-focused startup roles. This portfolio is intentionally structured so recruiters can filter the work that best matches the role they are hiring for.",
    "Across startup, banking, and project environments, I have worked on KPI design, SQL and Python analysis, forecasting, dashboarding, product scoping, content strategy, and cross-functional execution."
  ],
  profileImageAlt:
    "Sean Min in a graduation gown by the East River with the New York City skyline in the background.",
  navigation: [
    { label: "About", href: "/portfolio#about" },
    { label: "Projects", href: "/portfolio#projects" },
    { label: "Skills", href: "/portfolio#skills" },
    { label: "Contact", href: "/portfolio#contact" }
  ],
  externalLinks: [
    { label: "gideokmin@gmail.com", href: "mailto:gideokmin@gmail.com" },
    { label: "(646) 488-3278", href: "tel:+16464883278" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/gideok-min/" },
    { label: "GitHub", href: "https://github.com/SeanMin00" },
    { label: "Resume", href: null }
  ],
  summaryCards: [
    {
      title: "Career Focus",
      description:
        "An early-career profile built around three recruiter entry points: data and analytics, finance and FP&A, and product or startup execution.",
      chips: ["Data", "Finance", "Product"]
    },
    {
      title: "How I Work",
      description:
        "I turn ambiguous business needs into structured analysis, scoped initiatives, measurable KPIs, and execution plans that teams can actually use.",
      chips: ["Analytical", "Structured", "Cross-functional"]
    },
    {
      title: "Project Lens",
      description:
        "Each case study is organized to show the problem, the system or workflow I built, the decision impact, and what I learned from execution.",
      chips: ["Case Study", "Execution", "Decision-making"]
    }
  ],
  education: [
    {
      date: "May 2026",
      title: "New York University, Tandon School of Engineering",
      subtitle:
        "B.S. in Business & Technology Management / Finance Concentration / Minors in Computer Science and Mathematics"
    }
  ],
  certifications: [
    {
      date: "2026",
      title: "Microsoft Power BI Data Analyst Associate (PL-300)",
      subtitle: "Microsoft",
      href: "https://learn.microsoft.com/en-us/users/GideokMin-2923/credentials/C706D1FCE04DF185?ref=https%3a%2f%2fwww.linkedin.com%2f"
    },
    {
      date: "2025",
      title: "AWS Certified Cloud Practitioner",
      subtitle: "Amazon Web Services",
      href: "https://www.credly.com/badges/fe4a2ceb-3737-4e12-88e4-c5717aab8a92"
    },
    {
      date: "2023",
      title: "Microsoft Office Specialist Expert",
      subtitle: "Excel and Word",
      href: "https://www.credly.com/badges/214ca656-b76e-4e58-823d-a3ddd8b94330"
    }
  ],
  roleOptions: [
    { key: "all", label: "All" },
    { key: "data", label: "Data Analyst (Engineer)" },
    { key: "finance", label: "Financial Analyst (FP&A)" },
    { key: "product", label: "Product & Strategy" }
  ],
  roleLenses: {
    all: {
      title: "Entry-Level Data, Finance, and Product Strategy Candidate",
      intro:
        "I turn messy business questions into analysis, models, and workflows teams can actually use.",
      introParagraphs: [
        "I am targeting entry-level roles across data and analytics, finance and FP&A, and product or startup strategy. This portfolio is intentionally structured so recruiters can quickly view the version of my work that best matches the role they are hiring for.",
        "Across startup, banking, and project environments, I have worked on KPI design, SQL and Python analysis, forecasting, dashboarding, product scoping, content strategy, and cross-functional execution."
      ],
      entryDescription: "Start with the full portfolio and explore every track.",
      skillCards: [
        {
          title: "Data & Analytics",
          description:
            "SQL, Python, dashboards, and structured analysis for turning raw data into usable business insight.",
          chips: ["SQL", "Python", "Power BI", "Tableau"]
        },
        {
          title: "Finance & Planning",
          description:
            "Financial modeling, KPI reporting, and scenario-based thinking for performance and decision support.",
          chips: ["Excel", "Forecasting", "Unit Economics", "KPI Analysis"]
        },
        {
          title: "Product & Execution",
          description:
            "Product scoping, cross-functional execution, and startup-oriented problem solving grounded in measurable outcomes.",
          chips: ["MVP Scoping", "Product Strategy", "Cross-functional", "Dashboarding"]
        }
      ],
      badges: [
        "Python",
        "SQL",
        "Power BI",
        "Excel",
        "Financial Modeling",
        "Product Strategy",
        "KPI Analysis",
        "Dashboarding"
      ],
      projectOrder: [
        "clink-product-strategy",
        "iam-financial-model-and-unit-economics",
        "customer-review-analysis",
        "automatic-portfolio-risk-management",
        "market-news-sentiment-sp500-direction",
        "alphatalk-investment-ai-agent",
        "global-market-intelligence-platform",
        "optimal-order-placement",
        "linear-programming-optimization",
        "iam-influencer-marketing-platform",
        "myindigo-accessibility-ai-agent"
      ]
    },
    data: {
      title: "Data Analyst / Data Engineering Candidate",
      intro:
        "I clean messy data, build reliable pipelines, and turn raw inputs into decision-ready analysis.",
      whyFit:
        "Experience across SAP data, BI reporting, API collection, customer analytics, and automated portfolio workflows.",
      introParagraphs: [
        "I am targeting entry-level Data Analyst and Data Engineering roles where I can work close to messy source data, build reliable analytical workflows, and help teams trust the numbers they use.",
        "My projects span SQL and Python analysis, API-based collection, time-series alignment, dashboarding, customer review analytics, and automation pipelines that move from raw inputs to model-ready or decision-ready datasets."
      ],
      entryDescription: "For SQL, Python, dashboards, pipelines, and analytics workflows.",
      skillCards: [
        {
          title: "Analytics Stack",
          description:
            "Hands-on analysis in SQL and Python for KPI reporting, segmentation, time-series workflows, and decision support.",
          chips: ["SQL", "Python", "Pandas", "NumPy"]
        },
        {
          title: "Pipelines & Data Prep",
          description:
            "API collection, ETL-style cleaning, time-series alignment, and model-ready dataset creation across structured and unstructured data.",
          chips: ["API Pipelines", "ETL", "PostgreSQL", "Data Cleaning"]
        },
        {
          title: "BI & Delivery",
          description:
            "Dashboarding and insight delivery through Power BI, Tableau, and clear reporting outputs for business users.",
          chips: ["Power BI", "Tableau", "Dashboards", "KPI Reporting"]
        }
      ],
      badges: [
        "SQL",
        "Python",
        "Pandas",
        "Power BI",
        "Tableau",
        "PostgreSQL",
        "API Pipelines",
        "ETL",
        "Data Cleaning",
        "KPI Dashboards"
      ],
      projectOrder: [
        "customer-review-analysis",
        "market-news-sentiment-sp500-direction",
        "automatic-portfolio-risk-management",
        "alphatalk-investment-ai-agent",
        "optimal-order-placement",
        "linear-programming-optimization",
        "myindigo-accessibility-ai-agent",
        "global-market-intelligence-platform"
      ]
    },
    finance: {
      title: "Financial Analyst / FP&A Candidate",
      intro:
        "I use financial models, KPI reporting, and scenario analysis to explain performance and support better decisions.",
      whyFit:
        "Experience across SAP reporting, unit economics, portfolio analytics, and finance-focused dashboards.",
      introParagraphs: [
        "I am targeting entry-level Financial Analyst and FP&A roles where I can use modeling, KPI reporting, and structured analysis to explain performance and support better operating decisions.",
        "My work includes financial modeling, variance-style thinking, scenario planning, portfolio analytics, unit economics, and dashboarding, with experience connecting business drivers to clearer planning and reporting outputs."
      ],
      entryDescription: "For financial modeling, planning, reporting, and operating decisions.",
      skillCards: [
        {
          title: "Financial Modeling",
          description:
            "Built models around pricing, unit economics, portfolio logic, and business drivers to support clearer decisions.",
          chips: ["Excel", "Financial Modeling", "Unit Economics", "Scenario Planning"]
        },
        {
          title: "Reporting & KPI Analysis",
          description:
            "Worked with KPI reporting, dashboard outputs, and structured performance analysis tied to operating questions.",
          chips: ["Power BI", "KPI Reporting", "Forecasting", "Variance Thinking"]
        },
        {
          title: "Finance Data Context",
          description:
            "Experience connecting finance data, planning assumptions, and analytical workflows across reporting and project settings.",
          chips: ["SAP Data", "Portfolio Analytics", "Planning", "Decision Support"]
        }
      ],
      badges: [
        "Excel",
        "Financial Modeling",
        "FP&A",
        "Forecasting",
        "Variance Analysis",
        "Power BI",
        "SAP Data",
        "Unit Economics",
        "Scenario Planning",
        "Portfolio Analytics"
      ],
      projectOrder: [
        "iam-financial-model-and-unit-economics",
        "global-market-intelligence-platform",
        "automatic-portfolio-risk-management",
        "linear-programming-optimization",
        "market-news-sentiment-sp500-direction",
        "optimal-order-placement",
        "customer-review-analysis",
        "alphatalk-investment-ai-agent"
      ]
    },
    product: {
      title: "Product & Strategy Candidate",
      intro:
        "I turn user problems and business goals into scoped MVPs, measurable KPIs, and execution plans.",
      whyFit:
        "Experience across MVP scoping, growth operations, AI product logic, and cross-functional execution.",
      introParagraphs: [
        "I am targeting product-focused startup roles where I can help turn user pain points, business goals, and technical constraints into clearer product direction and execution.",
        "My experience includes MVP scoping, KPI design, marketplace logic, AI product framing, growth and content strategy, and cross-functional work with developers, operators, and business stakeholders."
      ],
      entryDescription: "For MVP scoping, growth, AI product logic, and startup execution.",
      skillCards: [
        {
          title: "Product Framing",
          description:
            "Translate user pain points and business goals into sharper problem definitions, product direction, and MVP scope.",
          chips: ["MVP Scoping", "User Problems", "Product Strategy", "KPI Design"]
        },
        {
          title: "Growth & Go-to-Market",
          description:
            "Built experience in marketplace logic, content planning, growth operations, and positioning for early-stage products.",
          chips: ["Go-to-Market", "Growth", "Content Strategy", "Startup Operations"]
        },
        {
          title: "Execution & Analytics",
          description:
            "Work cross-functionally with developers and business stakeholders while using metrics to guide product decisions.",
          chips: ["Cross-functional", "Product Analytics", "Execution", "AI Product Logic"]
        }
      ],
      badges: [
        "Product Strategy",
        "MVP Scoping",
        "KPI Design",
        "User Research",
        "Go-to-Market",
        "Startup Operations",
        "Growth",
        "Cross-functional Execution",
        "Product Analytics"
      ],
      projectOrder: [
        "clink-product-strategy",
        "iam-influencer-marketing-platform",
        "global-market-intelligence-platform",
        "myindigo-accessibility-ai-agent",
        "alphatalk-investment-ai-agent",
        "iam-financial-model-and-unit-economics",
        "customer-review-analysis"
      ]
    }
  },
  skillGroups: [
    {
      title: "Data Analysis",
      description:
        "SQL, Python (Pandas, NumPy), Tableau, Power BI, KPI analysis, cohort and funnel analysis, clustering"
    },
    {
      title: "Data Engineering",
      description:
        "PostgreSQL, Snowflake, MySQL, PySpark, ETL/ELT, API data pipelines, time-series joins, AWS, GCP"
    },
    {
      title: "Finance & FP&A",
      description:
        "Excel, forecasting, financial modeling, variance analysis, unit economics, budgeting, scenario analysis"
    },
    {
      title: "Product & PM",
      description:
        "MVP scoping, product analytics, cross-functional execution, dashboard storytelling, Jira, GitHub, Notion"
    }
  ],
  contact: {
    title: "Open to entry-level data, finance, and product-focused roles.",
    description:
      "I am looking for teams where I can help turn messy inputs into clearer decisions, stronger systems, and better execution.",
    ctaLabel: "Let's Talk",
    ctaHref: "mailto:gideokmin@gmail.com"
  }
};

export const projects: Project[] = [
  {
    slug: "clink-product-strategy",
    title: "Clink Product Strategy and MVP Definition",
    shortTitle: "Clink",
    kicker: "Product / Startup",
    date: "May 2025 - Present",
    label: "Research -> Product Scope\nContent + GTM",
    visualSrc: "/images/projects/clink-preview.png",
    visualAlt: "Clink website landing page preview",
    liveEmbedUrl: "https://clink.framer.website/",
    liveEmbedScale: 0.47,
    summary:
      "Led Clink across product strategy, content planning, operations, marketing, and PM work to shape an emotionally engaging MVP around visible progress, social encouragement, and habit motivation.",
    description:
      "Clink turns everyday progress into something users can see, share, and celebrate. My role was to translate that vision into a sharper product narrative, clearer MVP scope, and better cross-functional execution.",
    featured: true,
    recruiterNote:
      "Featured case study for product and startup-oriented recruiters, with strong cross-functional signal for analytical roles as well.",
    roleRelevance: {
      product: "Relevant to Product: MVP scoping, user framing, and cross-functional execution"
    },
    roles: ["product"],
    stack: ["Product Strategy", "PM", "Content Planning", "Operations", "Growth"],
    ownership: [
      "Product strategy and MVP definition",
      "Content planning and product narrative",
      "Operations and cross-functional coordination",
      "Marketing direction and positioning"
    ],
    metrics: [
      { value: "0 -> 1", label: "MVP definition support" },
      { value: "End-to-end", label: "strategy to execution" }
    ],
    problem:
      "A motivation app only works if the product feeling, feature scope, and user narrative all align. Clink needed a clearer definition of who it served, what emotional need it solved, and which MVP features would make progress feel rewarding rather than mechanical.",
    solution: [
      "Led product thinking from user research synthesis to MVP definition, translating broad ideas into a clearer product direction.",
      "Defined the concept around emotionally engaging goal tracking, including jar-based progress, lightweight social encouragement, and visual momentum.",
      "Converted user pain points into feature scope, screen-level requirements, and execution priorities in close partnership with developers.",
      "Supported positioning, content planning, and marketing direction so the product message stayed consistent with the Gen Z user motivation behind the app."
    ],
    results: [
      { value: "MVP", label: "product scope clarified" },
      { value: "PM + GTM", label: "cross-functional ownership" },
      { value: "Positioning", label: "aligned to product direction" }
    ],
    learned:
      "Clink taught me that product work is not just feature brainstorming. Good execution requires clear user definition, disciplined prioritization, strong storytelling, and enough structure for designers and developers to move with confidence.",
    links: [
      { label: "Live Website", href: "https://clink.framer.website/" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/clink-together/?viewAsMember=true"
      }
    ]
  },
  {
    slug: "global-market-intelligence-platform",
    title: "Global Market Intelligence and Portfolio Efficiency Platform",
    shortTitle: "Portfolio Efficiency Platform",
    kicker: "Product / Finance Analytics",
    date: "Academic Capstone",
    label: "Portfolio Theory -> MVP Logic\nCML Efficiency Tool",
    visualAlt: "Global market intelligence platform live prototype preview",
    liveEmbedUrl: "https://global-capstone-web.vercel.app/",
    liveEmbedScale: 0.47,
    summary:
      "Helped define an AI-powered investing MVP by translating portfolio theory, financial modeling logic, and beginner-investor needs into a product concept centered on portfolio efficiency and decision support.",
    description:
      "This capstone focused on an AI-powered global market intelligence and portfolio analytics platform for beginner investors who need more structured ways to evaluate risk, diversification, and portfolio quality.",
    featured: false,
    featuredRoles: ["product"],
    roleRelevance: {
      data: "Relevant to DA/DE: analytical logic and finance data interpretation",
      finance: "Relevant to FP&A: portfolio theory, risk-return framing, and decision support",
      product: "Relevant to Product: beginner-user framing and MVP logic"
    },
    roles: ["data", "finance", "product"],
    stack: ["Portfolio Analytics", "Financial Modeling", "CML", "MVP Planning"],
    ownership: [
      "MVP definition for beginner-investor decision support",
      "Analytical logic design for portfolio efficiency features",
      "Financial modeling framing for risk-return comparisons",
      "Translation of portfolio theory into product-ready feature concepts"
    ],
    metrics: [
      { value: "CML", label: "efficiency tool logic" },
      { value: "MVP", label: "finance feature framing" }
    ],
    problem:
      "Beginner investors often have access to market information but lack clear tools to evaluate portfolio quality, diversification, and risk-return tradeoffs in a way that supports better decisions. The challenge was to turn financial concepts into practical, understandable product features rather than leaving them as abstract theory.",
    solution: [
      "Helped define the MVP for an AI-powered global market intelligence and portfolio analytics platform, with a focus on beginner-investor decision support.",
      "Structured the analytical and financial modeling logic behind a CML-based portfolio efficiency tool that compares a user's current allocation with a more efficient risk-return alternative.",
      "Framed portfolio analytics so they could function as user-facing decision tools rather than back-office analysis alone.",
      "Connected financial theory, product logic, and beginner-user needs to shape a more usable and finance-grounded product concept."
    ],
    results: [
      { value: "CML", label: "portfolio efficiency feature" },
      { value: "Finance", label: "theory translated to product" },
      { value: "MVP", label: "analytical logic structured" }
    ],
    learned:
      "This project showed that strong finance work is not only about analysis in isolation. It also means structuring logic, defining decision frameworks, and translating financial concepts into product features that users can actually understand and act on.",
    links: [
      {
        label: "Live Prototype",
        href: "https://global-capstone-web.vercel.app/"
      }
    ]
  },
  {
    slug: "iam-influencer-marketing-platform",
    title: "IAM Two-Sided Influencer Marketing Solution",
    shortTitle: "IAM",
    kicker: "AI Product / Marketplace Strategy",
    date: "2025",
    label: "ROI Prediction -> Matching Logic\nMarket Intelligence Platform",
    liveEmbedUrl: "https://www.youtube.com/embed/_8sCxu9FHx8?start=4&rel=0",
    liveEmbedScale: 0.56,
    summary:
      "Built a two-sided AI product concept connecting brands and micro-influencers for cross-border marketing, with workflow design across creator discovery, ROI simulation, and matching.",
    description:
      "IAM was designed to help brands identify higher-fit influencers in new markets and help micro-influencers access more structured partnership opportunities, especially in cross-border campaigns such as K-beauty expansion.",
    featured: false,
    roleRelevance: {
      product: "Relevant to Product: marketplace workflow, ROI simulation, and feature scoping"
    },
    roles: ["product"],
    stack: ["AI Product", "Marketplace Design", "ROI Prediction", "Product Strategy"],
    ownership: [
      "Product structure for creator discovery, ROI simulation, and matching",
      "Business logic for ROI prediction and market-intelligence workflows",
      "PM and data-analysis framing within a 7-person ideathon team",
      "Feature definition around feedback-driven learning and match quality"
    ],
    metrics: [
      { value: "2-sided", label: "brand and creator platform" },
      { value: "7-person", label: "team project" }
    ],
    problem:
      "Brands entering new markets often rely on manual influencer discovery and surface-level metrics, while micro-influencers lack structured access to opportunities and tools to evaluate partnerships. The process becomes even less efficient in cross-border marketing where fit, local context, and expected performance are harder to assess.",
    solution: [
      "Structured IAM as a modular AI matching platform rather than a single prediction tool, separating creator discovery, ROI simulation, and matching into a clearer workflow.",
      "Defined product and business logic for ROI prediction, creator scoring, market intelligence, and campaign workflow support.",
      "Helped shape a feedback-driven system design so campaign outcomes could improve scoring and match quality over time.",
      "Connected product requirements, analytical logic, and marketplace usability into a more scalable concept for both brands and creators."
    ],
    detailVisual: {
      title: "Tech Stack Map",
      src: "/images/projects/iam/teck_map.avif",
      alt: "IAM tech stack map",
      caption:
        "A structured map of the IAM system, showing how AI product logic, matching workflows, and supporting technical components connect across the platform."
    },
    detailVisuals: [
      {
        title: "Relationship Map",
        src: "/images/projects/iam/relationship%20map.avif",
        alt: "IAM relationship map",
        caption:
          "A relationship map showing how manual matching, performance-data accumulation, AI model learning, and automated brand recommendations form a reinforcing data flywheel."
      }
    ],
    results: [
      { value: "ROI", label: "simulation before launch" },
      { value: "BI + Matching", label: "workflow-centered platform" },
      { value: "Multi-agent", label: "modular system concept" }
    ],
    learned:
      "This project reinforced that strong product strategy often comes from structuring a messy business workflow into decision-ready modules. I learned how to connect analytics logic, marketplace incentives, and user needs into a more coherent AI product concept.",
    links: [{ label: "Demo Video", href: "https://www.youtube.com/watch?v=_8sCxu9FHx8&t=4s" }]
  },
  {
    slug: "iam-financial-model-and-unit-economics",
    title: "IAM Financial Model and Unit Economics",
    shortTitle: "IAM Financial Model",
    kicker: "Finance / FP&A / Unit Economics",
    date: "2025",
    label: "Pricing -> Cost Structure\n3-Scenario Model",
    visualStyle: "financial-deck",
    visualSrc: "/images/projects/iam-financial/Untitled design (1).pdf",
    visualAlt: "IAM financial analysis presentation preview",
    summary:
      "Built a scenario-based financial model for an AI influencer-marketing platform, focusing on break-even timing, monthly burn, runway, and a $150K pre-seed funding ask.",
    description:
      "This case study tested whether IAM could scale as a viable business by linking pricing, cost structure, and usage assumptions to break-even timing, cash burn, runway, and funding needs.",
    featured: false,
    featuredRoles: ["finance"],
    roleRelevance: {
      finance: "Relevant to FP&A: pricing, cost structure, and scenario-based unit economics",
      product: "Relevant to Product: business-model validation and scalability logic"
    },
    roles: ["finance"],
    stack: ["Financial Modeling", "Unit Economics", "Scenario Planning", "Business Analysis"],
    ownership: [
      "Business model design across transaction and subscription revenue streams",
      "Scenario-based financial framework for break-even, burn, and runway testing",
      "Cost-structure modeling across API usage and operating expenses",
      "Translation of product usage assumptions into finance-ready planning logic and funding needs"
    ],
    metrics: [
      { value: "M22", label: "break-even point" },
      { value: "M19", label: "lowest cash point" },
      { value: "$150K", label: "pre-seed ask" }
    ],
    problem:
      "A strong product concept still needs a viable business model. The challenge was to test whether IAM could support sustainable economics by linking pricing, user behavior, variable costs, and operating assumptions into a structured financial model.",
    solution: [
      "Built a dual-revenue model around a $24.9 per-transaction analytics tool and a $149.9 per month subscription dashboard.",
      "Separated variable costs, including API usage estimated at about $2 per user, from fixed infrastructure and operating costs.",
      "Connected pricing, cost structure, and usage assumptions into a three-scenario financial model to evaluate contribution margin, break-even timing, and runway.",
      "Identified break-even at Month 22, measured monthly burn across scenarios, and used the downside case to frame a $150K pre-seed ask."
    ],
    results: [
      { value: "M22", label: "break-even month" },
      { value: "M19", label: "minimum cash point" },
      { value: "$150K", label: "pre-seed funding ask" }
    ],
    learned:
      "This project strengthened my ability to connect product assumptions with financial logic. It showed that a useful financial model is not just about pricing or revenue growth, but about when the business breaks even, how much cash it burns before then, and how much funding is required to get there.",
    links: [
      {
        label: "Financial Deck",
        href: "https://www.canva.com/design/DAG7QmWWv3w/dCeiI0SIkZtVQFkAOs7ikA/edit?ui=eyJEIjp7IlAiOnsiQiI6ZmFsc2V9fX0"
      }
    ]
  },
  {
    slug: "customer-review-analysis",
    title: "Global Customer Review Data Analysis for CX Diagnosis and Marketing Strategy",
    shortTitle: "Customer Review Analysis",
    kicker: "Customer Analytics / NLP",
    date: "2025",
    label: "Presentation Preview\nCustomer Review Analysis",
    visualStyle: "presentation",
    summary:
      "Turning unstructured customer reviews into actionable insights on sentiment, service pain points, and retention opportunities.",
    description:
      "This project converted large-scale review data into a structured CX-diagnosis workflow, combining sentiment analysis, customer segmentation, and Tableau-based dashboards to support customer-experience and marketing decisions.",
    featured: false,
    featuredRoles: ["data"],
    recruiterNote: "Strong fit for data and analytics recruiters looking for end-to-end analysis.",
    roleRelevance: {
      data: "Relevant to DA/DE: text analytics, sentiment scoring, and clustering",
      finance: "Relevant to FP&A: CX insights tied to retention and operating priorities",
      product: "Relevant to Product: customer pain points translated into service improvements"
    },
    roles: ["data"],
    stack: ["Python", "Pandas", "VADER", "K-Means", "Tableau"],
    ownership: [
      "Fashion Nova review analysis framed as a CX and retention diagnosis project",
      "Data cleaning, preprocessing, and tokenization for unstructured review text",
      "VADER sentiment scoring and K-means segmentation analysis",
      "Business-facing Tableau storytelling for marketing and service recommendations"
    ],
    metrics: [
      { value: "131K+", label: "reviews analyzed" },
      { value: "181", label: "countries covered" },
      { value: "4", label: "actionable customer segments" }
    ],
    problem:
      "Although a large volume of customer reviews was available, Fashion Nova lacked a structured way to quantify recurring CX issues and prioritize improvements. Complaints around customer service and order fulfillment appeared repeatedly, but were not being translated into actionable insights.",
    caseStudyOverviewTitle: "CX Diagnosis and Marketing Strategy",
    caseStudyProblemTitle: "Three insight tracks",
    caseStudyVisualMode: "panel",
    panelVisualHiddenSteps: [2, 3, 7],
    solution: [
      "Built a Python and Pandas pipeline for preprocessing, tokenization, and review-data cleaning.",
      "Applied VADER sentiment analysis to score each review from negative 1 to positive 1.",
      "Used K-means clustering on Recency, Frequency, and Satisfaction to define actionable customer segments.",
      "Visualized country-level, issue-level, and service-performance patterns in Tableau dashboards."
    ],
    detailVisual: {
      title: "Global CX Map",
      src: "/images/projects/customer-review-analysis/customer-service-worldmap.webp",
      alt: "Customer service performance world map",
      caption:
        "A global view of customer-service sentiment patterns, helping highlight where recurring CX issues concentrate across high-volume markets."
    },
    problemHighlights: [
      "Customer Review Sentiment and Rating Analysis",
      "Customer Segmentation by Behavior and Satisfaction",
      "Customer Service Performance Analysis"
    ],
    caseStudies: [
      {
        title: "Insight 1 / Sentiment and Keyword Drivers",
        objectiveLabel: "Focus",
        objective:
          "Identify the key drivers of customer satisfaction and dissatisfaction through sentiment scoring and keyword-level analysis.",
        constraintsLabel: "What was analyzed",
        constraints: [
          "Customer-review text and rating distributions",
          "Recurring complaint themes such as shipping, refunds, and service interactions",
          "Positive themes linked to pricing, quality, and ease of use"
        ],
        approachLabel: "Method",
        approach: [
          "Built a preprocessing and tokenization pipeline for large-scale review text.",
          "Applied VADER sentiment scoring to assign each review a normalized sentiment value.",
          "Compared positive and negative review language to isolate operational and product-related drivers."
        ],
        visual: {
          title: "Sentiment and Keyword Analysis",
          src: "/images/projects/customer-review-analysis/word-analysis.webp",
          alt: "Word analysis and sentiment drivers",
          caption:
            "Keyword and sentiment analysis used to distinguish operational complaints from product-value signals."
        },
        resultsLabel: "Insight",
        results: [
          {
            label: "Negative reviews",
            value: "Shipping / refunds / service",
            note: "Negative reviews were consistently tied to shipping delays, refunds, and customer-service issues."
          },
          {
            label: "Positive reviews",
            value: "Pricing / quality / ease of use",
            note: "Positive feedback emphasized affordability, product quality, and ease of use."
          },
          {
            label: "Takeaway",
            value: "Operational gap",
            note: "The analysis revealed a clear gap between product satisfaction and the operational experience around fulfillment and service."
          }
        ]
      },
      {
        title: "Insight 2 / Customer Segmentation",
        objectiveLabel: "Focus",
        objective:
          "Cluster customers by behavior and satisfaction to identify which groups matter most for retention and growth.",
        constraintsLabel: "What was analyzed",
        constraints: [
          "Recency of review activity",
          "Frequency of engagement or review behavior",
          "Satisfaction signals derived from sentiment and ratings"
        ],
        approachLabel: "Method",
        approach: [
          "Used K-means clustering on Recency, Frequency, and Satisfaction variables.",
          "Mapped segment behavior to business-facing retention and churn interpretations.",
          "Translated segment outputs into actionable marketing and CX priorities."
        ],
        visual: {
          title: "Customer Segmentation",
          src: "/images/projects/customer-review-analysis/customer-segmentation.avif",
          alt: "Customer segmentation by behavior and satisfaction",
          caption:
            "K-means segmentation used to identify high-priority groups for retention, advocacy, and churn prevention."
        },
        resultsLabel: "Insight",
        results: [
          {
            label: "Highest priority",
            value: "At-risk Frequent Buyers",
            note: "This segment combined high activity with low satisfaction, making it the most urgent retention risk."
          },
          {
            label: "Retention strength",
            value: "Loyal Advocates and New Happy Users",
            note: "These groups showed stronger satisfaction and engagement patterns, indicating retention and advocacy upside."
          },
          {
            label: "Win-back need",
            value: "Inactive Detractors",
            note: "This group reflected churned or dissatisfied users who would require targeted win-back strategies."
          }
        ]
      },
      {
        title: "Insight 3 / Customer Service Performance",
        objectiveLabel: "Focus",
        objective:
          "Evaluate how customer-service quality varied across regions and determine where operational improvements should be prioritized.",
        constraintsLabel: "What was analyzed",
        constraints: [
          "Sentiment-score distributions by region",
          "Rating distributions linked to service experience",
          "High-volume markets such as the United States and Canada"
        ],
        approachLabel: "Method",
        approach: [
          "Visualized service-related sentiment and rating patterns in Tableau.",
          "Compared regional distributions to identify where service pain points were concentrated.",
          "Used review volume and negativity concentration to frame operational priority."
        ],
        visual: {
          title: "Customer Service Performance",
          src: "/images/projects/customer-review-analysis/customer-service-rating.avif",
          alt: "Customer service performance analysis",
          caption:
            "A service-performance view showing how sentiment and rating distributions reveal recurring operational pain points."
        },
        resultsLabel: "Insight",
        results: [
          {
            label: "Negative share",
            value: "47.1%",
            note: "Customer service emerged as a major pain point, with 47.1 percent of reviews categorized as negative."
          },
          {
            label: "Regional concentration",
            value: "U.S. and Canada",
            note: "Negative service signals were especially concentrated in high-volume markets such as the United States and Canada."
          },
          {
            label: "Business implication",
            value: "Operational priority",
            note: "The findings supported prioritizing operational improvements in service-heavy, high-volume regions before broader expansion efforts."
          }
        ]
      }
    ],
    results: [
      { value: "131K+", label: "reviews analyzed" },
      { value: "181 Countries", label: "global review coverage" },
      { value: "4 Segments", label: "marketing recommendations" }
    ],
    learned:
      "This project strengthened my ability to turn unstructured customer feedback into structured CX and marketing insights. It also showed how data work becomes more valuable when sentiment, behavior, and regional patterns are translated into business-facing priorities rather than left as isolated analysis outputs.",
    links: [
      { label: "Presentation", href: "https://canva.link/079p19yw6do2jlm" }
    ]
  },
  {
    slug: "alphatalk-investment-ai-agent",
    title: "AlphaTalk Investment AI Agent",
    shortTitle: "AlphaTalk",
    kicker: "AI Agent / Data Engineering",
    date: "2025",
    label: "Market Data -> LLM Signals\nKakaoTalk Delivery",
    summary:
      "Built an LLM-powered investment assistant that consolidates quant, fundamental, and news signals into one decision-ready buy or sell recommendation delivered through KakaoTalk.",
    description:
      "This project focused on the data pipeline and orchestration layer behind an investment analysis service for Mirae Asset Securities, turning noisy structured and unstructured market inputs into a single actionable output.",
    featured: false,
    roleRelevance: {
      data: "Relevant to DA/DE: multi-source ingestion and signal aggregation workflow",
      finance: "Relevant to FP&A: market, disclosure, and text signals in one decision layer",
      product: "Relevant to Product: AI assistant workflow and user-facing recommendation flow"
    },
    roles: ["data", "finance"],
    stack: ["Data Engineering", "LLM Pipeline", "FinBERT", "KakaoTalk"],
    ownership: [
      "End-to-end data pipeline design across market, disclosure, and text sources",
      "Data engineering for ingestion, cleaning, tokenization, and feature generation",
      "PM ownership of the overall service flow and recommendation logic",
      "Integration of multi-agent signals into a user-facing decision output"
    ],
    metrics: [
      { value: "Multi-agent", label: "signal aggregation flow" },
      { value: "KakaoTalk", label: "decision delivery surface" }
    ],
    problem:
      "Retail investors face fragmented signals across price data, disclosures, and market text, making it hard to turn scattered information into a single decision-ready view. The challenge was to build a service that could consolidate those noisy inputs into a concise recommendation users could actually act on.",
    solution: [
      "Built an end-to-end pipeline ingesting OHLCV data from yfinance, corporate disclosures from DART OpenAPI, and unstructured text from news, forums, and Reddit.",
      "Designed the cleaning, tokenization, and feature-generation workflow so structured market indicators and text signals could feed the same analysis layer.",
      "Applied FinBERT and Korean LLMs such as HyperCLOVA X and KoBERT for sentiment and text understanding across market narratives.",
      "Aggregated quant, fundamental, and news-agent outputs into a weighted final recommendation and delivered the decision through KakaoTalk."
    ],
    results: [
      { value: "End-to-end", label: "investment data pipeline" },
      { value: "Weighted", label: "multi-signal decision logic" },
      { value: "LLM", label: "text understanding layer" }
    ],
    learned:
      "This project strengthened my interest in data engineering because the value of the product depended on building a reliable pipeline before any final recommendation could work. It also showed me how PM ownership and backend data design need to move together when the end product is a decision system.",
    links: []
  },
  {
    slug: "automatic-portfolio-risk-management",
    title: "Automatic Portfolio Risk Management",
    shortTitle: "Portfolio Risk Management",
    kicker: "Data Engineering / Finance Automation",
    date: "2025",
    label: "Inverse Volatility -> Rebalance\nAWS + Upbit API",
    summary:
      "Built an automated, timezone-aware crypto portfolio rebalancing system that computes inverse-volatility target weights daily, generates trade adjustments, and logs every decision for reproducible execution.",
    description:
      "This personal project focused on the data pipeline and automation layer behind a risk-based portfolio management workflow, combining market data ingestion, volatility modeling, rebalance logic, and deployment-ready scheduling.",
    featured: false,
    roleRelevance: {
      data: "Relevant to DA/DE: automated portfolio pipeline, logging, and AWS scheduling",
      finance: "Relevant to FP&A: risk-based allocation and portfolio performance tracking"
    },
    roles: ["data", "finance"],
    stack: ["Python", "Upbit API", "AWS", "Portfolio Analytics"],
    ownership: [
      "End-to-end rebalancing pipeline design from OHLCV ingestion to trade adjustment output",
      "Data engineering for rolling-volatility calculation, validation, and logging",
      "PM ownership of the full system flow and production-oriented automation design",
      "Risk-based allocation logic for reproducible, auditable portfolio management"
    ],
    metrics: [
      { value: "Daily", label: "automated rebalance cycle" },
      { value: "20-day", label: "inverse-volatility weighting window" }
    ],
    problem:
      "Crypto portfolios are hard to manage consistently when position sizing, rebalance timing, and trade adjustments are handled manually. The challenge was to build a system that could translate a risk-management rule into a repeatable, auditable workflow rather than relying on ad hoc portfolio decisions.",
    solution: [
      "Built a Python-based rebalancing bot using the Upbit API and inverse-volatility weighting so lower 20-day volatility assets received higher target weights.",
      "Implemented the full workflow: fetch OHLCV data, compute rolling volatility, generate target allocations, and calculate buy or sell adjustments for rebalance.",
      "Added validation, visualization, and an auditable logging layer that persisted portfolio state and timestamped every rebalance decision.",
      "Designed the system for production-friendly automation with timezone-aware execution, AWS scheduling options, and environment-variable-based secrets management."
    ],
    results: [
      { value: "Automated", label: "daily rebalance workflow" },
      { value: "Auditable", label: "state and log persistence" },
      { value: "Risk-based", label: "allocation framework" }
    ],
    learned:
      "This project reinforced how much good finance automation depends on reliable data engineering. A useful portfolio-management system is not only about the allocation formula, but also about building a workflow that is reproducible, observable, and safe to operate over time.",
    links: []
  },
  {
    slug: "optimal-order-placement",
    title: "Optimal Order Placement",
    shortTitle: "Optimal Order Placement",
    kicker: "Execution Modeling / Market Microstructure",
    date: "2025",
    label: "L1 Data -> Venue Snapshots\nOrder Allocation Backtest",
    summary:
      "Implemented and extended the Cont and Kukanov (2013) static order allocation model to backtest optimal parent-order splitting across fragmented venues using historical Level-1 limit order book data.",
    description:
      "This personal project focused on execution modeling across fragmented venues, combining market-microstructure logic, back-end data processing, and finance-oriented cost minimization in a reproducible backtest workflow.",
    featured: false,
    roleRelevance: {
      data: "Relevant to DA/DE: backtesting workflow and market-data preprocessing",
      finance: "Relevant to FP&A: execution cost analysis and trading-efficiency logic"
    },
    roles: ["data", "finance"],
    stack: ["Python", "Data Science", "Backtesting", "Execution Analytics"],
    ownership: [
      "End-to-end backtest pipeline from Level-1 preprocessing to venue-snapshot construction",
      "Execution-cost modeling across market orders, limit orders, fees, rebates, and queue uncertainty",
      "Parameter tuning for overfill, underfill, and queue-risk penalties",
      "Baseline comparison against Best Ask, TWAP, and VWAP execution logic"
    ],
    metrics: [
      { value: "L1", label: "limit-order-book data pipeline" },
      { value: "bps", label: "savings reporting versus baselines" }
    ],
    problem:
      "Executing a large parent order across fragmented venues involves tradeoffs between execution certainty, queue position, fees, rebates, and price improvement. The challenge was to turn that market-microstructure problem into a backtestable allocation framework rather than relying on simple single-venue or naive benchmark execution.",
    solution: [
      "Implemented the Cont and Kukanov (2013) static order allocation model to split a parent order into market and limit orders across venues.",
      "Built an objective function that minimized expected execution cost while penalizing overfills, underfills, and queue-related uncertainty through tunable lambda_over, lambda_under, and theta_queue parameters.",
      "Delivered an end-to-end workflow covering raw Level-1 preprocessing, venue snapshot construction, brute-force grid-search optimization, and baseline evaluation.",
      "Ran backtests with parameter tuning and reported total cost, average execution price, and basis-point savings versus Best Ask, TWAP, and VWAP."
    ],
    results: [
      { value: "Static model", label: "Cont and Kukanov execution framework" },
      { value: "Grid search", label: "allocation optimization workflow" },
      { value: "Backtested", label: "benchmark comparison pipeline" }
    ],
    learned:
      "This project strengthened my interest in finance-oriented data systems because execution quality depends on both sound modeling and disciplined back-end workflows. It also showed how market microstructure theory becomes much more valuable when translated into a pipeline that can be tuned, stress-tested, and compared against practical benchmarks.",
    links: []
  },
  {
    slug: "market-news-sentiment-sp500-direction",
    title: "Market News Sentiment and S&P 500 Return Direction Analysis",
    shortTitle: "Market News Sentiment Analysis",
    kicker: "Course Project / Data Science Project",
    date: "Spring 2026",
    label: "News API -> Time-Series Merge\nBayesian Logistic Regression",
    showDetailVisual: false,
    cardDetails: [
      { label: "Course", value: "Foundations of Data Science, Spring 2026" },
      { label: "Institution", value: "NYU Tandon School of Engineering" },
      { label: "Type", value: "Course Project" },
      { label: "Role", value: "Individual / Course Project" }
    ],
    summary:
      "Course project analyzing whether macroeconomic news sentiment is associated with next-day S&P 500 return direction through API collection, time-series alignment, and Bayesian logistic regression.",
    description:
      "This Spring 2026 Foundations of Data Science project at NYU Tandon explored whether daily macroeconomic news sentiment could help explain next-day S&P 500 direction. I framed it honestly as a course project, but used it to demonstrate API-based data collection, time-series data preparation, leakage-aware feature engineering, and uncertainty-aware statistical modeling.",
    featured: false,
    roleRelevance: {
      data: "Relevant to DA/DE: API collection, time-series joins, and model-ready dataset creation",
      finance: "Relevant to FP&A: finance data interpretation under uncertainty"
    },
    roles: ["data", "finance"],
    stack: [
      "Data Analytics",
      "Finance Analytics",
      "Bayesian Modeling",
      "API Data",
      "Time-Series Analysis"
    ],
    ownership: [
      "Collected article-level macro news sentiment data from an external API and paired it with S&P 500 return data",
      "Cleaned, normalized, and merged time-series datasets into a model-ready analytical table",
      "Engineered treatment, control, and outcome variables with next-day alignment to avoid future information leakage",
      "Built a reproducible Bayesian logistic regression workflow in Google Colab to communicate probability-based insights under uncertainty"
    ],
    metrics: [
      { value: "Course", label: "Foundations of Data Science" },
      { value: "Spring 2026", label: "NYU Tandon project" }
    ],
    problem:
      "Can daily macroeconomic news sentiment help explain the next-day direction of the S&P 500?",
    problemHighlights: [
      "The project tested whether daily macroeconomic news sentiment was associated with next-day S&P 500 direction rather than claiming a production trading signal.",
      "The core data challenge was turning article-level API output and market time-series data into one clean, date-aligned analytical dataset.",
      "The modeling challenge was interpreting the relationship under uncertainty without introducing future information leakage."
    ],
    solution: [
      "Collected article-level news sentiment data, aggregated it into daily macro sentiment scores, and merged it with S&P 500 return data.",
      "Shifted the return variable so today’s sentiment aligned with tomorrow’s market direction, which helped avoid future information leakage during model setup.",
      "Built a Bayesian logistic regression model in PyMC to estimate whether positive macro news sentiment increased the probability of a positive next-day S&P 500 return.",
      "Used a reproducible Google Colab workflow to prepare data, fit the model, and communicate uncertainty-aware findings."
    ],
    detailVisual: {
      title: "Project Submission Preview",
      src: "/images/projects/Data%20Science/FDS_submission.pdf",
      alt: "Foundations of Data Science course project submission PDF preview",
      caption:
        "An A4-style project submission preview showing the analytical framing, workflow, and uncertainty-aware modeling narrative used in the course project.",
      kind: "pdf"
    },
    caseStudyOverviewTitle: "Course Project Overview",
    caseStudyProblemTitle: "Analytical Question and Data Framing",
    caseStudies: [
      {
        title: "Data Sources and Analytical Dataset",
        objectiveLabel: "Overview",
        objective:
          "Build a clean daily analytical dataset that links macroeconomic news sentiment to next-day S&P 500 direction.",
        constraintsLabel: "Data sources",
        constraints: [
          "Alpha Vantage News Sentiment API",
          "S&P 500 historical price data",
          "Article-level sentiment scores",
          "Daily market return series"
        ],
        approachLabel: "Workflow",
        approach: [
          "Collected article-level news sentiment data and filtered it to macroeconomic topics relevant to the analytical question.",
          "Aggregated article-level sentiment into daily macro sentiment scores so the news signal could be aligned with market data.",
          "Normalized dates and merged the sentiment table with S&P 500 returns to create a model-ready time-series dataset."
        ],
        resultsLabel: "DA/DE signal",
        results: [
          {
            label: "Pipeline built",
            value: "API to analytical dataset",
            note: "The project demonstrated a full workflow from raw external API output to a cleaned daily table ready for modeling."
          },
          {
            label: "Core relevance",
            value: "Time-series data preparation",
            note: "The strongest DA and DE signal in this project was the data alignment work needed before any model could be meaningfully fitted."
          },
          {
            label: "Business framing",
            value: "Alternative financial data",
            note: "The dataset design reflected how non-price information can be structured into an analytical finance workflow."
          }
        ]
      },
      {
        title: "Feature Engineering and Model Design",
        objectiveLabel: "Analytical question",
        objective:
          "Evaluate whether positive macro news sentiment increased the probability of a positive next-day S&P 500 return.",
        constraintsLabel: "Feature setup",
        constraints: [
          "Treatment: daily macro news sentiment",
          "Control: same-day S&P 500 return",
          "Outcome: next-day S&P 500 return direction",
          "No future information leakage in the time-series setup"
        ],
        approachLabel: "Methods",
        approach: [
          "Shifted the return variable so that today’s sentiment was aligned with tomorrow’s return direction.",
          "Used Bayesian logistic regression in PyMC with Pandas and NumPy-based feature preparation.",
          "Applied posterior predictive checks and probability-based interpretation rather than treating the output as a deterministic forecast."
        ],
        resultsLabel: "Modeling takeaway",
        results: [
          {
            label: "Model choice",
            value: "Bayesian logistic regression",
            note: "The Bayesian setup helped frame the question as probability estimation under uncertainty rather than simple binary prediction."
          },
          {
            label: "Key control",
            value: "Leakage-aware alignment",
            note: "Shifting the return variable was essential because it aligned sentiment with the next-day outcome instead of accidentally using future information."
          },
          {
            label: "Reproducibility",
            value: "Notebook workflow",
            note: "The full workflow was built in a reproducible Google Colab environment to keep data preparation and modeling steps transparent."
          }
        ]
      },
      {
        title: "Result",
        objectiveLabel: "Interpretation",
        objective:
          "This project tested whether daily macroeconomic news sentiment was associated with next-day S&P 500 return direction.",
        constraintsLabel: "Analytical framing",
        constraints: [
          "Framed the project as a course-based statistical analysis rather than a production trading system",
          "Focused on workflow quality, time-series alignment, and uncertainty-aware interpretation",
          "Avoided overstating predictive power from a classroom dataset and model setup"
        ],
        approachLabel: "Main takeaway",
        approach: [
          "Tested whether positive macro news sentiment was associated with a higher probability of a positive next-day S&P 500 return.",
          "Showed how alternative financial data can be collected, transformed, aligned, and analyzed under uncertainty.",
          "Demonstrated a full workflow from raw API and price data to a clean analytical dataset and interpretable statistical output."
        ],
        resultsLabel: "Key outcomes",
        results: [
          {
            label: "Question tested",
            value: "macro sentiment versus next-day direction",
            note: "The project focused on a concrete finance-related question and translated it into a structured statistical workflow."
          },
          {
            label: "Output style",
            value: "posterior probability interpretation",
            note: "The key insight was not a bold prediction claim, but an uncertainty-aware analytical framing of the relationship."
          },
          {
            label: "Why it matters",
            value: "raw API to model-ready dataset",
            note: "The project showed how raw API and market data can be transformed into a clean analytical dataset and used to evaluate a finance-related question with statistical discipline."
          }
        ]
      }
    ],
    detailSections: [
      {
        title: "Data Sources",
        bullets: [
          "Alpha Vantage News Sentiment API",
          "S&P 500 historical price data",
          "Article-level sentiment scores",
          "Daily return data"
        ]
      },
      {
        title: "Data Workflow",
        workflowSteps: [
          "News API",
          "Article-level sentiment data",
          "Macro-topic filtering",
          "Daily sentiment aggregation",
          "S&P 500 return calculation",
          "Time-series merge",
          "Next-day return alignment",
          "Bayesian logistic regression",
          "Posterior probability interpretation"
        ]
      },
      {
        title: "Feature Engineering",
        body:
          "The project defined daily macro news sentiment as the treatment variable, same-day S&P 500 return as a control, and next-day S&P 500 return direction as the outcome. The return variable was shifted so that today’s news sentiment was aligned with tomorrow’s return direction, which helped avoid future information leakage.",
        bullets: [
          "Treatment: daily macro news sentiment",
          "Control: same-day S&P 500 return",
          "Outcome: next-day S&P 500 return direction"
        ]
      },
      {
        title: "Methods",
        bullets: [
          "Python",
          "Pandas",
          "NumPy",
          "PyMC",
          "ArviZ",
          "Bayesian logistic regression",
          "Posterior predictive checks",
          "Time-series data alignment",
          "Google Colab workflow"
        ]
      },
      {
        title: "DA/DE Relevance",
        bullets: [
          "API-based data collection",
          "Data cleaning",
          "Date normalization",
          "Time-series joins",
          "Analytical dataset creation",
          "Feature engineering",
          "Reproducible notebook workflow",
          "Model-ready data preparation"
        ]
      }
    ],
    results: [
      {
        value: "Question tested",
        label: "macro sentiment versus next-day S&P 500 direction"
      },
      {
        value: "Uncertainty-aware",
        label: "posterior probability interpretation instead of overclaiming prediction"
      },
      {
        value: "End-to-end workflow",
        label: "API collection to model-ready time-series dataset"
      }
    ],
    learned:
      "This course project demonstrates my ability to move from raw API and market data to a clean analytical dataset, then use statistical modeling to evaluate a finance-related question under uncertainty.",
    links: [
      {
        label: "Project PDF",
        href: "/images/projects/Data%20Science/FDS_submission.pdf"
      }
    ]
  },
  {
    slug: "linear-programming-optimization",
    title: "Linear Programming for S&OP and Resource Allocation",
    shortTitle: "Linear Programming",
    kicker: "Optimization / Data Analysis",
    date: "2025",
    label: "Python PuLP + Excel Solver\nOptimization Models",
    visualSrc: "/images/projects/linear-programming/cover.avif",
    visualAlt: "Linear programming project visual",
    showDetailVisual: false,
    summary:
      "Built linear programming models in Excel Solver and Python PuLP to optimize production cost and advertising allocation under multiple business constraints.",
    description:
      "This academic project focused on turning business rules into optimization models for S&OP-style planning, ingredient cost minimization, and marketing resource allocation.",
    featured: false,
    roleRelevance: {
      data: "Relevant to DA/DE: optimization modeling with Excel Solver and Python PuLP",
      finance: "Relevant to FP&A: cost minimization and resource allocation under constraints"
    },
    roles: ["data"],
    stack: ["Python PuLP", "Excel Solver", "Linear Programming", "Optimization"],
    ownership: [
      "Optimization model design in Excel Solver and Python PuLP",
      "Constraint translation from business requirements",
      "Scenario comparison across strict and flexible models",
      "Decision-oriented interpretation of optimization outputs"
    ],
    metrics: [
      { value: "$24.04", label: "lowest batch cost" },
      { value: "2,370", label: "max exposure units" }
    ],
    problem:
      "Planning decisions often require optimizing for cost or exposure while still respecting strict operational constraints. The challenge was to translate those business rules into models that could recommend the best feasible outcome.",
    problemHighlights: [
      "Minimized the cost of a 50-pound ice cream batch by optimizing ingredient amounts under composition constraints for seven constituents.",
      "Maximized total advertising exposure by optimizing the number of ads across five media channels under budget, TV spending, customer reach, and monthly availability constraints."
    ],
    solution: [
      "Built an Excel Solver model to minimize the cost of a 50-pound ice cream batch while meeting composition constraints for fat, serum solids, sugar solids, egg solids, stabilizer, emulsifier, and water.",
      "Compared strict composition targets against flexible tolerance bounds to show how small constraint adjustments changed the final cost outcome.",
      "Built a Python PuLP model to maximize advertising exposure across five media channels under budget, TV spending, customer reach, and monthly availability constraints.",
      "Translated the outputs into business takeaways by comparing solution quality, feasible media mix, and the tradeoff between strict rules and better optimization outcomes."
    ],
    detailVisual: {
      title: "Model Snapshot",
      src: "/images/projects/linear-programming/cover.avif",
      alt: "Linear programming optimization project screenshot",
      caption:
        "A visual summary of the optimization work, combining the production-cost and advertising-allocation models used in the project."
    },
    caseStudies: [
      {
        title: "Problem 1 / Min Cost",
        objective: "Minimize total ingredient cost for a 50-pound ice cream batch.",
        constraints: [
          "Total batch weight = 50 lb",
          "Composition requirements for fat, serum solids, sugar solids, egg solids, stabilizer, emulsifier, and water",
          "Evaluated under both strict targets and flexible tolerance bounds"
        ],
        approach: [
          "Defined ingredient amounts as decision variables.",
          "Built a linear programming model in Excel Solver to minimize batch cost.",
          "Compared the original recipe with strict and flexible mix scenarios."
        ],
        results: [
          {
            label: "Strict model",
            value: "$25.35",
            note: "Cost decreased to $25.35 per 50-pound batch."
          },
          {
            label: "Flexible model",
            value: "$24.04",
            note: "Cost dropped further to $24.04, the lowest of all options."
          },
          {
            label: "Takeaway",
            value: "$1.31",
            note: "Allowing tolerance reduced cost by about $1.31 versus the strict model."
          }
        ]
      },
      {
        title: "Problem 2 / Max Exposure",
        objective: "Maximize total exposure quality units across five media channels.",
        constraints: [
          "Total advertising budget <= $30,000",
          "At least 10 TV ads must be selected across daytime and evening TV",
          "Spending on TV ads must be at least $18,000",
          "Total potential customer reach must be at least 50,000",
          "Each media option is limited by monthly maximum availability"
        ],
        approach: [
          "Defined decision variables for the number of ads placed in each of the five media channels.",
          "Built a Python PuLP model to maximize total exposure quality units.",
          "Solved the model under budget, TV mix, customer reach, and availability constraints."
        ],
        visual: {
          title: "Problem 2 Snapshot",
          src: "/images/projects/linear-programming/pb2.avif",
          alt: "Advertising media optimization model and output",
          caption:
            "A snapshot of the advertising-allocation model for Problem 2, showing media alternatives, PuLP optimization logic, and the final max-exposure output."
        },
        results: [
          {
            label: "Optimal media mix",
            value: "TV 10 / Web 25 / Magazine 2 / Radio 30",
            note: "Daytime TV 10, Evening TV 0, Website ads 25, Sunday magazine 2, Radio 30."
          },
          {
            label: "Maximum exposure",
            value: "2,370",
            note: "The model reached 2,370 quality units."
          },
          {
            label: "Key insight",
            value: "Lower-cost channels won",
            note: "The optimal plan favored lower-cost, high-availability channels while still satisfying TV and reach requirements."
          }
        ]
      }
    ],
    results: [
      { value: "$25.35", label: "strict-model batch cost" },
      { value: "$24.04", label: "flexible-model batch cost" },
      { value: "2,370", label: "maximum ad exposure units" }
    ],
    learned:
      "This project reinforced that good data work is not only about describing what happened. It is also about structuring a constrained decision problem so the model can recommend the best possible action.",
    links: [
      {
        label: "Project Page",
        href: "https://seanmin.framer.website/work-details/linear-programming"
      }
    ]
  },
  {
    slug: "myindigo-accessibility-ai-agent",
    title: "myIndigo Real-Time Accessibility AI Agent",
    shortTitle: "myIndigo Accessibility AI Agent",
    kicker: "AI / Accessibility",
    date: "Mar 2026",
    label: "Live Audio -> AI Alerts\nFastAPI + WebSocket",
    liveEmbedUrl: "https://www.youtube.com/embed/xyRc75k1rfg?start=6&rel=0",
    liveEmbedScale: 0.56,
    summary:
      "Built a real-time multi-agent audio pipeline that converts live microphone input into emergency and public-announcement alerts across phone and wearable devices.",
    description:
      "This project highlights backend orchestration, AI-agent integration, and practical low-latency design for an accessibility use case.",
    featured: false,
    roleRelevance: {
      data: "Relevant to DA/DE: real-time pipeline orchestration and backend data flow",
      product: "Relevant to Product: accessibility workflow and multi-agent service design"
    },
    roles: ["data", "product"],
    stack: ["Python", "FastAPI", "WebSocket", "Gemini Live", "Google ADK"],
    ownership: [
      "Backend pipeline design",
      "Real-time systems thinking",
      "AI-agent integration",
      "Accessibility use-case framing"
    ],
    metrics: [
      { value: "Real-time", label: "audio alert pipeline" },
      { value: "Multi-agent", label: "AI orchestration flow" }
    ],
    problem:
      "Important public announcements and emergency sounds are often inaccessible or hard to interpret in real time for users who need audio-awareness support.",
    solution: [
      "Designed a real-time audio pipeline using Python, FastAPI, and WebSocket.",
      "Integrated Gemini Live and Google ADK for multi-agent audio interpretation.",
      "Converted live microphone input into alert outputs for phone and wearable surfaces.",
      "Focused on low-latency delivery and practical accessibility outcomes."
    ],
    results: [
      { value: "Real-time", label: "alert pipeline" },
      { value: "Multi-agent", label: "audio workflow" },
      { value: "Hackathon", label: "Google Build with AI NYC" }
    ],
    learned:
      "This project deepened my understanding of how backend systems, AI agents, and product usability need to work together in time-sensitive applications.",
    links: [
      {
        label: "Demo Video",
        href: "https://www.youtube.com/watch?v=xyRc75k1rfg&t=6s"
      }
    ]
  }
];

export const TODO_LINK = {
  resume: "Add your resume URL or /public resume file to portfolio.externalLinks.",
  photo:
    "Add your provided headshot as /public/profile-photo.jpg, then switch the portrait component to use it directly."
};

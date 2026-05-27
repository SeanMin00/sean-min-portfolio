import type { PortfolioData, Project } from "@/types/portfolio";

export const portfolio: PortfolioData = {
  name: "Sean Min",
  title: "Entry-Level Data, Product, and Finance Candidate",
  subtitle:
    "I connect analytics, product thinking, and business context to turn messy questions into structured decisions.",
  introLead:
    "I build recruiter-friendly case studies around the way I actually work: define the problem, structure the data, clarify the decision, and turn that into action.",
  introCopy: [
    "I am a Business & Technology Management student at NYU Tandon with a Finance concentration and minors in Computer Science and Mathematics. My work sits at the intersection of analytics, product strategy, and operational decision-making.",
    "I am targeting entry-level Data Analyst, Data Engineering, Financial Analyst / FP&A, and product-focused startup roles. This portfolio is intentionally structured so recruiters can filter the work that best matches the role they are hiring for.",
    "Across startup, banking, and project environments, I have worked on KPI design, SQL and Python analysis, forecasting, dashboarding, product scoping, content strategy, and cross-functional execution."
  ],
  profileImageAlt:
    "Sean Min in a graduation gown by the East River with the New York City skyline in the background.",
  navigation: [
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Skills", href: "/#skills" },
    { label: "Contact", href: "/#contact" }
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
      date: "Dec 2026",
      title: "New York University, Tandon School of Engineering",
      subtitle:
        "B.S. in Business & Technology Management / Finance Concentration / Minors in Computer Science and Mathematics"
    }
  ],
  certifications: [
    {
      date: "Active",
      title: "Microsoft Power BI Data Analyst Associate (PL-300)",
      subtitle: "Microsoft",
      href: "https://learn.microsoft.com/en-us/users/GideokMin-2923/credentials/C706D1FCE04DF185?ref=https%3a%2f%2fwww.linkedin.com%2f"
    },
    {
      date: "Active",
      title: "AWS Certified Cloud Practitioner",
      subtitle: "Amazon Web Services",
      href: "https://www.credly.com/badges/fe4a2ceb-3737-4e12-88e4-c5717aab8a92"
    },
    {
      date: "Active",
      title: "Microsoft Office Specialist Expert",
      subtitle: "Excel and Word",
      href: "https://www.credly.com/badges/214ca656-b76e-4e58-823d-a3ddd8b94330"
    }
  ],
  roleOptions: [
    { key: "all", label: "All" },
    { key: "data", label: "Data / Analytics" },
    { key: "finance", label: "Finance / FP&A" },
    { key: "product", label: "Product / Startup" }
  ],
  skillGroups: [
    {
      title: "Data & Systems",
      description: "SQL, PostgreSQL, Snowflake, MySQL, Python, Pandas, NumPy, PySpark, R"
    },
    {
      title: "BI & Reporting",
      description:
        "Tableau, Power BI, SAP Analytics Cloud, Excel, Pivot Tables, Power Query, VLOOKUP"
    },
    {
      title: "Strategy & Operations",
      description:
        "KPI definition, cohort and funnel analysis, forecasting, variance analysis, product scoping, content strategy"
    },
    {
      title: "Platforms & Tools",
      description:
        "AWS, GCP, GitHub, Excel, PowerPoint, Word, Notion, Framer"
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
      { value: "Narrative", label: "positioning aligned to product" }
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
    summary:
      "Built a two-sided AI product concept connecting brands and micro-influencers for cross-border marketing, with workflow design across creator discovery, ROI simulation, and matching.",
    description:
      "IAM was designed to help brands identify higher-fit influencers in new markets and help micro-influencers access more structured partnership opportunities, especially in cross-border campaigns such as K-beauty expansion.",
    featured: false,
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
    results: [
      { value: "ROI", label: "simulation before launch" },
      { value: "BI + Matching", label: "workflow-centered platform" },
      { value: "Multi-agent", label: "modular system concept" }
    ],
    learned:
      "This project reinforced that strong product strategy often comes from structuring a messy business workflow into decision-ready modules. I learned how to connect analytics logic, marketplace incentives, and user needs into a more coherent AI product concept.",
    links: []
  },
  {
    slug: "iam-financial-model-and-unit-economics",
    title: "IAM Financial Model and Unit Economics",
    shortTitle: "IAM Financial Model",
    kicker: "Finance / FP&A / Unit Economics",
    date: "2025",
    label: "Pricing -> Cost Structure\n3-Scenario Model",
    visualStyle: "financial-deck",
    visualSrc: "/images/projects/iam-financial/cover-v2.png",
    visualAlt: "IAM financial analysis presentation preview",
    summary:
      "Built the financial framework for an AI influencer-marketing platform by connecting pricing, cost structure, and usage assumptions into a scenario-based unit economics model.",
    description:
      "This case study focused on whether IAM could scale as a viable business, not just as a product concept, by testing contribution margin, break-even timing, and scenario-based profitability.",
    featured: false,
    featuredRoles: ["finance"],
    roles: ["finance"],
    stack: ["Financial Modeling", "Unit Economics", "Scenario Planning", "Business Analysis"],
    ownership: [
      "Business model design across transaction and subscription revenue streams",
      "Scenario-based financial framework for growth and profitability testing",
      "Cost-structure modeling across API usage and operating expenses",
      "Translation of product usage assumptions into finance-ready planning logic"
    ],
    metrics: [
      { value: "$24.9", label: "per-transaction analytics tool" },
      { value: "$149.9", label: "monthly subscription dashboard" }
    ],
    problem:
      "A strong product concept still needs a viable business model. The challenge was to test whether IAM could support sustainable economics by linking pricing, user behavior, variable costs, and operating assumptions into a structured financial model.",
    solution: [
      "Built a dual-revenue model around a $24.9 per-transaction analytics tool and a $149.9 per month subscription dashboard.",
      "Separated variable costs, including API usage estimated at about $2 per user, from fixed infrastructure and operating costs.",
      "Connected pricing, cost structure, and usage assumptions into a three-scenario financial model to evaluate contribution margin and break-even timing.",
      "Used the model to frame IAM as a business case, not only a product concept, by tying feature assumptions back to scalability and profitability logic."
    ],
    results: [
      { value: "3 scenarios", label: "profitability framework" },
      { value: "~$2", label: "API cost per user assumption" },
      { value: "Unit economics", label: "business viability lens" }
    ],
    learned:
      "This project strengthened my ability to connect product assumptions with financial logic. It showed how pricing, usage behavior, and cost structure need to be modeled together when evaluating whether a product can scale into a real business.",
    links: [
      {
        label: "Financial Deck",
        href: "https://www.canva.com/design/DAG7QmWWv3w/dCeiI0SIkZtVQFkAOs7ikA/edit?ui=eyJEIjp7IlAiOnsiQiI6ZmFsc2V9fX0"
      }
    ]
  },
  {
    slug: "customer-review-analysis",
    title: "Customer Review Analysis",
    shortTitle: "Customer Review Analysis",
    kicker: "Customer Analytics / NLP",
    date: "Oct - Dec 2025",
    label: "Presentation Preview\nCustomer Review Analysis",
    visualStyle: "presentation",
    summary:
      "Analyzed 131K+ Fashion Nova customer reviews, applied K-Means clustering and sentiment analysis, and translated the findings into product and customer-service recommendations.",
    description:
      "This project emphasizes data cleaning, segmentation logic, sentiment workflows, and Tableau-based insight delivery rather than visualization alone.",
    featured: false,
    featuredRoles: ["data"],
    recruiterNote: "Strong fit for data and analytics recruiters looking for end-to-end analysis.",
    roles: ["data"],
    stack: ["Python", "K-Means", "NLP", "Tableau"],
    ownership: [
      "Data cleaning and exploratory analysis",
      "Customer segmentation logic",
      "Sentiment analysis workflow",
      "Stakeholder-facing Tableau storytelling"
    ],
    metrics: [
      { value: "131K+", label: "reviews analyzed" },
      { value: "30+", label: "countries covered" }
    ],
    problem:
      "Large-scale customer review data does not naturally turn into clear product or support priorities without rigorous cleaning, segmentation, and text analysis.",
    solution: [
      "Cleaned and explored 131K+ rows of customer review data.",
      "Applied K-Means clustering to segment customers by behavior and review patterns.",
      "Used NLP sentiment analysis to identify recurring positive and negative product themes.",
      "Built Tableau views that communicated practical recommendations to non-technical stakeholders."
    ],
    results: [
      { value: "131K+", label: "reviews analyzed" },
      { value: "NLP", label: "text sentiment workflow" },
      { value: "Tableau", label: "insight delivery layer" }
    ],
    learned:
      "This project strengthened my ability to connect raw text data, ML-style analysis, and stakeholder-ready recommendations in one coherent story.",
    links: [
      { label: "Presentation", href: "https://canva.link/079p19yw6do2jlm" }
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
    summary:
      "Built a real-time multi-agent audio pipeline that converts live microphone input into emergency and public-announcement alerts across phone and wearable devices.",
    description:
      "This project highlights backend orchestration, AI-agent integration, and practical low-latency design for an accessibility use case.",
    featured: false,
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

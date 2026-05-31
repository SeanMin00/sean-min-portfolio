import { portfolio, projects } from "@/data/portfolio";
import type { PortfolioData, Project, RecruiterRole } from "@/types/portfolio";
import type { Locale } from "@/components/language-provider";

type ProjectTranslation = Partial<Omit<Project, "slug">>;

const portfolioKo: Partial<PortfolioData> = {
  title: "데이터, 파이낸스, 프로덕트 전략 포지션을 준비하는 신입 후보",
  subtitle:
    "저는 분석, 파이낸스, 프로덕트 사고를 연결해 복잡한 비즈니스 질문을 구조화된 의사결정, 측정 가능한 워크플로우, 실행 가능한 인사이트로 바꿉니다.",
  introLead:
    "제 강점은 데이터, 파이낸스, 프로덕트 실행이 만나는 지점에 있습니다.",
  introCopy: [
    "저는 NYU Tandon에서 Business & Technology Management를 전공하고 있으며, Finance concentration과 Computer Science, Mathematics 부전공을 하고 있습니다. 제 경험은 분석, 프로덕트 전략, 운영 의사결정이 만나는 지점에 있습니다.",
    "현재 Data Analyst, Data Engineering, Financial Analyst / FP&A, 그리고 product-focused startup 포지션을 목표로 하고 있습니다. 이 포트폴리오는 리크루터가 채용 포지션에 맞는 프로젝트를 빠르게 필터링해 볼 수 있도록 의도적으로 구성했습니다.",
    "스타트업, 금융, 프로젝트 환경 전반에서 KPI 설계, SQL 및 Python 분석, forecasting, dashboarding, product scoping, content strategy, cross-functional execution을 경험했습니다."
  ],
  navigation: [
    { label: "소개", href: "/portfolio#about" },
    { label: "프로젝트", href: "/portfolio#projects" },
    { label: "기술", href: "/portfolio#skills" },
    { label: "연락", href: "/portfolio#contact" }
  ],
  summaryCards: [
    {
      title: "커리어 포커스",
      description:
        "신입 후보로서 세 가지 리크루터 관점에 맞춰 포트폴리오를 구성했습니다. 데이터/분석, Finance/FP&A, 그리고 product 또는 startup execution입니다.",
      chips: ["데이터", "파이낸스", "프로덕트"]
    },
    {
      title: "일하는 방식",
      description:
        "모호한 비즈니스 요구를 구조화된 분석, 범위가 명확한 이니셔티브, 측정 가능한 KPI, 실제 실행 가능한 플랜으로 바꿉니다.",
      chips: ["분석적", "구조적", "협업형"]
    },
    {
      title: "프로젝트 관점",
      description:
        "각 케이스 스터디는 문제, 제가 만든 시스템 또는 워크플로우, 의사결정 임팩트, 그리고 배운 점이 드러나도록 정리했습니다.",
      chips: ["케이스 스터디", "실행", "의사결정"]
    }
  ],
  education: [
    {
      date: "2026년 5월",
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
    { key: "all", label: "전체" },
    { key: "data", label: "Data Analyst (Engineer)" },
    { key: "finance", label: "Financial Analyst (FP&A)" },
    { key: "product", label: "Product & Strategy" }
  ],
  roleLenses: {
    all: {
      title: "Entry-Level Data, Finance, and Product Strategy Candidate",
      intro:
        "저는 복잡한 비즈니스 질문을 팀이 실제로 쓸 수 있는 분석, 모델, 워크플로우로 바꿉니다.",
      introParagraphs: [
        "현재 데이터/분석, Finance/FP&A, 그리고 product 또는 startup strategy 관련 신입 포지션을 목표로 하고 있습니다. 이 포트폴리오는 리크루터가 채용 포지션에 맞는 제 작업을 빠르게 볼 수 있도록 의도적으로 구성했습니다.",
        "스타트업, 금융, 프로젝트 환경 전반에서 KPI 설계, SQL 및 Python 분석, forecasting, dashboarding, product scoping, content strategy, cross-functional execution을 경험했습니다."
      ],
      entryDescription: "전체 포트폴리오를 보면서 모든 트랙을 함께 살펴보세요.",
      skillCards: [
        {
          title: "Data & Analytics",
          description:
            "SQL, Python, 대시보드, 구조화된 분석을 통해 raw data를 실제 비즈니스 인사이트로 바꾸는 역량입니다.",
          chips: ["SQL", "Python", "Power BI", "Tableau"]
        },
        {
          title: "Finance & Planning",
          description:
            "재무 모델링, KPI 리포팅, 시나리오 기반 사고를 통해 성과와 의사결정을 지원합니다.",
          chips: ["Excel", "Forecasting", "Unit Economics", "KPI Analysis"]
        },
        {
          title: "Product & Execution",
          description:
            "제품 스코핑, cross-functional execution, startup-oriented problem solving을 measurable outcome 중심으로 수행합니다.",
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
        "저는 지저분한 데이터를 정리하고, 신뢰할 수 있는 파이프라인을 만들고, raw input을 decision-ready analysis로 바꿉니다.",
      whyFit:
        "SAP 데이터, BI 리포팅, API 수집, 고객 분석, 자동화된 포트폴리오 워크플로우 경험이 있습니다.",
      introParagraphs: [
        "현재 지저분한 source data를 다루고, 신뢰할 수 있는 analytical workflow를 만들고, 팀이 믿고 쓸 수 있는 데이터를 제공하는 entry-level Data Analyst / Data Engineering 역할을 목표로 하고 있습니다.",
        "제 프로젝트는 SQL 및 Python 분석, API 기반 수집, time-series 정렬, dashboarding, customer review analytics, 그리고 raw input을 model-ready 또는 decision-ready dataset으로 바꾸는 자동화 파이프라인까지 폭넓게 담고 있습니다."
      ],
      entryDescription: "SQL, Python, 데이터 파이프라인, 대시보드 중심으로 보고 싶을 때.",
      skillCards: [
        {
          title: "Analytics Stack",
          description:
            "SQL과 Python 기반 분석으로 KPI 리포팅, 세그멘테이션, time-series workflow, decision support를 수행합니다.",
          chips: ["SQL", "Python", "Pandas", "NumPy"]
        },
        {
          title: "Pipelines & Data Prep",
          description:
            "API 수집, ETL-style 정제, time-series alignment, model-ready dataset creation을 structured/unstructured data 전반에서 다뤘습니다.",
          chips: ["API Pipelines", "ETL", "PostgreSQL", "Data Cleaning"]
        },
        {
          title: "BI & Delivery",
          description:
            "Power BI, Tableau, clear reporting output을 통해 business user가 바로 활용할 수 있는 인사이트를 전달합니다.",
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
        "저는 재무 모델, KPI 리포팅, 시나리오 분석을 연결해 성과를 설명하고 더 나은 의사결정을 지원합니다.",
      whyFit:
        "SAP 기반 리포팅, unit economics, portfolio analytics, finance dashboard 경험이 있습니다.",
      introParagraphs: [
        "현재 modeling, KPI reporting, structured analysis를 바탕으로 성과를 설명하고 더 나은 운영 의사결정을 지원하는 entry-level Financial Analyst / FP&A 역할을 목표로 하고 있습니다.",
        "재무 모델링, variance-style thinking, scenario planning, portfolio analytics, unit economics, dashboarding 경험을 통해 business driver를 보다 명확한 planning 및 reporting output으로 연결하는 작업에 강점이 있습니다."
      ],
      entryDescription: "재무 모델링, 계획, 리포팅, 운영 의사결정 중심으로 보고 싶을 때.",
      skillCards: [
        {
          title: "Financial Modeling",
          description:
            "pricing, unit economics, portfolio logic, business driver를 반영한 모델을 만들어 더 명확한 의사결정을 지원했습니다.",
          chips: ["Excel", "Financial Modeling", "Unit Economics", "Scenario Planning"]
        },
        {
          title: "Reporting & KPI Analysis",
          description:
            "KPI reporting, dashboard output, structured performance analysis를 실제 운영 질문과 연결해 다뤘습니다.",
          chips: ["Power BI", "KPI Reporting", "Forecasting", "Variance Thinking"]
        },
        {
          title: "Finance Data Context",
          description:
            "finance data, planning assumption, analytical workflow를 reporting과 project context 모두에서 연결해왔습니다.",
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
        "저는 user problem과 business goal을 scoped MVP, measurable KPI, execution plan으로 바꿉니다.",
      whyFit:
        "MVP scoping, growth operations, AI product logic, cross-functional execution 경험이 있습니다.",
      introParagraphs: [
        "현재 user pain point, business goal, technical constraint를 더 명확한 product direction과 execution으로 연결하는 product-focused startup 역할을 목표로 하고 있습니다.",
        "MVP scoping, KPI design, marketplace logic, AI product framing, growth 및 content strategy, 그리고 개발자·운영·비즈니스 이해관계자와의 cross-functional execution 경험을 쌓아왔습니다."
      ],
      entryDescription: "MVP 스코핑, 성장, AI 제품 로직, 스타트업 실행 중심으로 보고 싶을 때.",
      skillCards: [
        {
          title: "Product Framing",
          description:
            "user pain point와 business goal을 더 명확한 problem definition, product direction, MVP scope로 바꾸는 역량입니다.",
          chips: ["MVP Scoping", "User Problems", "Product Strategy", "KPI Design"]
        },
        {
          title: "Growth & Go-to-Market",
          description:
            "marketplace logic, content planning, growth operation, positioning을 early-stage product 관점에서 다뤘습니다.",
          chips: ["Go-to-Market", "Growth", "Content Strategy", "Startup Operations"]
        },
        {
          title: "Execution & Analytics",
          description:
            "developers 및 business stakeholder와 cross-functional하게 일하며 metrics를 product decision에 연결합니다.",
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
      title: "데이터 분석",
      description:
        "SQL, Python (Pandas, NumPy), Tableau, Power BI, KPI 분석, cohort·funnel 분석, clustering"
    },
    {
      title: "데이터 엔지니어링",
      description:
        "PostgreSQL, Snowflake, MySQL, PySpark, ETL/ELT, API 데이터 파이프라인, 시계열 조인, AWS, GCP"
    },
    {
      title: "Finance & FP&A",
      description:
        "Excel, forecasting, financial modeling, variance analysis, unit economics, budgeting, scenario analysis"
    },
    {
      title: "프로덕트 & PM",
      description:
        "MVP scoping, product analytics, cross-functional execution, dashboard storytelling, Jira, GitHub, Notion"
    }
  ],
  contact: {
    title: "데이터, 파이낸스, 프로덕트 중심의 신입 포지션에 열려 있습니다.",
    description:
      "복잡한 입력을 더 명확한 의사결정, 더 강한 시스템, 더 나은 실행으로 바꾸는 팀을 찾고 있습니다.",
    ctaLabel: "연락하기",
    ctaHref: "mailto:gideokmin@gmail.com"
  }
};

const projectKo: Record<string, ProjectTranslation> = {
  "clink-product-strategy": {
    kicker: "프로덕트 / 스타트업",
    date: "2025년 5월 - 현재",
    summary:
      "제품 전략, 콘텐츠 기획, 운영, 마케팅, PM 업무 전반에서 Clink의 MVP 방향을 구체화하며, 눈에 보이는 진전과 사회적 응원이 결합된 감정적으로 몰입되는 경험을 설계했습니다.",
    description:
      "Clink는 일상의 진전을 사용자가 보고, 공유하고, 축하할 수 있게 만드는 제품입니다. 저는 그 비전을 더 선명한 제품 내러티브, 더 명확한 MVP 범위, 더 나은 협업 실행으로 번역하는 역할을 맡았습니다.",
    problem:
      "동기부여 앱은 제품이 주는 감정, 기능 범위, 사용자 내러티브가 함께 맞물려야만 작동합니다. Clink는 누구를 위한 서비스인지, 어떤 감정적 니즈를 해결하는지, 어떤 MVP 기능이 진전을 기계적 기록이 아니라 보람 있는 경험으로 만들지를 더 명확히 정의할 필요가 있었습니다.",
    ownership: [
      "제품 전략과 MVP 정의",
      "콘텐츠 기획과 제품 내러티브 설계",
      "운영과 cross-functional coordination",
      "마케팅 방향성과 포지셔닝 정리"
    ],
    solution: [
      "사용자 리서치 해석부터 MVP 정의까지 제품 사고를 주도하며 넓은 아이디어를 더 명확한 제품 방향으로 정리했습니다.",
      "감정적으로 몰입되는 goal tracking 개념을 정의하고, jar-based progress, 가벼운 social encouragement, visual momentum을 핵심 경험으로 구체화했습니다.",
      "사용자 pain point를 feature scope, screen-level requirement, execution priority로 바꾸고 개발자와 긴밀히 협업했습니다.",
      "포지셔닝, 콘텐츠 기획, 마케팅 방향까지 연결해 Gen Z 사용자 동기와 제품 메시지가 일관되도록 지원했습니다."
    ],
    results: [
      { value: "MVP", label: "제품 범위 명확화" },
      { value: "PM + GTM", label: "cross-functional ownership" },
      { value: "Positioning", label: "제품 방향성과 정렬" }
    ],
    learned:
      "Clink를 통해 제품 업무는 단순한 feature brainstorming이 아니라는 점을 더 분명히 배웠습니다. 좋은 실행은 명확한 사용자 정의, 우선순위 설정, 스토리텔링, 그리고 디자이너와 개발자가 자신 있게 움직일 수 있는 구조를 필요로 합니다.",
    links: [
      { label: "웹사이트", href: "https://clink.framer.website/" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/company/clink-together/?viewAsMember=true"
      }
    ]
  },
  "global-market-intelligence-platform": {
    title: "글로벌 마켓 인텔리전스 및 포트폴리오 효율성 플랫폼",
    shortTitle: "포트폴리오 효율성 플랫폼",
    kicker: "프로덕트 / 파이낸스 분석",
    date: "캡스톤 프로젝트",
    summary:
      "포트폴리오 이론, financial modeling logic, 초보 투자자 니즈를 연결해 포트폴리오 효율성과 의사결정 지원을 중심으로 한 AI 투자 MVP를 정의했습니다.",
    description:
      "이 캡스톤은 초보 투자자가 리스크, 분산, 포트폴리오 품질을 더 구조적으로 이해할 수 있도록 돕는 AI 기반 global market intelligence 및 portfolio analytics 플랫폼에 초점을 맞췄습니다.",
    problem:
      "초보 투자자는 시장 정보에 접근할 수 있어도 포트폴리오의 질, 분산 정도, risk-return tradeoff를 구조적으로 평가할 도구가 부족한 경우가 많습니다. 핵심 과제는 금융 개념을 추상적인 이론이 아니라 실제로 이해하고 사용할 수 있는 제품 기능으로 바꾸는 것이었습니다.",
    ownership: [
      "초보 투자자 의사결정 지원을 위한 MVP 정의",
      "포트폴리오 효율성 기능의 analytical logic 설계",
      "risk-return comparison을 위한 financial modeling framing",
      "portfolio theory를 product-ready feature로 번역"
    ],
    solution: [
      "초보 투자자 의사결정 지원을 중심으로 한 AI 기반 global market intelligence 및 portfolio analytics 플랫폼의 MVP를 정의했습니다.",
      "사용자의 현재 포트폴리오와 더 효율적인 risk-return allocation을 비교하는 CML 기반 포트폴리오 효율성 도구의 analytical 및 financial modeling logic를 구조화했습니다.",
      "portfolio analytics가 백오피스 분석에 머무르지 않고 사용자-facing decision tool로 작동하도록 프레이밍했습니다.",
      "financial theory, product logic, beginner-user needs를 연결해 더 사용 가능하고 finance-grounded product concept를 만들었습니다."
    ],
    results: [
      { value: "CML", label: "포트폴리오 효율성 기능" },
      { value: "Finance", label: "이론의 제품화" },
      { value: "MVP", label: "분석 로직 구조화" }
    ],
    learned:
      "이 프로젝트는 강한 finance work가 분석 자체에만 머무르지 않는다는 점을 보여줬습니다. 논리를 구조화하고, decision framework를 정의하고, 금융 개념을 사용자가 실제로 이해하고 행동할 수 있는 제품 기능으로 바꾸는 역량이 중요하다는 점을 배웠습니다.",
    links: [{ label: "라이브 프로토타입", href: "https://global-capstone-web.vercel.app/" }]
  },
  "iam-influencer-marketing-platform": {
    title: "IAM 양면 인플루언서 마케팅 솔루션",
    shortTitle: "IAM",
    kicker: "AI 프로덕트 / 마켓플레이스 전략",
    date: "2025",
    summary:
      "브랜드와 마이크로 인플루언서를 연결하는 양면 AI 제품 개념을 설계하고, creator discovery, ROI simulation, matching workflow를 중심으로 구조화했습니다.",
    description:
      "IAM은 특히 K-beauty 해외 확장처럼 cross-border marketing 환경에서 브랜드가 적합한 인플루언서를 찾고, 마이크로 인플루언서가 더 구조화된 협업 기회를 얻을 수 있도록 설계된 플랫폼입니다.",
    problem:
      "새로운 시장에 진입하는 브랜드는 수작업 인플루언서 탐색과 피상적인 지표에 의존하는 경우가 많고, 마이크로 인플루언서는 구조화된 협업 기회와 성과 관리 도구가 부족합니다. 특히 cross-border marketing에서는 적합도와 현지 맥락, 예상 성과를 평가하는 비효율이 더 커집니다.",
    ownership: [
      "creator discovery, ROI simulation, matching workflow를 위한 product structure 설계",
      "ROI prediction과 market intelligence workflow를 위한 business logic 구성",
      "7인 ideathon 팀 내 PM 및 data-analysis framing",
      "feedback-driven learning과 match quality 개선을 위한 feature definition"
    ],
    solution: [
      "IAM을 단일 예측 도구가 아닌 모듈형 AI matching platform으로 구조화해 creator discovery, ROI simulation, matching을 분리했습니다.",
      "ROI prediction, creator scoring, market intelligence, campaign workflow를 위한 product 및 business logic를 정의했습니다.",
      "캠페인 결과가 시간이 지날수록 scoring과 match quality를 개선할 수 있도록 feedback-driven system concept를 설계했습니다.",
      "제품 요구사항, analytical logic, marketplace usability를 연결해 양면 플랫폼으로서 더 확장 가능한 개념으로 정리했습니다."
    ],
    detailVisual: {
      title: "기술 스택 맵",
      src: "/images/projects/iam/teck_map.avif",
      alt: "IAM 기술 스택 맵",
      caption:
        "IAM 플랫폼 전반에서 AI product logic, matching workflow, supporting technical component가 어떻게 연결되는지를 구조적으로 보여주는 맵입니다."
    },
    detailVisuals: [
      {
        title: "관계 맵",
        src: "/images/projects/iam/relationship%20map.avif",
        alt: "IAM 관계 맵",
        caption:
          "수동 매칭, 성과 데이터 축적, AI 모델 학습, 자동 추천이 어떻게 연결되어 데이터 플라이휠을 만드는지를 보여주는 관계 맵입니다."
      }
    ],
    results: [
      { value: "ROI", label: "사전 시뮬레이션" },
      { value: "BI + Matching", label: "workflow 중심 플랫폼" },
      { value: "Multi-agent", label: "모듈형 시스템 개념" }
    ],
    learned:
      "이 프로젝트는 강한 제품 전략이 복잡한 비즈니스 워크플로우를 decision-ready module로 구조화하는 데서 나온다는 점을 보여줬습니다. analytics logic, marketplace incentive, user need를 하나의 AI product concept로 연결하는 법을 배웠습니다.",
    links: [{ label: "데모 영상", href: "https://www.youtube.com/watch?v=_8sCxu9FHx8&t=4s" }]
  },
  "iam-financial-model-and-unit-economics": {
    title: "IAM 재무 모델 및 유닛 이코노믹스",
    shortTitle: "IAM 재무 모델",
    kicker: "Finance / FP&A / 유닛 이코노믹스",
    date: "2025",
    summary:
      "AI 인플루언서 마케팅 플랫폼의 break-even timing, monthly burn, runway, 그리고 $150K pre-seed funding ask를 중심으로 scenario-based financial model을 설계했습니다.",
    description:
      "이 케이스 스터디는 IAM이 실제로 확장 가능한 비즈니스가 될 수 있는지 pricing, cost structure, usage assumption을 break-even timing, cash burn, runway, funding need와 연결해 검토한 프로젝트입니다.",
    problem:
      "좋은 제품 개념도 실행 가능한 비즈니스 모델이 필요합니다. IAM이 지속 가능한 economics를 가질 수 있는지 확인하기 위해 pricing, user behavior, variable cost, operating assumption을 하나의 structured financial model로 연결할 필요가 있었습니다.",
    ownership: [
      "transaction과 subscription revenue를 포함한 business model 설계",
      "break-even, burn, runway 검토를 위한 scenario-based financial framework 설계",
      "API usage와 operating expense를 포함한 cost-structure modeling",
      "product usage assumption을 finance-ready planning logic와 funding need로 번역"
    ],
    solution: [
      "$24.9 per-transaction analytics tool과 $149.9/month subscription dashboard를 기반으로 dual-revenue model을 설계했습니다.",
      "API usage를 포함한 variable cost와 fixed infrastructure, operating cost를 분리해 cost structure를 정리했습니다.",
      "pricing, cost structure, usage assumption을 3-scenario financial model로 연결해 contribution margin, break-even timing, runway를 검토했습니다.",
      "BEP를 M22로 확인하고, scenario별 burn rate를 측정한 뒤, downside case를 바탕으로 $150K pre-seed ask를 도출했습니다."
    ],
    results: [
      { value: "M22", label: "손익분기 시점" },
      { value: "M19", label: "최저 현금 시점" },
      { value: "$150K", label: "프리시드 투자 유치 규모" }
    ],
    learned:
      "이 프로젝트는 product assumption과 financial logic를 연결하는 역량을 강화해줬습니다. pricing이나 revenue growth만이 아니라, 언제 break-even 하는지, 그 전까지 얼마나 cash를 burn하는지, 그리고 거기까지 가기 위해 얼마의 funding이 필요한지까지 함께 모델링해야 한다는 점을 더 분명히 배웠습니다.",
    links: [
      {
        label: "재무 발표자료",
        href: "https://www.canva.com/design/DAG7QmWWv3w/dCeiI0SIkZtVQFkAOs7ikA/edit?ui=eyJEIjp7IlAiOnsiQiI6ZmFsc2V9fX0"
      }
    ]
  },
  "customer-review-analysis": {
    title: "CX 진단과 마케팅 전략을 위한 글로벌 고객 리뷰 데이터 분석",
    shortTitle: "고객 리뷰 분석",
    kicker: "고객 분석 / NLP",
    date: "2025",
    summary:
      "비정형 고객 리뷰를 감성, 서비스 pain point, 리텐션 기회에 대한 실행 가능한 인사이트로 전환했습니다.",
    description:
      "이 프로젝트는 대규모 리뷰 데이터를 구조화된 CX 진단 워크플로우로 전환하는 데 초점을 맞췄으며, sentiment analysis, customer segmentation, Tableau 기반 대시보드를 통해 고객 경험 및 마케팅 의사결정을 지원했습니다.",
    problem:
      "대량의 고객 리뷰가 존재했지만, Fashion Nova는 반복적으로 나타나는 CX 이슈를 정량화하고 개선 우선순위를 정하는 구조화된 방법이 부족했습니다. 고객 서비스와 주문 처리에 대한 불만이 반복적으로 등장했지만, 실제 실행 가능한 인사이트로 전환되지 못하고 있었습니다.",
    caseStudyOverviewTitle: "CX 진단과 마케팅 전략",
    caseStudyProblemTitle: "세 가지 인사이트 트랙",
    ownership: [
      "Fashion Nova 리뷰 데이터를 CX 및 리텐션 진단 프로젝트로 구조화",
      "비정형 리뷰 텍스트 전처리, 정제, 토크나이징",
      "VADER 감성 점수화와 K-means 세분화 분석",
      "마케팅 및 고객 서비스 의사결정을 위한 Tableau 스토리텔링"
    ],
    solution: [
      "Python과 Pandas 기반의 전처리, 토크나이징, 리뷰 데이터 정제 파이프라인을 구축했습니다.",
      "각 리뷰에 대해 -1에서 +1 사이의 점수를 부여하는 VADER sentiment analysis를 적용했습니다.",
      "Recency, Frequency, Satisfaction 기준으로 K-means clustering을 수행해 실행 가능한 고객 세그먼트를 정의했습니다.",
      "국가별, 이슈별, 서비스 성과 패턴을 Tableau 대시보드로 시각화했습니다."
    ],
    detailVisual: {
      title: "글로벌 CX 맵",
      src: "/images/projects/customer-review-analysis/customer-service-worldmap.webp",
      alt: "고객 서비스 성과 세계 지도",
      caption:
        "고객 서비스 감성 패턴을 글로벌 관점에서 시각화해, 고볼륨 시장에서 반복적으로 나타나는 CX 문제를 빠르게 식별할 수 있도록 한 맵입니다."
    },
    problemHighlights: [
      "고객 리뷰 감성과 평점 분석",
      "행동 및 만족도 기반 고객 세분화",
      "고객 서비스 성과 분석"
    ],
    caseStudies: [
      {
        title: "인사이트 1 / 감성과 키워드 드라이버",
        objectiveLabel: "분석 초점",
        objective:
          "감성 점수와 키워드 분석을 통해 고객 만족과 불만족을 유발하는 핵심 요인을 식별합니다.",
        constraintsLabel: "분석 대상",
        constraints: [
          "고객 리뷰 텍스트와 평점 분포",
          "배송, 환불, 고객 서비스와 관련된 반복 불만 키워드",
          "가격, 품질, 사용 편의성과 연결된 긍정 키워드"
        ],
        approachLabel: "방법",
        approach: [
          "대규모 리뷰 텍스트를 위한 전처리 및 토크나이징 파이프라인을 구축했습니다.",
          "VADER sentiment scoring을 적용해 각 리뷰에 정규화된 감성 점수를 부여했습니다.",
          "긍정 및 부정 리뷰 언어를 비교해 운영 이슈와 제품 가치 요인을 분리했습니다."
        ],
        visual: {
          title: "감성 및 키워드 분석",
          src: "/images/projects/customer-review-analysis/word-analysis.webp",
          alt: "단어 분석과 감성 드라이버",
          caption:
            "운영 관련 불만과 제품 가치 신호를 구분하기 위해 사용한 키워드 및 감성 분석 결과입니다."
        },
        resultsLabel: "인사이트",
        results: [
          {
            label: "부정 리뷰",
            value: "배송 / 환불 / 서비스",
            note: "부정 리뷰는 배송 지연, 환불, 고객 서비스 문제와 지속적으로 연결되었습니다."
          },
          {
            label: "긍정 리뷰",
            value: "가격 / 품질 / 사용 편의성",
            note: "긍정 반응은 가격 경쟁력, 제품 품질, 사용 편의성을 중심으로 나타났습니다."
          },
          {
            label: "핵심 해석",
            value: "운영 경험의 격차",
            note: "제품 만족도와 배송·고객 서비스 중심의 운영 경험 사이에 뚜렷한 간극이 존재함을 확인했습니다."
          }
        ]
      },
      {
        title: "인사이트 2 / 고객 세분화",
        objectiveLabel: "분석 초점",
        objective:
          "행동과 만족도 기준으로 고객을 군집화해 리텐션과 성장에 중요한 세그먼트를 식별합니다.",
        constraintsLabel: "분석 대상",
        constraints: [
          "리뷰 활동의 최근성",
          "참여도 또는 리뷰 빈도",
          "감성과 평점에서 파생된 만족도 신호"
        ],
        approachLabel: "방법",
        approach: [
          "Recency, Frequency, Satisfaction 변수에 대해 K-means clustering을 수행했습니다.",
          "세그먼트별 행동 패턴을 리텐션 및 이탈 위험 관점에서 해석했습니다.",
          "군집 결과를 마케팅 및 CX 우선순위로 번역했습니다."
        ],
        visual: {
          title: "고객 세분화",
          src: "/images/projects/customer-review-analysis/customer-segmentation.avif",
          alt: "행동과 만족도 기반 고객 세분화",
          caption:
            "리텐션, 옹호, 이탈 방지 우선순위를 구분하기 위해 활용한 K-means 세그먼트 결과입니다."
        },
        resultsLabel: "인사이트",
        results: [
          {
            label: "최우선 세그먼트",
            value: "At-risk Frequent Buyers",
            note: "활동성은 높지만 만족도가 낮아 이탈 가능성이 큰 고가치 세그먼트로 나타났습니다."
          },
          {
            label: "리텐션 강점",
            value: "Loyal Advocates / New Happy Users",
            note: "높은 만족도와 참여도를 보여 리텐션 및 옹호 확장 가능성이 큰 세그먼트였습니다."
          },
          {
            label: "윈백 필요",
            value: "Inactive Detractors",
            note: "이탈했거나 불만족한 사용자군으로, 타겟형 윈백 전략이 필요한 그룹이었습니다."
          }
        ]
      },
      {
        title: "인사이트 3 / 고객 서비스 성과",
        objectiveLabel: "분석 초점",
        objective:
          "지역별 고객 서비스 품질 차이를 평가하고, 어떤 시장에서 운영 개선을 우선해야 하는지 식별합니다.",
        constraintsLabel: "분석 대상",
        constraints: [
          "지역별 감성 점수 분포",
          "서비스 경험과 연결된 평점 분포",
          "미국과 캐나다 같은 고볼륨 시장"
        ],
        approachLabel: "방법",
        approach: [
          "Tableau에서 서비스 관련 감성과 평점 패턴을 시각화했습니다.",
          "지역별 분포를 비교해 서비스 pain point가 집중된 시장을 식별했습니다.",
          "리뷰 볼륨과 부정 비중을 바탕으로 운영 우선순위를 정리했습니다."
        ],
        visual: {
          title: "고객 서비스 성과",
          src: "/images/projects/customer-review-analysis/customer-service-rating.avif",
          alt: "고객 서비스 성과 분석",
          caption:
            "감성과 평점 분포를 통해 반복적인 고객 서비스 pain point를 드러내는 성과 분석 시각화입니다."
        },
        resultsLabel: "인사이트",
        results: [
          {
            label: "부정 비중",
            value: "47.1%",
            note: "고객 서비스는 핵심 pain point로 나타났고, 전체 리뷰의 47.1%가 부정적으로 분류되었습니다."
          },
          {
            label: "지역 집중도",
            value: "미국 / 캐나다",
            note: "특히 미국과 캐나다 같은 고볼륨 시장에서 부정 서비스 시그널이 집중적으로 나타났습니다."
          },
          {
            label: "비즈니스 시사점",
            value: "운영 개선 우선순위",
            note: "확장보다 먼저 서비스 이슈가 큰 핵심 시장의 운영 품질을 개선해야 한다는 근거를 제공했습니다."
          }
        ]
      }
    ],
    results: [
      { value: "131K+", label: "분석한 리뷰 수" },
      { value: "181개국", label: "글로벌 리뷰 커버리지" },
      { value: "4개 세그먼트", label: "마케팅 추천" }
    ],
    learned:
      "이 프로젝트는 비정형 고객 피드백을 구조화된 CX 및 마케팅 인사이트로 바꾸는 역량을 더 강화해주었습니다. 감성, 행동, 지역 패턴을 분리해서 보는 것에 그치지 않고, 이를 비즈니스 우선순위로 번역할 때 데이터 분석의 가치가 훨씬 커진다는 점을 분명히 배웠습니다.",
    links: [{ label: "발표자료", href: "https://canva.link/079p19yw6do2jlm" }]
  },
  "alphatalk-investment-ai-agent": {
    title: "AlphaTalk 투자 AI 에이전트",
    shortTitle: "AlphaTalk",
    kicker: "AI 에이전트 / 데이터 엔지니어링",
    date: "2025",
    summary:
      "정량, 재무, 뉴스 시그널을 하나의 buy/sell 추천으로 통합해 KakaoTalk으로 전달하는 LLM 기반 투자 어시스턴트를 구축했습니다.",
    description:
      "이 프로젝트는 Mirae Asset Securities를 위한 투자 분석 서비스의 데이터 파이프라인과 orchestration layer에 초점을 맞췄으며, 구조화/비구조화 시장 데이터를 하나의 actionable output으로 정리하는 데 목적이 있었습니다.",
    problem:
      "개인 투자자는 가격 데이터, 공시, 시장 텍스트가 분절되어 있어 흩어진 정보를 하나의 decision-ready view로 바꾸기 어렵습니다. 핵심 과제는 이런 noisy input을 실제로 행동 가능한 간결한 추천으로 통합하는 서비스 구조를 만드는 것이었습니다.",
    ownership: [
      "시장 데이터, 공시, 텍스트 소스를 연결하는 end-to-end 데이터 파이프라인 설계",
      "ingestion, cleaning, tokenization, feature generation을 위한 데이터 엔지니어링",
      "전체 서비스 흐름과 recommendation logic에 대한 PM 총괄",
      "multi-agent signal을 사용자-facing decision output으로 통합"
    ],
    solution: [
      "yfinance의 OHLCV 데이터, DART OpenAPI의 공시 데이터, 뉴스/커뮤니티/Reddit의 비정형 텍스트를 수집하는 end-to-end 파이프라인을 구축했습니다.",
      "정형 시장 지표와 텍스트 시그널이 같은 분석 레이어로 들어갈 수 있도록 cleaning, tokenization, feature generation 워크플로우를 설계했습니다.",
      "시장 서사를 이해하기 위해 FinBERT와 HyperCLOVA X, KoBERT 같은 Korean LLM을 적용했습니다.",
      "정량, 재무, 뉴스 에이전트의 출력을 가중치 기반으로 통합해 최종 추천을 만들고, 그 결과를 KakaoTalk으로 전달했습니다."
    ],
    results: [
      { value: "End-to-end", label: "투자 데이터 파이프라인" },
      { value: "Weighted", label: "다중 시그널 의사결정 로직" },
      { value: "LLM", label: "텍스트 이해 레이어" }
    ],
    learned:
      "이 프로젝트는 최종 추천보다 먼저 신뢰할 수 있는 파이프라인을 만드는 일이 핵심이라는 점에서 데이터 엔지니어링에 대한 관심을 더 강화해주었습니다. 동시에 decision system 제품에서는 PM ownership과 backend data design이 함께 움직여야 한다는 점도 분명히 배웠습니다."
  },
  "automatic-portfolio-risk-management": {
    title: "자동 포트폴리오 리스크 관리 시스템",
    shortTitle: "포트폴리오 리스크 관리",
    kicker: "데이터 엔지니어링 / 파이낸스 자동화",
    date: "2025",
    summary:
      "매일 inverse-volatility 목표 비중을 계산하고, 매매 조정안을 생성하며, 모든 의사결정을 기록하는 timezone-aware 자동 암호화폐 리밸런싱 시스템을 구축했습니다.",
    description:
      "이 개인 프로젝트는 리스크 기반 포트폴리오 관리 워크플로우의 데이터 파이프라인과 자동화 레이어에 초점을 맞췄으며, 시장 데이터 수집, 변동성 모델링, 리밸런싱 로직, 배포 가능한 스케줄링까지 연결하는 구조를 설계했습니다.",
    problem:
      "암호화폐 포트폴리오는 포지션 크기, 리밸런싱 타이밍, 매매 조정이 수작업으로 이뤄질 경우 일관성 있게 관리하기 어렵습니다. 핵심 과제는 리스크 관리 규칙을 즉흥적인 판단이 아닌 반복 가능하고 감사 가능한 워크플로우로 바꾸는 것이었습니다.",
    ownership: [
      "OHLCV 수집부터 trade adjustment output까지 이어지는 end-to-end 리밸런싱 파이프라인 설계",
      "rolling volatility 계산, validation, logging을 위한 데이터 엔지니어링",
      "전체 시스템 흐름과 production-oriented automation 설계에 대한 PM 총괄",
      "재현 가능하고 auditable한 포트폴리오 관리를 위한 리스크 기반 allocation logic 설계"
    ],
    solution: [
      "20일 변동성이 낮을수록 더 높은 목표 비중을 부여하는 inverse-volatility weighting 로직과 Upbit API 기반 Python 리밸런싱 봇을 구축했습니다.",
      "OHLCV 데이터 수집, rolling volatility 계산, 목표 비중 생성, 매수/매도 조정안 계산까지 전체 워크플로우를 구현했습니다.",
      "포트폴리오 상태와 각 리밸런싱 의사결정을 timestamp와 함께 저장하는 auditable logging layer, validation, visualization을 추가했습니다.",
      "timezone-aware execution, AWS scheduling, environment variable 기반 secrets management를 포함해 production-friendly 자동화 구조로 설계했습니다."
    ],
    results: [
      { value: "자동화", label: "일간 리밸런싱 워크플로우" },
      { value: "감사 가능", label: "상태 및 로그 저장" },
      { value: "리스크 기반", label: "자산 배분 프레임워크" }
    ],
    learned:
      "이 프로젝트는 좋은 finance automation이 결국 신뢰할 수 있는 데이터 엔지니어링 위에서만 성립한다는 점을 다시 확인시켜 주었습니다. 유용한 포트폴리오 관리 시스템은 단순한 allocation formula를 넘어서, 재현 가능하고 관측 가능하며 장기적으로 안전하게 운영할 수 있는 워크플로우여야 한다는 점을 배웠습니다."
  },
  "optimal-order-placement": {
    title: "최적 주문 배치",
    shortTitle: "최적 주문 배치",
    kicker: "집행 모델링 / 시장 미시구조",
    date: "2025",
    summary:
      "과거 Level-1 limit order book 데이터를 바탕으로 분산 거래소 환경에서 parent order를 최적으로 분할 집행하는 Cont and Kukanov (2013) 정적 주문 배분 모델을 구현하고 확장했습니다.",
    description:
      "이 개인 프로젝트는 분산 거래소 환경의 execution modeling에 초점을 맞췄으며, market-microstructure logic, back-end 데이터 처리, finance 관점의 비용 최소화를 하나의 재현 가능한 backtest workflow로 연결했습니다.",
    problem:
      "분산된 거래소에서 큰 parent order를 집행하려면 execution certainty, queue position, fee, rebate, price improvement 사이의 복잡한 tradeoff를 다뤄야 합니다. 핵심 과제는 이런 시장 미시구조 문제를 단순 benchmark execution이 아닌 backtest 가능한 배분 프레임워크로 바꾸는 것이었습니다.",
    ownership: [
      "Level-1 전처리부터 venue snapshot 구성까지 이어지는 end-to-end backtest pipeline 설계",
      "market order, limit order, fee, rebate, queue uncertainty를 반영한 execution-cost model 구현",
      "overfill, underfill, queue-risk penalty 파라미터 튜닝",
      "Best Ask, TWAP, VWAP benchmark와의 비교 평가"
    ],
    solution: [
      "Cont and Kukanov (2013) 정적 주문 배분 모델을 구현해 여러 venue와 order type에 parent order를 배분하는 구조를 만들었습니다.",
      "lambda_over, lambda_under, theta_queue 파라미터를 사용해 overfill, underfill, queue-related uncertainty를 패널티로 반영하는 expected execution cost objective function을 구축했습니다.",
      "raw Level-1 preprocessing, venue snapshot construction, brute-force grid-search optimization, baseline evaluation까지 포함하는 end-to-end workflow를 구현했습니다.",
      "backtest를 실행하고 Best Ask, TWAP, VWAP 대비 total cost, average execution price, basis-point savings를 비교 리포팅했습니다."
    ],
    results: [
      { value: "정적 모델", label: "Cont and Kukanov 집행 프레임워크" },
      { value: "Grid search", label: "배분 최적화 워크플로우" },
      { value: "Backtested", label: "benchmark 비교 파이프라인" }
    ],
    learned:
      "이 프로젝트는 execution quality가 sound modeling뿐 아니라 disciplined back-end workflow에도 크게 의존한다는 점을 보여주며, finance-oriented data system에 대한 관심을 더 강화해주었습니다. 시장 미시구조 이론도 결국 튜닝, 스트레스 테스트, benchmark 비교가 가능한 파이프라인으로 번역될 때 더 큰 가치가 있다는 점을 배웠습니다."
  },
  "market-news-sentiment-sp500-direction": {
    title: "시장 뉴스 감성과 S&P 500 수익률 방향 분석",
    shortTitle: "시장 뉴스 감성 분석",
    kicker: "수업 프로젝트 / 데이터 사이언스 프로젝트",
    date: "2026년 봄학기",
    showDetailVisual: false,
    cardDetails: [
      { label: "과목", value: "Foundations of Data Science, Spring 2026" },
      { label: "기관", value: "NYU Tandon School of Engineering" },
      { label: "유형", value: "Course Project" },
      { label: "역할", value: "Individual / Course Project" }
    ],
    summary:
      "API 데이터 수집, 시계열 정렬, Bayesian logistic regression을 통해 거시경제 뉴스 감성이 다음 날 S&P 500 수익률 방향과 연관되는지 분석한 수업 프로젝트입니다.",
    description:
      "이 프로젝트는 NYU Tandon의 2026년 봄학기 Foundations of Data Science 수업 프로젝트로, 일별 거시경제 뉴스 감성이 다음 날 S&P 500 방향을 설명하는 데 도움이 되는지를 탐색했습니다. 실무 시스템처럼 과장하지 않고, API 기반 데이터 수집, 시계열 정렬, leakage-aware feature engineering, uncertainty-aware modeling 역량을 보여주는 방향으로 구성했습니다.",
    problem:
      "일별 거시경제 뉴스 감성이 S&P 500의 다음 날 방향을 설명하는 데 도움이 될 수 있을까?",
    problemHighlights: [
      "이 프로젝트는 daily macro news sentiment가 다음 날 S&P 500 방향과 연관되는지를 검증하는 데 초점을 맞췄으며, production trading signal을 주장하지 않았습니다.",
      "핵심 데이터 과제는 article-level API 출력과 시장 시계열 데이터를 하나의 clean analytical dataset으로 정리하는 것이었습니다.",
      "핵심 모델링 과제는 future information leakage 없이 관계를 해석하고, 불확실성을 과장 없이 전달하는 것이었습니다."
    ],
    ownership: [
      "외부 API에서 article-level macro news sentiment 데이터를 수집하고 S&P 500 수익률 데이터와 결합",
      "시계열 데이터셋을 정제, 정규화, 병합해 model-ready analytical table 생성",
      "future information leakage를 피하도록 next-day alignment 기반의 treatment, control, outcome 변수 설계",
      "Google Colab 기반 재현 가능한 Bayesian logistic regression workflow 구현"
    ],
    solution: [
      "article-level 뉴스 감성 데이터를 수집하고 이를 일별 macro sentiment score로 집계한 뒤 S&P 500 수익률 데이터와 병합했습니다.",
      "오늘의 감성이 내일의 시장 방향과 정렬되도록 return 변수를 shift해 future information leakage를 피했습니다.",
      "긍정적인 macro news sentiment가 다음 날 S&P 500 상승 확률을 높이는지 추정하기 위해 PyMC 기반 Bayesian logistic regression 모델을 구축했습니다.",
      "Google Colab 기반 재현 가능한 워크플로우에서 데이터 준비, 모델 적합, uncertainty-aware insight 전달까지 수행했습니다."
    ],
    detailVisual: {
      title: "프로젝트 제출본 미리보기",
      src: "/images/projects/Data%20Science/FDS_submission.pdf",
      alt: "Foundations of Data Science 프로젝트 제출 PDF 미리보기",
      caption:
        "프로젝트의 분석 프레이밍, 데이터 워크플로우, uncertainty-aware modeling 흐름을 요약한 A4 형식 제출본 미리보기입니다.",
      kind: "pdf"
    },
    caseStudyOverviewTitle: "수업 프로젝트 개요",
    caseStudyProblemTitle: "분석 질문과 데이터 프레이밍",
    caseStudies: [
      {
        title: "데이터 소스와 분석용 데이터셋",
        objectiveLabel: "개요",
        objective:
          "거시경제 뉴스 감성과 다음 날 S&P 500 방향을 연결하는 clean daily analytical dataset을 구축합니다.",
        constraintsLabel: "데이터 소스",
        constraints: [
          "Alpha Vantage News Sentiment API",
          "S&P 500 historical price data",
          "article-level sentiment score",
          "daily market return series"
        ],
        approachLabel: "워크플로우",
        approach: [
          "article-level 뉴스 감성 데이터를 수집하고, 분석 질문과 맞는 macroeconomic topic 중심으로 필터링했습니다.",
          "article-level sentiment를 daily macro sentiment score로 집계해 시장 데이터와 맞닿는 단위로 변환했습니다.",
          "날짜를 정규화한 뒤 sentiment table과 S&P 500 return series를 병합해 model-ready time-series dataset을 만들었습니다."
        ],
        resultsLabel: "DA/DE 시그널",
        results: [
          {
            label: "구축한 파이프라인",
            value: "API -> 분석용 데이터셋",
            note: "외부 API 원천 데이터에서 시작해 모델링 가능한 일별 analytical table까지 이어지는 워크플로우를 직접 구성했습니다."
          },
          {
            label: "핵심 관련성",
            value: "시계열 데이터 정렬",
            note: "이 프로젝트에서 가장 recruiter-friendly한 DA/DE 포인트는 모델보다 먼저 필요한 데이터 정렬과 정제 작업이었습니다."
          },
          {
            label: "비즈니스 맥락",
            value: "대체 금융 데이터",
            note: "뉴스 감성이라는 비가격 데이터를 금융 분석용 데이터셋으로 구조화하는 경험을 보여줍니다."
          }
        ]
      },
      {
        title: "피처 엔지니어링과 모델 설계",
        objectiveLabel: "분석 질문",
        objective:
          "긍정적인 macro news sentiment가 다음 날 S&P 500 상승 확률을 높이는지 평가합니다.",
        constraintsLabel: "피처 설계",
        constraints: [
          "Treatment: daily macro news sentiment",
          "Control: same-day S&P 500 return",
          "Outcome: next-day S&P 500 return direction",
          "시계열 설정에서 future information leakage 금지"
        ],
        approachLabel: "방법론",
        approach: [
          "오늘의 감성이 내일의 수익률 방향과 정렬되도록 return 변수를 shift했습니다.",
          "Pandas와 NumPy로 feature를 준비하고, PyMC 기반 Bayesian logistic regression을 적용했습니다.",
          "결과를 deterministic forecast처럼 해석하지 않고 posterior predictive checks와 probability-based interpretation으로 정리했습니다."
        ],
        resultsLabel: "모델링 포인트",
        results: [
          {
            label: "모델 선택",
            value: "Bayesian logistic regression",
            note: "이 모델은 단순 분류보다 uncertainty 하에서 확률을 추정하는 방식으로 질문을 다루는 데 적합했습니다."
          },
          {
            label: "핵심 통제",
            value: "Leakage-aware alignment",
            note: "return shift는 미래 정보를 실수로 사용하는 것을 막기 위한 핵심 데이터 설계였습니다."
          },
          {
            label: "재현성",
            value: "Notebook workflow",
            note: "Google Colab 기반으로 데이터 준비와 모델링 과정을 투명하게 재현할 수 있도록 구성했습니다."
          }
        ]
      },
      {
        title: "결과와 리크루터 관점의 요약",
        objectiveLabel: "해석",
        objective:
          "이 프로젝트를 production system이 아닌 course project로 정직하게 보여주면서도, recruiter가 볼 만한 데이터 역량을 분명히 드러냅니다.",
        constraintsLabel: "지키고자 한 기준",
        constraints: [
          "프로덕션 트레이딩 시스템처럼 포장하지 않음",
          "수업 프로젝트 결과를 과도한 predictive power로 해석하지 않음",
          "workflow quality, modeling discipline, interpretation을 중심으로 정리"
        ],
        approachLabel: "핵심 takeaway",
        approach: [
          "positive macro news sentiment가 다음 날 S&P 500 상승 확률과 연관되는지를 테스트했습니다.",
          "대체 금융 데이터를 수집, 변환, 정렬, 분석하는 end-to-end analytical workflow를 보여주는 데 초점을 맞췄습니다.",
          "완성된 alpha engine이 아니라, DA/DE relevance가 높은 course project case study로 결과를 정리했습니다."
        ],
        resultsLabel: "Recruiter 시그널",
        results: [
          {
            label: "검증한 질문",
            value: "거시 뉴스 감성 vs 다음 날 방향",
            note: "금융 관련 질문을 통계적으로 다룰 수 있는 구조화된 분석 워크플로우를 보여줍니다."
          },
          {
            label: "결과 해석 방식",
            value: "Posterior probability",
            note: "핵심은 강한 예측 주장보다 uncertainty-aware한 해석 방식에 있었습니다."
          },
          {
            label: "왜 중요한가",
            value: "Raw API -> model-ready dataset",
            note: "이 수업 프로젝트는 raw API 및 시장 데이터를 clean analytical dataset으로 정리한 뒤, uncertainty 하에서 금융 관련 질문을 통계 모델링으로 평가할 수 있는 역량을 보여줍니다."
          }
        ]
      }
    ],
    detailSections: [
      {
        title: "데이터 소스",
        bullets: [
          "Alpha Vantage News Sentiment API",
          "S&P 500 과거 가격 데이터",
          "article-level sentiment score",
          "일별 수익률 데이터"
        ]
      },
      {
        title: "데이터 워크플로우",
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
        title: "피처 엔지니어링",
        body:
          "이 프로젝트는 일별 macro news sentiment를 treatment 변수로, same-day S&P 500 return을 control로, next-day S&P 500 return direction을 outcome으로 정의했습니다. 또한 오늘의 뉴스 감성이 내일의 시장 방향과 정렬되도록 return 변수를 shift하여 future information leakage를 방지했습니다.",
        bullets: [
          "Treatment: daily macro news sentiment",
          "Control: same-day S&P 500 return",
          "Outcome: next-day S&P 500 return direction"
        ]
      },
      {
        title: "방법론",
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
        title: "DA/DE 관련성",
        bullets: [
          "API 기반 데이터 수집",
          "데이터 정제",
          "날짜 정규화",
          "시계열 조인",
          "분석용 데이터셋 생성",
          "feature engineering",
          "재현 가능한 노트북 워크플로우",
          "model-ready data preparation"
        ]
      }
    ],
    results: [
      {
        value: "질문 검증",
        label: "거시 뉴스 감성과 다음 날 S&P 500 방향의 관계 탐색"
      },
      {
        value: "불확실성 반영",
        label: "예측 과장 없이 posterior probability로 해석"
      },
      {
        value: "엔드투엔드 워크플로우",
        label: "API 수집부터 model-ready 시계열 데이터셋 구성까지"
      }
    ],
    learned:
      "이 수업 프로젝트는 raw API 및 시장 데이터를 clean analytical dataset으로 정리한 뒤, uncertainty 하에서 금융 관련 질문을 통계 모델링으로 평가할 수 있는 역량을 보여줍니다.",
    links: [{ label: "프로젝트 PDF", href: "/images/projects/Data%20Science/FDS_submission.pdf" }]
  },
  "linear-programming-optimization": {
    title: "S&OP 및 자원 배분을 위한 선형계획법",
    shortTitle: "선형계획법",
    kicker: "최적화 / 데이터 분석",
    date: "2025",
    summary:
      "Excel Solver와 Python PuLP를 사용해 다중 제약조건 하에서 생산 비용과 광고 배분을 최적화하는 선형계획 모델을 구축했습니다.",
    description:
      "이 학술 프로젝트는 비즈니스 규칙을 S&OP 스타일 planning, 원가 최소화, 마케팅 자원 배분을 위한 최적화 모델로 바꾸는 데 초점을 맞췄습니다.",
    problem:
      "실제 계획 수립에서는 비용이나 노출 효과를 최적화하면서도 운영상 제약조건을 지켜야 하는 경우가 많습니다. 핵심 과제는 이런 비즈니스 규칙을 모델로 번역해 최적의 실행 가능한 해를 추천하도록 만드는 것이었습니다.",
    problemHighlights: [
      "7개 구성 성분 제약 하에서 50파운드 아이스크림 배치의 원가를 최소화했습니다.",
      "예산, TV 집행, 도달 고객 수, 월별 가용 수량 제약 하에서 5개 미디어 채널의 광고 노출을 최대화했습니다."
    ],
    ownership: [
      "Excel Solver와 Python PuLP 기반 최적화 모델 설계",
      "비즈니스 요구사항을 제약조건으로 번역",
      "strict 모델과 flexible 모델 간 시나리오 비교",
      "최적화 결과를 의사결정 관점으로 해석"
    ],
    solution: [
      "fat, serum solids, sugar solids, egg solids, stabilizer, emulsifier, water 제약을 만족하면서 50파운드 아이스크림 배치 비용을 최소화하는 Excel Solver 모델을 구축했습니다.",
      "strict composition target과 flexible tolerance bound를 비교해 작은 제약 변화가 비용에 어떤 차이를 만드는지 분석했습니다.",
      "예산, TV 집행, customer reach, availability 제약 하에서 광고 노출을 최대화하는 Python PuLP 모델을 구축했습니다.",
      "solution quality와 feasible media mix, strict rule과 optimization outcome 사이의 tradeoff를 비즈니스 관점으로 정리했습니다."
    ],
    caseStudies: [
      {
        title: "문제 1 / 최소 비용",
        objective: "50파운드 아이스크림 배치의 총 재료비를 최소화합니다.",
        constraints: [
          "총 배치 무게 = 50파운드",
          "fat, serum solids, sugar solids, egg solids, stabilizer, emulsifier, water의 구성 비율 조건",
          "strict target과 flexible tolerance bound 두 조건 모두 비교"
        ],
        approach: [
          "재료별 투입량을 decision variable로 정의했습니다.",
          "batch cost를 최소화하는 Excel Solver 기반 선형계획 모델을 구축했습니다.",
          "기존 레시피와 strict 및 flexible mix 시나리오를 비교했습니다."
        ],
        results: [
          {
            label: "Strict 모델",
            value: "$25.35",
            note: "50파운드 배치 비용을 $25.35까지 낮췄습니다."
          },
          {
            label: "Flexible 모델",
            value: "$24.04",
            note: "비용이 $24.04까지 더 낮아졌고, 모든 옵션 중 최저였습니다."
          },
          {
            label: "인사이트",
            value: "$1.31",
            note: "허용 오차를 두자 strict 모델 대비 약 $1.31 추가 절감이 가능했습니다."
          }
        ]
      },
      {
        title: "문제 2 / 최대 노출",
        objective: "5개 미디어 채널에서 총 광고 노출 quality unit를 최대화합니다.",
        constraints: [
          "총 광고 예산 <= $30,000",
          "주간/야간 TV를 합쳐 최소 10개의 TV 광고 필요",
          "TV 광고 지출은 최소 $18,000",
          "총 잠재 고객 도달 수는 최소 50,000",
          "각 매체는 월별 최대 집행 수량 제약 존재"
        ],
        approach: [
          "5개 채널별 광고 집행 수량을 decision variable로 정의했습니다.",
          "총 exposure quality unit를 최대화하는 Python PuLP 모델을 구축했습니다.",
          "예산, TV mix, customer reach, availability 제약 하에서 모델을 해결했습니다."
        ],
        visual: {
          title: "문제 2 스냅샷",
          src: "/images/projects/linear-programming/pb2.avif",
          alt: "광고 매체 최적화 모델과 결과",
          caption:
            "문제 2의 광고 배분 최적화 모델을 보여주는 스냅샷으로, media alternative, PuLP 로직, 최종 max-exposure 결과를 함께 담고 있습니다."
        },
        results: [
          {
            label: "최적 매체 믹스",
            value: "TV 10 / Web 25 / Magazine 2 / Radio 30",
            note: "Daytime TV 10, Evening TV 0, Website ads 25, Sunday magazine 2, Radio 30의 조합이 도출되었습니다."
          },
          {
            label: "최대 노출",
            value: "2,370",
            note: "모델이 2,370 quality unit를 달성했습니다."
          },
          {
            label: "핵심 인사이트",
            value: "저비용 채널 우세",
            note: "TV 및 reach 조건을 만족하면서도 lower-cost, high-availability 채널 중심이 최적이라는 점을 확인했습니다."
          }
        ]
      }
    ],
    results: [
      { value: "$25.35", label: "strict 모델 배치 비용" },
      { value: "$24.04", label: "flexible 모델 배치 비용" },
      { value: "2,370", label: "최대 광고 노출 수치" }
    ],
    learned:
      "이 프로젝트는 좋은 데이터 업무가 단순히 과거를 설명하는 데 그치지 않고, 제약이 있는 의사결정 문제를 구조화해 최적의 실행안을 추천하는 데까지 이어져야 한다는 점을 강화해주었습니다.",
    detailVisual: {
      title: "모델 스냅샷",
      src: "/images/projects/linear-programming/cover.avif",
      alt: "선형계획 최적화 프로젝트 스크린샷",
      caption:
        "생산 비용 최소화와 광고 배분 최적화 모델을 함께 요약한 시각 자료입니다."
    },
    links: [
      {
        label: "프로젝트 페이지",
        href: "https://seanmin.framer.website/work-details/linear-programming"
      }
    ]
  },
  "myindigo-accessibility-ai-agent": {
    title: "myIndigo 실시간 접근성 AI 에이전트",
    shortTitle: "myIndigo 접근성 AI 에이전트",
    kicker: "AI / 접근성",
    date: "2026년 3월",
    summary:
      "실시간 마이크 입력을 비상 알림과 공공 안내 알림으로 변환하는 multi-agent audio pipeline을 구축했습니다.",
    description:
      "이 프로젝트는 접근성 사용 사례를 위한 backend orchestration, AI agent integration, low-latency design을 보여줍니다.",
    problem:
      "중요한 공공 안내 방송이나 긴급 소리는 이를 실시간으로 해석해야 하는 사용자에게 접근이 어렵거나 이해하기 힘든 경우가 많습니다.",
    ownership: [
      "백엔드 파이프라인 설계",
      "실시간 시스템 사고",
      "AI agent integration",
      "접근성 use-case framing"
    ],
    solution: [
      "Python, FastAPI, WebSocket 기반의 실시간 audio pipeline을 설계했습니다.",
      "Gemini Live와 Google ADK를 연동해 multi-agent audio interpretation 구조를 만들었습니다.",
      "실시간 마이크 입력을 phone 및 wearable surface용 alert output으로 변환했습니다.",
      "low-latency delivery와 실질적인 accessibility outcome에 초점을 맞췄습니다."
    ],
    results: [
      { value: "실시간", label: "알림 파이프라인" },
      { value: "Multi-agent", label: "오디오 워크플로우" },
      { value: "해커톤", label: "Google Build with AI NYC" }
    ],
    learned:
      "이 프로젝트는 시간 민감형 제품에서 backend system, AI agent, product usability가 어떻게 함께 작동해야 하는지에 대한 이해를 깊게 해주었습니다.",
    links: [{ label: "데모 영상", href: "https://www.youtube.com/watch?v=xyRc75k1rfg&t=6s" }]
  }
};

export const chromeCopy = {
  en: {
    contactMe: "Contact Me",
    portraitNote: "NYU Tandon\nData, Finance, and Product",
    viewingAsRecruiter: "Viewing as recruiter",
    filterHeading: "Choose the hiring lens",
    filterHelper: "View the portfolio through the role you are hiring for.",
    filterCurrent: "Current view",
    entryEyebrow: "Sean Min / Portfolio",
    entryHeading: "Which hiring lens are you looking for?",
    entrySubtitle:
      "Choose the position you are hiring for first, and I will lead with the most relevant work.",
    entryCta: "Open Portfolio",
    entryHint: "You can switch lenses again anytime inside the portfolio.",
    entrySelected: "Selected",
    education: "Education",
    certifications: "Certifications",
    skills: "Skills",
    backToProjects: "<- Back to projects",
    roleSignal: "Role Signal",
    timeline: "Timeline",
    stack: "Stack",
    problem: "Problem",
    whatIOwned: "What I Owned",
    solution: "Solution",
    result: "Result",
    whatILearned: "What I Learned",
    projectContext: "Project Context",
    keyContribution: "Key Contribution",
    whatIBuilt: "What I built",
    problems: "Problems",
    twoOptimizationProblems: "Two optimization problems",
    breakdown: "Breakdown",
    takeaway: "Takeaway",
    objective: "Objective",
    constraints: "Constraints",
    approach: "Approach",
    noProjects: "No projects are mapped to this role yet.",
    viewProject: "View Project",
    footer: "Copyright 2026 Sean Min",
    languageToggle: {
      en: "ENG",
      ko: "한국어"
    },
    roleLabels: {
      data: "Data Analyst (Engineer)",
      finance: "Financial Analyst (FP&A)",
      product: "Product & Strategy"
    } satisfies Record<RecruiterRole, string>
  },
  ko: {
    contactMe: "문의하기",
    portraitNote: "NYU Tandon\n데이터, 파이낸스, 프로덕트",
    viewingAsRecruiter: "리크루터 관점으로 보기",
    filterHeading: "채용 관점을 선택하세요",
    filterHelper: "채용하려는 포지션의 관점에서 이 포트폴리오를 보세요.",
    filterCurrent: "현재 보기",
    entryEyebrow: "Sean Min / Portfolio",
    entryHeading: "어떤 포지션 관점에서 보고 계신가요?",
    entrySubtitle:
      "채용하시는 포지션을 먼저 선택하시면, 가장 관련도 높은 프로젝트부터 보여드립니다.",
    entryCta: "포트폴리오 보기",
    entryHint: "포트폴리오 안에서도 언제든 관점을 다시 바꿀 수 있습니다.",
    entrySelected: "선택됨",
    education: "학력",
    certifications: "자격증",
    skills: "기술",
    backToProjects: "<- 프로젝트로 돌아가기",
    roleSignal: "포지션 시그널",
    timeline: "기간",
    stack: "스택",
    problem: "문제",
    whatIOwned: "담당한 일",
    solution: "해결 방식",
    result: "결과",
    whatILearned: "배운 점",
    projectContext: "프로젝트 맥락",
    keyContribution: "핵심 기여",
    whatIBuilt: "제가 만든 것",
    problems: "문제 정의",
    twoOptimizationProblems: "두 가지 최적화 문제",
    breakdown: "세부 분석",
    takeaway: "정리",
    objective: "목표",
    constraints: "제약조건",
    approach: "접근 방식",
    noProjects: "이 역할에 연결된 프로젝트가 아직 없습니다.",
    viewProject: "프로젝트 보기",
    footer: "Copyright 2026 Sean Min",
    languageToggle: {
      en: "ENG",
      ko: "한국어"
    },
    roleLabels: {
      data: "Data Analyst (Engineer)",
      finance: "Financial Analyst (FP&A)",
      product: "Product & Strategy"
    } satisfies Record<RecruiterRole, string>
  }
} satisfies Record<
  Locale,
  {
    contactMe: string;
    portraitNote: string;
    viewingAsRecruiter: string;
    filterHeading: string;
    filterHelper: string;
    filterCurrent: string;
    entryEyebrow: string;
    entryHeading: string;
    entrySubtitle: string;
    entryCta: string;
    entryHint: string;
    entrySelected: string;
    education: string;
    certifications: string;
    skills: string;
    backToProjects: string;
    roleSignal: string;
    timeline: string;
    stack: string;
    problem: string;
    whatIOwned: string;
    solution: string;
    result: string;
    whatILearned: string;
    projectContext: string;
    keyContribution: string;
    whatIBuilt: string;
    problems: string;
    twoOptimizationProblems: string;
    breakdown: string;
    takeaway: string;
    objective: string;
    constraints: string;
    approach: string;
    noProjects: string;
    viewProject: string;
    footer: string;
    languageToggle: {
      en: string;
      ko: string;
    };
    roleLabels: Record<RecruiterRole, string>;
  }
>;

export function getLocalizedPortfolio(locale: Locale): PortfolioData {
  if (locale === "en") {
    return portfolio;
  }

  return {
    ...portfolio,
    ...portfolioKo
  };
}

export function getLocalizedProjects(locale: Locale): Project[] {
  if (locale === "en") {
    return projects;
  }

  return projects.map((project) => ({
    ...project,
    ...(projectKo[project.slug] ?? {})
  }));
}

export function getLocalizedProject(project: Project, locale: Locale): Project {
  if (locale === "en") {
    return project;
  }

  return {
    ...project,
    ...(projectKo[project.slug] ?? {})
  };
}

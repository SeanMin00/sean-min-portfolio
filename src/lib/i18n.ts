import { portfolio, projects } from "@/data/portfolio";
import type { PortfolioData, Project, RecruiterRole } from "@/types/portfolio";
import type { Locale } from "@/components/language-provider";

type ProjectTranslation = Partial<Omit<Project, "slug">>;

const portfolioKo: Partial<PortfolioData> = {
  title: "데이터, 프로덕트, 파이낸스 포지션을 준비하는 신입 후보",
  subtitle:
    "저는 데이터 분석, 프로덕트 사고, 비즈니스 맥락을 연결해 복잡한 질문을 구조화된 의사결정으로 바꿉니다.",
  introLead:
    "제가 실제로 일하는 방식을 기준으로 리크루터가 빠르게 이해할 수 있는 케이스 스터디를 만듭니다. 문제를 정의하고, 데이터를 구조화하고, 의사결정을 명확히 한 뒤, 실행으로 연결합니다.",
  introCopy: [
    "저는 NYU Tandon에서 Business & Technology Management를 전공하고 있으며, Finance concentration과 Computer Science, Mathematics 부전공을 하고 있습니다. 제 경험은 분석, 프로덕트 전략, 운영 의사결정이 만나는 지점에 있습니다.",
    "현재 Data Analyst, Data Engineering, Financial Analyst / FP&A, 그리고 product-focused startup 포지션을 목표로 하고 있습니다. 이 포트폴리오는 리크루터가 채용 포지션에 맞는 프로젝트를 빠르게 필터링해 볼 수 있도록 의도적으로 구성했습니다.",
    "스타트업, 금융, 프로젝트 환경 전반에서 KPI 설계, SQL 및 Python 분석, forecasting, dashboarding, product scoping, content strategy, cross-functional execution을 경험했습니다."
  ],
  navigation: [
    { label: "소개", href: "/#about" },
    { label: "프로젝트", href: "/#projects" },
    { label: "기술", href: "/#skills" },
    { label: "연락", href: "/#contact" }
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
      date: "2026년 12월",
      title: "New York University, Tandon School of Engineering",
      subtitle:
        "B.S. in Business & Technology Management / Finance Concentration / Minors in Computer Science and Mathematics"
    }
  ],
  certifications: [
    {
      date: "유효",
      title: "Microsoft Power BI Data Analyst Associate (PL-300)",
      subtitle: "Microsoft",
      href: "https://learn.microsoft.com/en-us/users/GideokMin-2923/credentials/C706D1FCE04DF185?ref=https%3a%2f%2fwww.linkedin.com%2f"
    },
    {
      date: "유효",
      title: "AWS Certified Cloud Practitioner",
      subtitle: "Amazon Web Services",
      href: "https://www.credly.com/badges/fe4a2ceb-3737-4e12-88e4-c5717aab8a92"
    },
    {
      date: "유효",
      title: "Microsoft Office Specialist Expert",
      subtitle: "Excel and Word",
      href: "https://www.credly.com/badges/214ca656-b76e-4e58-823d-a3ddd8b94330"
    }
  ],
  roleOptions: [
    { key: "all", label: "전체" },
    { key: "data", label: "데이터 / 분석" },
    { key: "finance", label: "Finance / FP&A" },
    { key: "product", label: "프로덕트 / 스타트업" }
  ],
  skillGroups: [
    {
      title: "데이터 & 시스템",
      description: "SQL, PostgreSQL, Snowflake, MySQL, Python, Pandas, NumPy, PySpark, R"
    },
    {
      title: "BI & 리포팅",
      description:
        "Tableau, Power BI, SAP Analytics Cloud, Excel, Pivot Tables, Power Query, VLOOKUP"
    },
    {
      title: "전략 & 운영",
      description:
        "KPI definition, cohort and funnel analysis, forecasting, variance analysis, product scoping, content strategy"
    },
    {
      title: "플랫폼 & 툴",
      description: "AWS, GCP, GitHub, Excel, PowerPoint, Word, Notion, Framer"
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
      { value: "Narrative", label: "제품 포지셔닝 정렬" }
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
    results: [
      { value: "ROI", label: "사전 시뮬레이션" },
      { value: "BI + Matching", label: "workflow 중심 플랫폼" },
      { value: "Multi-agent", label: "모듈형 시스템 개념" }
    ],
    learned:
      "이 프로젝트는 강한 제품 전략이 복잡한 비즈니스 워크플로우를 decision-ready module로 구조화하는 데서 나온다는 점을 보여줬습니다. analytics logic, marketplace incentive, user need를 하나의 AI product concept로 연결하는 법을 배웠습니다."
  },
  "iam-financial-model-and-unit-economics": {
    title: "IAM 재무 모델 및 유닛 이코노믹스",
    shortTitle: "IAM 재무 모델",
    kicker: "Finance / FP&A / 유닛 이코노믹스",
    date: "2025",
    summary:
      "가격, 비용 구조, 사용 가정을 연결해 AI 인플루언서 마케팅 플랫폼의 확장 가능성을 검증하는 scenario-based unit economics model을 설계했습니다.",
    description:
      "이 케이스 스터디는 IAM이 단순한 제품 아이디어를 넘어 실제로 확장 가능한 비즈니스가 될 수 있는지 contribution margin, break-even timing, scenario-based profitability를 중심으로 검토한 프로젝트입니다.",
    problem:
      "좋은 제품 개념도 실행 가능한 비즈니스 모델이 필요합니다. IAM이 지속 가능한 economics를 가질 수 있는지 확인하기 위해 pricing, user behavior, variable cost, operating assumption을 하나의 structured financial model로 연결할 필요가 있었습니다.",
    ownership: [
      "transaction과 subscription revenue를 포함한 business model 설계",
      "성장과 수익성 검증을 위한 scenario-based financial framework 설계",
      "API usage와 operating expense를 포함한 cost-structure modeling",
      "product usage assumption을 finance-ready planning logic로 번역"
    ],
    solution: [
      "$24.9 per-transaction analytics tool과 $149.9/month subscription dashboard를 기반으로 dual-revenue model을 설계했습니다.",
      "API usage를 포함한 variable cost와 fixed infrastructure, operating cost를 분리해 cost structure를 정리했습니다.",
      "pricing, cost structure, usage assumption을 3-scenario financial model로 연결해 contribution margin과 break-even timing을 검토했습니다.",
      "feature assumption이 scalability와 profitability 논리로 이어지도록 IAM을 단순한 제품이 아니라 business case로 프레이밍했습니다."
    ],
    results: [
      { value: "3 scenarios", label: "수익성 프레임워크" },
      { value: "~$2", label: "사용자당 API 비용 가정" },
      { value: "Unit economics", label: "비즈니스 타당성 관점" }
    ],
    learned:
      "이 프로젝트는 product assumption과 financial logic를 연결하는 역량을 강화해줬습니다. pricing, usage behavior, cost structure가 함께 모델링되어야 제품이 실제 비즈니스로 확장 가능한지 평가할 수 있다는 점을 더 분명히 배웠습니다.",
    links: [
      {
        label: "재무 발표자료",
        href: "https://www.canva.com/design/DAG7QmWWv3w/dCeiI0SIkZtVQFkAOs7ikA/edit?ui=eyJEIjp7IlAiOnsiQiI6ZmFsc2V9fX0"
      }
    ]
  },
  "customer-review-analysis": {
    title: "고객 리뷰 분석",
    shortTitle: "고객 리뷰 분석",
    kicker: "고객 분석 / NLP",
    date: "2025년 10월 - 12월",
    summary:
      "Fashion Nova 고객 리뷰 13만 1천 건 이상을 분석하고, K-Means clustering과 sentiment analysis를 적용해 제품 및 고객 서비스 개선 인사이트를 도출했습니다.",
    description:
      "이 프로젝트는 단순한 시각화보다 data cleaning, segmentation logic, sentiment workflow, Tableau 기반 insight delivery에 초점을 맞췄습니다.",
    problem:
      "대규모 고객 리뷰 데이터는 정교한 정제, 세분화, 텍스트 분석 없이 곧바로 제품 또는 고객지원 우선순위로 연결되지 않습니다.",
    ownership: [
      "데이터 정제와 exploratory analysis",
      "고객 세분화 로직 설계",
      "sentiment analysis workflow 구축",
      "비기술 이해관계자 대상 Tableau 스토리텔링"
    ],
    solution: [
      "13만 1천 건 이상의 고객 리뷰 데이터를 정제하고 탐색 분석을 진행했습니다.",
      "행동 패턴과 리뷰 패턴을 기준으로 고객을 세분화하기 위해 K-Means clustering을 적용했습니다.",
      "반복적으로 등장하는 긍정/부정 제품 테마를 찾기 위해 NLP sentiment analysis를 사용했습니다.",
      "비기술 이해관계자도 이해할 수 있도록 practical recommendation 중심의 Tableau view를 제작했습니다."
    ],
    results: [
      { value: "131K+", label: "분석한 리뷰 수" },
      { value: "NLP", label: "텍스트 감성 분석 워크플로우" },
      { value: "Tableau", label: "인사이트 전달 레이어" }
    ],
    learned:
      "이 프로젝트는 raw text data, ML-style analysis, stakeholder-ready recommendation을 하나의 일관된 스토리로 연결하는 역량을 강화해주었습니다.",
    links: [{ label: "발표자료", href: "https://canva.link/079p19yw6do2jlm" }]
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
    portraitNote: "NYU Tandon / Data, Product, and Finance",
    viewingAsRecruiter: "Viewing as recruiter",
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
      data: "Data / Analytics",
      finance: "Finance / FP&A",
      product: "Product / Startup"
    } satisfies Record<RecruiterRole, string>
  },
  ko: {
    contactMe: "문의하기",
    portraitNote: "NYU Tandon / 데이터, 프로덕트, 파이낸스",
    viewingAsRecruiter: "리크루터 관점으로 보기",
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
      data: "데이터 / 분석",
      finance: "Finance / FP&A",
      product: "프로덕트 / 스타트업"
    } satisfies Record<RecruiterRole, string>
  }
} satisfies Record<
  Locale,
  {
    contactMe: string;
    portraitNote: string;
    viewingAsRecruiter: string;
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

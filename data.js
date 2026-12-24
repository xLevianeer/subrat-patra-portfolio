// Portfolio data for Subrat Patra (@Levianeer)

const PORTFOLIO_DATA = {
  profile: {
    name: "Subrat Patra",
    handle: "@Levianeer",
    email: "patrasubrat98@gmail.com",
    phone: "+91 8188818979",
    location: "Dantan, West Bengal, India",
    linkedin: "https://www.linkedin.com/in/subrat-patra-406646213",
    anilist: "https://anilist.co/user/Levianeer/",
    avatar: "https://s4.anilist.co/file/anilistcdn/user/avatar/large/b5323062-4olx1dhiQEgb.jpg",
    resume1p: "./resumes/Subrat_Patra_Resume_1_Page.pdf",
    resume2p: "./resumes/Subrat_Patra_Resume_2_Page.pdf",
    quote: "“Even if a problem shifts across timelines, disciplined data and grounded strategy lock in the winning worldline.”",
    stats: {
      totalAnime: 568,
      episodes: "12,563",
      daysWatched: 211.4,
      meanScore: 68.6,
      genres: [
        { name: "Action", count: 362, pct: 100, color: "#34d399" },
        { name: "Comedy", count: 300, pct: 83, color: "#3db4f2" },
        { name: "Adventure", count: 269, pct: 74, color: "#a78bfa" },
        { name: "Fantasy", count: 246, pct: 68, color: "#e85d75" }
      ],
      formats: [
        { label: "TV Series", pct: "52%" },
        { label: "Movies", pct: "28%" },
        { label: "Specials", pct: "8%" }
      ]
    }
  },

  projects: [
    {
      id: "dissertation",
      featured: true,
      category: "Dissertation & Research",
      arc: "ARC 01 · Strategic Research",
      date: "Term III · 2026–2027",
      title: "Optimizing EV Deployment in Flipkart's Last-Mile Delivery Network",
      shortDesc:
        "A zone-level feasibility and fleet-allocation framework (Dissertation-I) aligning Flipkart's EV100 2030 decarbonization pledge with India's uneven charging infrastructure across Tier-1, Tier-2, and Tier-3 hubs.",
      character: {
        name: "Lelouch Lamperouge",
        series: "Code Geass",
        role: "Strategic Allocation",
        img: "https://s4.anilist.co/file/anilistcdn/character/large/b417-gVLmIJu9phcK.png"
      },
      kpis: [
        { label: "EV Utilization", value: "46% → 62%" },
        { label: "Tier-2 Gain", value: "+24 pts" },
        { label: "PRISMA Corpus", value: "292 → 12" }
      ],
      tags: ["PRISMA 2020", "MCDA Scoring", "Supply Chain Analytics", "EVRP", "Sustainability"],
      modal: {
        subtitle: "Dissertation-I (BSP4504) · Sharda School of Business Studies · Guide: Dr. Pradipta Chandra",
        metrics: [
          { value: "46% → 62%", label: "Weighted EV Utilization (+16 pts)" },
          { value: "+24 pts", label: "Tier-2 Hub Lift (34% → 58%)" },
          { value: "+22 pts", label: "Tier-3 Hub Lift (9% → 31%)" },
          { value: "6% / <20%", label: "Turnitin Similarity / AI Flag" }
        ],
        problem:
          "Last-mile logistics drives over 50% of e-commerce shipping costs. While Flipkart committed to 100% EVs by 2030 under EV100, charging infrastructure exhibits a ~1:5 disparity (42 EVs/charger in Tier-1 vs. 200 EVs/charger in Tier-3). Calendar-driven rollouts risk stranded assets and missed delivery SLAs.",
        approach: [
          "Executed a PRISMA 2020 systematic literature review screening 292 records (219 unique → 70 full-text → 22 retained → 12 core studies across 2011–2025).",
          "Integrated EVRP Feasibility Theory with Socio-Technical Systems (STS) Theory across 4 independent variables: Route Distance & Density, Parcel Payload, Charging-Station Density, and Delivery-Partner Readiness.",
          "Constructed the Zone Feasibility Index (ZFI) multi-criteria model moderated by hard Delivery SLA constraints and evaluated it on a 10,000-vehicle hub archetype scenario."
        ],
        findings: [
          "Tier-1 Core (6.2 km, 18 kg, 42 EVs/charger) improves 78% → 85% (+7 pts), while the binding 2030 constraint sits in Tier-2 (34% → 58%) and Tier-3 (9% → 31%).",
          "Charging density exerts stronger adoption leverage than purchase subsidies, motivating captive micro-depot charging paired with NBFC courier leasing.",
          "Roadmap prepared for Dissertation-II using Google OR-Tools route simulation, GPS telemetry, and 300+ courier survey calibration."
        ],
        chartType: "ev-bars"
      }
    },
    {
      id: "sustainathon",
      featured: false,
      category: "Hackathon / IoT",
      arc: "ARC 02 · Hardware + IoT Pitch",
      date: "Sustain-a-thon 2.0 · 2026",
      title: "Rising Tides, Rising Crops — Smart Flood-Resilient Nursery Bed",
      shortDesc:
        "Team S074 ('404 : Crop Not Found') hackathon prototype & pitch strategy: 100% passive Archimedes-buoyancy floating nursery with solar-powered ultrasonic sonar and GSM SMS alerts built for deltaic smallholders.",
      character: {
        name: "Monkey D. Luffy",
        series: "One Piece",
        role: "Resilience on Rising Tides",
        img: "https://s4.anilist.co/file/anilistcdn/character/large/b40-MNypXsxSRb1R.png"
      },
      kpis: [
        { label: "Unit Cost", value: "₹1,700–₹2,500" },
        { label: "Uplift", value: "1,200 kg (1.5× SF)" },
        { label: "Payback", value: "1 Flood Season" }
      ],
      tags: ["IoT Architecture", "Arduino C++", "SIM800L GSM", "Three.js Twin", "Unit Economics", "UN SDGs"],
      modal: {
        subtitle: "Sustain-a-thon 2.0 · Team S074: 404 : Crop Not Found · Hardware + Software Prototype & Pitch Strategy",
        metrics: [
          { value: "₹1,700", label: "Upcycled Rural Variant (-66% vs ₹5k)" },
          { value: "1,200 L", label: "6×200L HDPE + XPS Displacement" },
          { value: "76 Hours", label: "Battery Autonomy (No Sun)" },
          { value: "10% → 100%", label: "Nursery Area Securing 1 Acre" }
        ],
        problem:
          "Flash floods in Indian river deltas (West Bengal, Assam, Bihar) submerge young 14–28 day rice nurseries; >3 days underwater wipes out 100% of seasonal transplant stock and ₹40,000–₹50,000 in farm capital.",
        approach: [
          "Applied the '10% Leverage Rule': instead of floating an entire 4,047 m² acre, float only the 400 m² nursery bed to protect 100% of transplantable seedlings.",
          "Engineered a 2m × 1m modular bamboo + recycled HDPE/XPS raft (790 kg saturated load × 1.5× SF = 1,200 kg uplift, GM = 0.35–0.38m anti-capsize stability, 2.0m vertical guide poles).",
          "Built a solar-powered ATmega328P telemetry stack (669-line Arduino C++ firmware, HC-SR04 sonar, 5-sample ring buffer, Δh/Δt velocity detection, 4-tier escalation SMS alerts via SIM800L with zero internet required).",
          "Packaged an interactive 5-tab browser digital twin (2D flood canvas simulator, Three.js 3D model, architecture flow, Arduino firmware viewer, and BOM/SDG calculator)."
        ],
        findings: [
          "66% CapEx reduction through local upcycling (discarded 200L drums + farm bamboo) delivers ROI in a single flood event.",
          "Clustered topology shares 1 solar IoT node per 10–20 modules, lowering per-m² electronics overhead below ₹100.",
          "Directly aligned with UN SDGs 2 (Zero Hunger), 9 (Innovation), 11 (Resilient Communities), and 13 (Climate Action)."
        ],
        chartType: "sustain-bom"
      }
    },
    {
      id: "sip",
      featured: false,
      category: "SIP & ML",
      arc: "ARC 03 · Machine Learning & BI",
      date: "Jun – Aug 2026 · EdiGlobe",
      title: "SIP: EdTech Analytics Framework & Predictive ML Projects",
      shortDesc:
        "Business Analytics internship at EdiGlobe spanning an 8-stage BI learner-funnel strategy plus two hands-on Python ML/EDA builds: Advertising Click Prediction (97% accuracy) and Employee Compensation Analytics.",
      character: {
        name: "Kurisu Makise",
        series: "Steins;Gate",
        role: "Lead Researcher",
        img: "https://s4.anilist.co/file/anilistcdn/character/large/b34470-Jw2LXZBL5R8i.png"
      },
      kpis: [
        { label: "Ad Click Acc.", value: "97%" },
        { label: "F1-Score", value: "0.9705" },
        { label: "Precision", value: "0.9801" }
      ],
      tags: ["Python", "Scikit-Learn", "Pandas", "NumPy", "Logistic Regression", "KPI Governance"],
      modal: {
        subtitle: "Summer Internship Project (Certs: EGICZ1529, EGCC2343, EGPC2166) · Major & Mini Project Deliverables",
        metrics: [
          { value: "97.0%", label: "Major Project Accuracy (n=1,000)" },
          { value: "0.9801", label: "Precision (148 TP / 3 FP)" },
          { value: "0.9610", label: "Recall (148 TP / 6 FN)" },
          { value: "8 Stages", label: "EdTech BI Lifecycle Designed" }
        ],
        problem:
          "EdTech organizations suffer from disconnected lead funnels, opaque learner drop-off, and low-efficiency ad spend, while HR leaders need reproducible compensation benchmarking across departments.",
        approach: [
          "Major Project (Ad Click Prediction): Built an end-to-end Scikit-Learn Logistic Regression pipeline on advertising.csv (n=1,000) with EDA, StandardScaler normalization, 70/30 train-test split (random_state=42), and confusion matrix diagnostics.",
          "Mini Project (Employee Data Analysis): Conducted Pandas & NumPy profiling, missing-value audits, Annual_Salary feature engineering, sorting, department-level groupby aggregations, and np.std experience dispersion analysis.",
          "SIP Strategy Report: Designed a 6-stage learner funnel, KPI dictionary (Lead-to-Qualified %, CAC, ROAS, Completion Rate), composite Engagement Index, SWOT & 5-Whys RCA, and privacy-by-design governance."
        ],
        findings: [
          "Ad Click model achieved 143 TN, 3 FP, 6 FN, 148 TP — cutting wasted impressions with 98.01% positive predictive value.",
          "Executive roadmap translates raw LMS/CRM events into a 5-phase analytics maturity rollout for leadership."
        ],
        chartType: "confusion"
      }
    },
    {
      id: "sql-retail",
      featured: false,
      category: "SQL & Data Eng",
      arc: "ARC 04 · Relational Analytics",
      date: "Term III · MySQL 8.0",
      title: "Omnichannel Retail Sales & Decision Support Analytics (SQL)",
      shortDesc:
        "Normalized 6-table MySQL 8.0 retail warehouse and 14-query analytical portfolio turning raw store, SKU, inventory, and transaction data into executive margin, stockout, and dead-stock interventions.",
      character: {
        name: "Kaguya Shinomiya",
        series: "Kaguya-sama: Love is War",
        role: "Precision & Strategy",
        img: "https://s4.anilist.co/file/anilistcdn/character/large/b120649-NPaWaIpWy60E.png"
      },
      kpis: [
        { label: "Top Margin", value: "57.14%" },
        { label: "Dead Stock", value: "$3,025" },
        { label: "SQL Queries", value: "14 / 7 Cats" }
      ],
      tags: ["MySQL 8.0", "CTEs", "Window Functions", "3NF Schema", "Data Quality", "Executive BI"],
      modal: {
        subtitle: "BSP4513 SQL & Database Management · Project.sql + Analytics Portfolio.sql + Decision Report",
        metrics: [
          { value: "6 Tables", label: "3NF Normalized Schema (50 rows/ea)" },
          { value: "57.14%", label: "DLF Mall Gross Margin Leader" },
          { value: "$3,025", label: "Dead Stock Identified (West)" },
          { value: "$465+", label: "Immediate Stockout Risk Flagged" }
        ],
        problem:
          "Manual retail tracking causes duplicate customers, silent stockouts, trapped dead inventory, and delayed store-level margin reporting across regional hubs.",
        approach: [
          "Architected 6 interconnected InnoDB tables (Customers, Stores, Products, Employees, Inventory, Transactions) enforcing PK, FK, UNIQUE SKU, NOT NULL, and CHECK rules.",
          "Authored 14 analytical SQL queries spanning CASE logic, GROUP BY/HAVING, multi-table JOINs, subqueries, CTEs, running totals, and window functions (ROW_NUMBER, DENSE_RANK, NTILE(10)).",
          "Packaged formal Data Quality Note, Business Questions & KPI matrix, and boardroom Managerial Decision Report."
        ],
        findings: [
          "DLF Mall of India led gross margin at 57.14% vs. Sharda Campus Hub at 46.67%.",
          "Groceries drove peak unit velocity (20 units) while Electronics commanded the highest average price ($83.50).",
          "Flagged $3,025 in dead inventory at Phoenix Palladium plus acute stockouts (Power Bank $245 risk at DLF Mall; Keyboard $220 risk at Vasant Kunj) — recommending liquidation to fund expedited freight and shifting 15–20% ad spend toward referrals."
        ],
        chartType: "sql-margin"
      }
    },
    {
      id: "sql-acid",
      featured: false,
      category: "SQL & Data Eng",
      arc: "ARC 05 · Fault-Tolerant Integrity",
      date: "Oct 2026 · Group 6",
      title: "Core Banking ACID Transaction Resiliency Lab",
      shortDesc:
        "Production-style MySQL InnoDB simulation proving zero-loss atomic fund transfers under mid-execution crashes using stored procedures, row-level locking, write-ahead logs, and Saga comparisons.",
      character: {
        name: "Erza Scarlet",
        series: "Fairy Tail",
        role: "Unbreakable Integrity",
        img: "https://s4.anilist.co/file/anilistcdn/character/large/b5189-GR1xdok9SFsN.jpg"
      },
      kpis: [
        { label: "Vault Invariant", value: "₹1,20,000" },
        { label: "Crash Rollback", value: "₹50,000 Safe" },
        { label: "Isolation", value: "FOR UPDATE" }
      ],
      tags: ["MySQL InnoDB", "Stored Procedures", "ACID", "Undo/Redo WAL", "CAP Theorem", "Saga Pattern"],
      modal: {
        subtitle: "SQL Database Architecture Case Study · bank_transfer_acid_simulation.sql & Technical Report",
        metrics: [
          { value: "₹1,20,000", label: "Preserved Total Vault Balance" },
          { value: "₹50,000", label: "Simulated Mid-Flight Transfer" },
          { value: "0 Loss", label: "Money Lost Under Failure Injection" },
          { value: "4 Levels", label: "SQL Isolation Levels Benchmarked" }
        ],
        problem:
          "Partial writes during network drops or server crashes corrupt financial ledgers unless strict transactional boundaries govern debits and credits.",
        approach: [
          "Implemented sp_transfer_funds inside MySQL InnoDB using START TRANSACTION, conditional validation, SELECT ... FOR UPDATE row locking, ROLLBACK on fault injection, and COMMIT on invariant pass.",
          "Documented Undo/Redo Write-Ahead Logging (WAL) mechanics and compared ACID vs. BASE vs. distributed Saga orchestration under CAP theorem trade-offs."
        ],
        findings: [
          "Demonstrated identical ₹1,20,000 aggregate ledger invariant before, during injected crash, and after recovery.",
          "Produced dual-architecture decision matrix mapping banking, e-commerce, and telemetry workloads to optimal consistency guarantees."
        ],
        chartType: null
      }
    }
  ],

  additionalBuilds: [
    {
      title: "Finsight",
      tags: "Snowflake · Matillion · AWS · Tableau · Python",
      desc: "Financial literacy & personality-matched investment analytics platform translating personal traits and market metrics into actionable investment guidance."
    },
    {
      title: "Data Professional Survey Dashboard",
      tags: "Power BI · Power Query · Excel",
      desc: "Cleaned and visualized 1,000+ global data professional survey responses to highlight salary benchmarks, programming preferences, and career satisfaction."
    },
    {
      title: "Movie Rental Time-Series Forecasting",
      tags: "Time Series · Forecasting · Statistics · MBA Term III",
      desc: "Comparative demand forecasting report analyzing trend, autocorrelation, and moving-average error metrics for operational inventory planning."
    },
    {
      title: "Impact of Digital Payments (UPI)",
      tags: "Field Survey · Google Forms · Business Research",
      desc: "Primary ground-level survey evaluating UPI adoption, friction points, and revenue visibility among local vendors."
    },
    {
      title: "Flexifit",
      tags: "Strategy · Product Pitch · Canva · AI Tools",
      desc: "Affordable on-demand at-home fitness service concept and business strategy tailored for busy working professionals."
    },
    {
      title: "Aureole & Radikl",
      tags: "Unity · Blender · Python · Tkinter",
      desc: "Aureole: 3D tactical shooter with custom Blender models & round-buy abilities. Radikl: Desktop GUI file explorer built in Python/Tkinter."
    }
  ],

  experience: [
    {
      role: "Business Analyst Intern (SIP)",
      company: "EdiGlobe",
      period: "Jun 2026 – Aug 2026",
      secondary: false,
      bullets: [
        "Built an end-to-end <strong>Advertising Click Prediction</strong> model in Python (Scikit-Learn, StandardScaler, Logistic Regression) achieving <strong>97% accuracy, 0.9801 precision, 0.9610 recall, and 0.9705 F1-score</strong>.",
        "Analyzed employee datasets with Pandas & NumPy (descriptive stats, feature engineering, department groupby aggregations, and dispersion analysis) to surface salary and performance drivers.",
        "Designed an <strong>8-stage EdTech BI lifecycle</strong>, 6-stage learner acquisition funnel, KPI dictionary (CAC, ROAS, Completion Rate), and composite Engagement Index."
      ]
    },
    {
      role: "Software Engineer",
      company: "Kipi.bi",
      period: "Oct 2021 – Nov 2022",
      secondary: true,
      bullets: [
        "Developed and optimized <strong>Snowflake</strong> data warehouse solutions managing <strong>5TB+ enterprise data</strong>, reducing overall processing time by <strong>30%</strong>.",
        "Designed and maintained scalable ETL pipelines using <strong>AWS S3, AWS Lambda, DBT, and Matillion</strong>, saving <strong>15+ hours/week</strong> of manual processing.",
        "Created interactive <strong>Tableau</strong> KPI dashboards used by <strong>20+ cross-functional stakeholders</strong> for real-time operational visibility.",
        "Implemented SQL transformations, stored procedures, and dimensional models improving complex query execution speed by up to <strong>40%</strong>.",
        "Applied version control, <strong>Jira, and CI/CD</strong> practices to sustain a <strong>95% on-time project delivery rate</strong>."
      ]
    }
  ],

  skills: [
    {
      title: "Analytics & BI",
      tag: "Core",
      items: ["Tableau", "Power BI", "Power Query", "Microsoft Excel", "Dashboard Design", "KPI Governance", "RStudio", "Data Storytelling"]
    },
    {
      title: "Data Platforms & ETL",
      tag: "Cloud",
      items: ["Snowflake", "AWS S3", "AWS Lambda", "DBT", "Matillion", "ETL Pipelines", "Data Modeling", "Data Warehousing", "3NF Schema"]
    },
    {
      title: "Programming & ML",
      tag: "Tech",
      items: ["Python", "SQL (MySQL 8.0)", "R", "Pandas", "NumPy", "Scikit-Learn", "Logistic Regression", "HTML/CSS/JS", "React", "Java", "C", "Arduino C++"]
    },
    {
      title: "Research & Strategy",
      tag: "MBA",
      items: ["PRISMA 2020 SLR", "MCDA Scoring", "Time-Series Forecasting", "Statistical Analysis", "Hypothesis Testing", "SWOT / 5-Whys RCA", "Unit Economics"]
    },
    {
      title: "Tools & Collaboration",
      tag: "Workflow",
      items: ["Jira", "CI/CD", "QA & Testing", "Documentation", "Canva", "PowerPoint", "Claude / Gemini", "Unity", "Blender"]
    },
    {
      title: "Leadership & Soft Skills",
      tag: "Edge",
      items: ["Executive Presenting", "Problem Solving", "Analytical Thinking", "Team Leadership", "Coordination", "Critical Thinking", "Attention to Detail"]
    }
  ],

  eyCerts: [
    "Advance Analytics Using R",
    "AI & Machine Learning in Python",
    "Business Intelligence using Power BI",
    "Data Visualization Using Tableau",
    "Exploratory Analytics in Python",
    "Financial Analytics Using Power BI",
    "HR Analytics",
    "Marketing Analytics",
    "Predictive Analytics in Python",
    "Supply Chain Analytics"
  ],

  otherCerts: [
    { name: "NPTEL Public Speaking (IIT Roorkee)", meta: "Elite Silver · 25/25 Assignments · 4 Credits", score: "76%" },
    { name: "EdiGlobe Business Analytics Internship", meta: "Unique ID: EGICZ1529 · Jun–Aug 2026", score: "Verified" },
    { name: "EdiGlobe Major & Minor Project Completion", meta: "Unique ID: EGPC2166 · Sep 2026", score: "Verified" },
    { name: "EdiGlobe Course Completion", meta: "Unique ID: EGCC2343 · Aug 2026", score: "Verified" },
    { name: "DBT Fundamentals", meta: "dbt Labs · Analytics Engineering", score: "Certified" },
    { name: "Matillion Academy", meta: "Data Warehouse, Shared Jobs, ETL Variables", score: "Certified" },
    { name: "Snowflake Hands-On Essentials", meta: "Data Warehouse Workshop", score: "Certified" }
  ],

  education: [
    { title: "MBA — Business Analytics", meta: "2025 – 2027", detail: "Sharda University, Greater Noida · CGPA: 9.225 / 10" },
    { title: "B.Tech — Computer Science & Engineering", meta: "2018 – 2022", detail: "Pranveer Singh Institute of Technology · CGPA: 8.09 / 10" },
    { title: "Higher Secondary (ISC)", meta: "2016 – 2017", detail: "Mercy Memorial School, Kanpur · 74%" },
    { title: "High School (ICSE)", meta: "2014 – 2015", detail: "Mercy Memorial School, Kanpur · 94.83%" }
  ],

  leadership: [
    { title: "President — Insights (Business Analytics Club)", meta: "Sharda University", detail: "Leading analytics arenas, quiz nights, peer workshops, and campus data-literacy initiatives." },
    { title: "Vice President — Sports Club", meta: "Sharda University", detail: "Organizing inter-department tournaments and athletic community programming; plays Cricket & Squash." },
    { title: "Event Coordinator", meta: "Campus", detail: "Coordinated the Convocation & Degree Distribution Ceremony and Department Farewell Event." },
    { title: "Competitive Gaming & Upskilling", meta: "Community", detail: "Club leader of a top-India Brawl Stars club (also Valorant, Pokémon Champions); attended AWS Student Community Day & Snowflake Discover." }
  ],

  favoriteAnime: [
    { title: "Steins;Gate", score: "10", img: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx9253-tIUXF2gfU8Sg.jpg", url: "https://anilist.co/anime/9253/SteinsGate/" },
    { title: "Fullmetal Alchemist: Brotherhood", score: "9.5", img: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx5114-nSWCgQlmOMtj.jpg", url: "https://anilist.co/anime/5114/Hagane-no-Renkinjutsushi-FULLMETAL-ALCHEMIST/" },
    { title: "ONE PIECE", score: "8.5+", img: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx21-ELSYx3yMPcKM.jpg", url: "https://anilist.co/anime/21/ONE-PIECE/" },
    { title: "HUNTER×HUNTER (2011)", score: "9", img: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx11061-y5gsT1hoHuHw.png", url: "https://anilist.co/anime/11061/HUNTERHUNTER-2011/" },
    { title: "MONSTER", score: "8.5", img: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx19-gtMC64182sm4.jpg", url: "https://anilist.co/anime/19/MONSTER/" },
    { title: "Death Parade", score: "9", img: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/nx20931-bktYqOcxPERi.jpg", url: "https://anilist.co/anime/20931/Death-Parade/" },
    { title: "Kaguya-sama: Love is War", score: "8.5", img: "https://s4.anilist.co/file/anilistcdn/media/anime/cover/medium/bx101921-ufrjLzhSz7L1.jpg", url: "https://anilist.co/anime/101921/Kaguya-sama-wa-Kokurasetai-Tensaitachi-no-Renai-Zunousen/" }
  ],

  favoriteCharacters: [
    { name: "Erza Scarlet", series: "Fairy Tail", group: "Classics & Action", img: "https://s4.anilist.co/file/anilistcdn/character/large/b5189-GR1xdok9SFsN.jpg" },
    { name: "Kurisu Makise", series: "Steins;Gate", group: "Steins;Gate", img: "https://s4.anilist.co/file/anilistcdn/character/large/b34470-Jw2LXZBL5R8i.png" },
    { name: "Faye Valentine", series: "Cowboy Bebop", group: "Classics & Action", img: "https://s4.anilist.co/file/anilistcdn/character/large/b2-0Iszg6Izgt4p.png" },
    { name: "Revy", series: "Black Lagoon", group: "Classics & Action", img: "https://s4.anilist.co/file/anilistcdn/character/large/b458-tlKqPcuR287U.png" },
    { name: "Esdeath", series: "Akame ga Kill!", group: "Classics & Action", img: "https://s4.anilist.co/file/anilistcdn/character/large/b65239-2S3t2vSyUew9.png" },
    { name: "Nami", series: "One Piece", group: "One Piece", img: "https://s4.anilist.co/file/anilistcdn/character/large/b723-vp5hPptgnNEC.png" },
    { name: "Nico Robin", series: "One Piece", group: "One Piece", img: "https://s4.anilist.co/file/anilistcdn/character/large/b61-ywXUyyocEEqt.png" },
    { name: "Boa Hancock", series: "One Piece", group: "One Piece", img: "https://s4.anilist.co/file/anilistcdn/character/large/b16342-kVOF6V5Q94go.png" },
    { name: "Jewelry Bonney", series: "One Piece", group: "One Piece", img: "https://s4.anilist.co/file/anilistcdn/character/large/b20295-LqpG4Y3HkKxu.png" },
    { name: "Kaguya Shinomiya", series: "Kaguya-sama", group: "Kaguya-sama", img: "https://s4.anilist.co/file/anilistcdn/character/large/b120649-NPaWaIpWy60E.png" },
    { name: "Chika Fujiwara", series: "Kaguya-sama", group: "Kaguya-sama", img: "https://s4.anilist.co/file/anilistcdn/character/large/b121103-UGLxT8utLPnq.png" },
    { name: "Ai Hayasaka", series: "Kaguya-sama", group: "Kaguya-sama", img: "https://s4.anilist.co/file/anilistcdn/character/large/b121104-7TYRl3EEsDYU.png" },
    { name: "Yui Yuigahama", series: "Oregairu", group: "Oregairu", img: "https://s4.anilist.co/file/anilistcdn/character/large/b67069-6B3xnHfJUO0F.png" },
    { name: "Yukino Yukinoshita", series: "Oregairu", group: "Oregairu", img: "https://s4.anilist.co/file/anilistcdn/character/large/b67067-gqhgjlni0Bcf.png" },
    { name: "Shizuka Hiratsuka", series: "Oregairu", group: "Oregairu", img: "https://s4.anilist.co/file/anilistcdn/character/large/b67077-NaBvItxCYPon.png" },
    { name: "Hachiman Hikigaya", series: "Oregairu", group: "Oregairu", img: "https://s4.anilist.co/file/anilistcdn/character/large/b67065-Dhec6tE2yWA9.png" },
    { name: "Rintarou Okabe", series: "Steins;Gate", group: "Steins;Gate", img: "https://s4.anilist.co/file/anilistcdn/character/large/b35252-DY9TW6pusqeh.png" },
    { name: "Yuu Ishigami", series: "Kaguya-sama", group: "Kaguya-sama", img: "https://s4.anilist.co/file/anilistcdn/character/large/b121102-tiQFxnSEIAwm.png" },
    { name: "Roronoa Zoro", series: "One Piece", group: "One Piece", img: "https://s4.anilist.co/file/anilistcdn/character/large/b62-S7oAeA9WInjV.png" },
    { name: "Sanji", series: "One Piece", group: "One Piece", img: "https://s4.anilist.co/file/anilistcdn/character/large/b305-6lisPmHtCnLT.png" },
    { name: "Monkey D. Luffy", series: "One Piece", group: "One Piece", img: "https://s4.anilist.co/file/anilistcdn/character/large/b40-MNypXsxSRb1R.png" },
    { name: "Eikichi Onizuka", series: "GTO", group: "Classics & Action", img: "https://s4.anilist.co/file/anilistcdn/character/large/b434-Q0K9e4HukawA.png" },
    { name: "Wolfgang Grimmer", series: "MONSTER", group: "Mind Games", img: "https://s4.anilist.co/file/anilistcdn/character/large/b3096-qCXXA8G0J8rk.png" },
    { name: "Nicholas D. Wolfwood", series: "Trigun", group: "Classics & Action", img: "https://s4.anilist.co/file/anilistcdn/character/large/b722-Ernx5wHAXugB.jpg" },
    { name: "Vash the Stampede", series: "Trigun", group: "Classics & Action", img: "https://s4.anilist.co/file/anilistcdn/character/large/b162-kfdfqsX7Xjf0.png" },
    { name: "Miku Nakano", series: "Quintuplets", group: "Mind Games", img: "https://s4.anilist.co/file/anilistcdn/character/large/b126373-CWeyXb822uDN.png" },
    { name: "Roy Mustang", series: "FMAB", group: "Classics & Action", img: "https://s4.anilist.co/file/anilistcdn/character/large/b68-moBLY2WO2am3.png" },
    { name: "Yor Forger", series: "SPY×FAMILY", group: "SPY×FAMILY", img: "https://s4.anilist.co/file/anilistcdn/character/large/b138102-ZOAu9jI2d5ke.png" },
    { name: "Lucy Heartfilia", series: "Fairy Tail", group: "Classics & Action", img: "https://s4.anilist.co/file/anilistcdn/character/large/b5186-izgXf2S86K9u.png" },
    { name: "Lelouch Lamperouge", series: "Code Geass", group: "Mind Games", img: "https://s4.anilist.co/file/anilistcdn/character/large/b417-gVLmIJu9phcK.png" },
    { name: "C.C.", series: "Code Geass", group: "Mind Games", img: "https://s4.anilist.co/file/anilistcdn/character/large/b1111-UhmlFtRFrnWa.png" },
    { name: "Anya Forger", series: "SPY×FAMILY", group: "SPY×FAMILY", img: "https://s4.anilist.co/file/anilistcdn/character/large/b138100-4Li0tWRCa5bQ.png" },
    { name: "Bartholomew Kuma", series: "One Piece", group: "One Piece", img: "https://s4.anilist.co/file/anilistcdn/character/large/b7453-c3MArieFBs9w.png" },
    { name: "Jinbe", series: "One Piece", group: "One Piece", img: "https://s4.anilist.co/file/anilistcdn/character/large/b18938-yZANEfjsVhW4.png" },
    { name: "Spike Spiegel", series: "Cowboy Bebop", group: "Classics & Action", img: "https://s4.anilist.co/file/anilistcdn/character/large/b1-ChxaldmieFlQ.png" },
    { name: "Arataka Reigen", series: "Mob Psycho 100", group: "Mind Games", img: "https://s4.anilist.co/file/anilistcdn/character/large/b89334-OPj1hCzvrt7X.png" },
    { name: "Shigeo Kageyama", series: "Mob Psycho 100", group: "Mind Games", img: "https://s4.anilist.co/file/anilistcdn/character/large/b89616-dXmdOc7L6SDi.png" },
    { name: "Ranpo Edogawa", series: "Bungo Stray Dogs", group: "Mind Games", img: "https://s4.anilist.co/file/anilistcdn/character/large/b89201-K0X5HNq88Oub.png" },
    { name: "Guts", series: "Berserk", group: "Classics & Action", img: "https://s4.anilist.co/file/anilistcdn/character/large/b422-XTaiTuvRohsV.png" },
    { name: "Koro-sensei", series: "Assassination Classroom", group: "Mind Games", img: "https://s4.anilist.co/file/anilistcdn/character/large/b65643-jimrOw0RGtoB.png" },
    { name: "Momonga (Ainz)", series: "Overlord", group: "Mind Games", img: "https://s4.anilist.co/file/anilistcdn/character/large/b89103-ZsnA0r77GHsR.png" },
    { name: "Hisoka Morow", series: "Hunter × Hunter", group: "Mind Games", img: "https://s4.anilist.co/file/anilistcdn/character/large/b31-FZckOuu7L1un.png" },
    { name: "Chrollo Lucilfer", series: "Hunter × Hunter", group: "Mind Games", img: "https://s4.anilist.co/file/anilistcdn/character/large/b58-USOmsz3nursi.jpg" },
    { name: "Miyuki Shirogane", series: "Kaguya-sama", group: "Kaguya-sama", img: "https://s4.anilist.co/file/anilistcdn/character/large/b121101-Q8HzKP15At2d.png" },
    { name: "Loid Forger", series: "SPY×FAMILY", group: "SPY×FAMILY", img: "https://s4.anilist.co/file/anilistcdn/character/large/b138101-7NCB0Md8zA6G.png" },
    { name: "Yusei Fudou", series: "Yu-Gi-Oh! 5D's", group: "Classics & Action", img: "https://s4.anilist.co/file/anilistcdn/character/large/b9700-5cbgNJYOtiOc.jpg" }
  ]
};

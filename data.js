window.PORTFOLIO_DATA = {
  profile: {
    name: "Rahul Kr Prusty",
    initials: "RP",
    photoUrl: "",
    photoAlt: "Portrait of Rahul Kr Prusty",

    typingRoles: [
      "AI & ML Engineer",
      "Data Analyst",
      "Predictive Systems Builder",
      "BI & Dashboard Developer",
    ],
    heroLead:
      "B.Tech CSE (AI & ML) undergraduate building predictive machine learning systems, explainable analytics models, and interactive dashboards. Focused on Python, SQL, Power BI, time-series forecasting, and deploying end-to-end web apps.",

    email: "rahulprusty167@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/rahul-prusty-9b10332a8",
    githubUrl: "https://github.com/rahulprusty167-cpu",
    githubUsername: "rahulprusty167-cpu",

    resumePdf: "resume.pdf",
    resumeDownloadName: "Rahul_Kr_Prusty_Resume.pdf",
    resumePreviewImages: [
      {
        src: "resume-preview.png",
        alt: "Page 1 preview of Rahul Kr Prusty technical resume",
      },
    ],

    copyright: "© 2026 Rahul Kr Prusty",
  },

  about: {
    eyebrow: "About",
    heading: "Practical ML, clear analysis, shipped work.",
    paragraphs: [
      "I focus on turning messy datasets into interpretable models and decision-ready dashboards—from forecasting substation load stress and explaining churn drivers with SHAP to building KPI views in Power BI.",
      "I'm open to internships and entry-level roles in Machine Learning, Data Analytics, and Business/Product Analytics where I can ship measurable work early.",
    ],
    facts: [
      {
        label: "Education",
        value: "B.Tech CSE (AI & ML), MSIT · Class of 2027",
      },
      {
        label: "Focus",
        value: "ML Modeling, Data Analytics, BI & Product Strategy",
      },
      {
        label: "Languages",
        value: "English, Bengali, Hindi",
      },
    ],
  },

  skills: {
    eyebrow: "Skills",
    heading: "Technical stack",
    intro: "Core tools and methods used across my projects.",
    groups: [
      {
        id: "ml-modeling",
        title: "Machine Learning & Modeling",
        summary: "Building, evaluating, and explaining predictive models.",
        layout: "wide",
        items: [
          "Scikit-learn",
          "XGBoost",
          "SHAP Explainability",
          "Time-Series Forecasting",
          "SMOTE & Imbalanced Data",
          "Model Evaluation",
        ],
      },
      {
        id: "data-bi",
        title: "Data Analysis & BI",
        summary: "Cleaning raw datasets and translating trends into KPIs.",
        layout: "wide",
        items: [
          "Python",
          "Pandas & NumPy",
          "SQL",
          "Power BI",
          "MS Excel",
          "Exploratory Data Analysis",
        ],
      },
      {
        id: "deployment-engineering",
        title: "Apps & Deployment",
        summary: "Packaging models into interactive web interfaces.",
        layout: "compact",
        items: [
          "Streamlit",
          "RAG Pipelines",
          "Hugging Face Spaces",
          "Git & GitHub",
          "JavaScript",
        ],
      },
      {
        id: "business-analytics",
        title: "Business & Product Analytics",
        summary: "Connecting technical outputs to business decisions.",
        layout: "compact",
        items: [
          "KPI Tracking",
          "Business Analysis",
          "Market Research",
          "Stakeholder Reporting",
        ],
      },
    ],
  },

  resume: {
    eyebrow: "Resume",
    heading: "Resume & background",
    intro: "Download the full PDF or scan the highlights below.",
    education: [
      {
        period: "2023 – 2027",
        title: "B.Tech in Computer Science & Engineering (AI & ML)",
        organization: "Meghnad Saha Institute of Technology (MAKAUT)",
        note: "Final year",
      },
    ],
    certifications: [
      {
        type: "Hackathon",
        title: "Smart India Hackathon",
        detail: "Participant",
      },
      {
        type: "Hackathon",
        title: "SAP Hackathon",
        detail: "Participant",
      },
    ],
  },

  projects: {
    eyebrow: "Projects",
    heading: "Selected work",
    intro:
      "Click any card for the architecture, tools, and live links.",
    items: [
      {
        id: "substation-load-risk",
        index: "01",
        tag: "Time series & forecasting",
        status: "",
        title: "BengalGrid AI — Substation load risk",
        summary:
          "Forecasts substation electricity demand from monthly Power System Parameter data and classifies transformer thermal overload risk.",
        description:
          "Used monthly Power System Parameter data to model electricity demand, forecast substation load, and classify overload stress against transformer capacity. Built as an interactive web dashboard with XGBoost and SHAP explainability.",
        tools: ["XGBoost", "SHAP", "JavaScript", "Forecasting"],
        featured: true,
        links: [
          {
            label: "GitHub repo",
            url: "https://github.com/rahulprusty167-cpu/BengalgridAI_2",
          },
          {
            label: "Live demo",
            url: "https://bengalgrid2ai-blond.vercel.app/",
          },
        ],
      },
      {
        id: "heart-disease-app",
        index: "02",
        tag: "Deployed ML app",
        status: "",
        title: "Heart disease prediction app",
        summary:
          "End-to-end Streamlit web app wrapping a trained clinical classification model, deployed publicly on Hugging Face Spaces.",
        description:
          "Takes patient clinical indicators and estimates heart disease risk through a Streamlit interface, deployed on Hugging Face Spaces for instant browser testing.",
        tools: ["Python", "Scikit-learn", "Streamlit", "Hugging Face Spaces"],
        featured: true,
        links: [
          {
            label: "GitHub repo",
            url: "https://github.com/rahulprusty167-cpu/Heart-Disease-reprositary",
          },
          {
            label: "Live demo",
            url: "https://huggingface.co/spaces/rahulprusty/heart_disease",
          },
        ],
      },
      {
        id: "telco-churn",
        index: "03",
        tag: "Machine learning & SHAP",
        status: "",
        title: "Telco customer churn prediction",
        summary:
          "Benchmarked Logistic Regression, Random Forest, and XGBoost with SMOTE (72% churn recall) and SHAP feature explainability.",
        description:
          "Analysed telecom subscriber churn, handled class imbalance with SMOTE (72% churn recall with Random Forest), and applied SHAP to surface individual and global retention drivers.",
        tools: ["Python", "Pandas", "SHAP", "SMOTE"],
        featured: false,
        links: [
          {
            label: "GitHub repo",
            url: "https://github.com/rahulprusty167-cpu/Churn-Project",
          },
        ],
      },
      {
        id: "makaut-study-helper",
        index: "04",
        tag: "RAG · SQL · Streamlit",
        status: "",
        title: "MAKAUT study helper",
        summary:
          "Academic query assistant combining SQL-backed structured lookups with Streamlit after iterating on an earlier RAG prototype.",
        description:
          "Built a study assistant for MAKAUT students to query syllabus and exam material. After diagnosing retrieval inconsistencies in an initial RAG prototype, moved core lookups to a structured SQL layer behind a Streamlit UI for faster, reliable answers.",
        tools: ["SQL", "RAG", "Streamlit", "Python"],
        featured: false,
        links: [],
      },
    ],
  },

  contact: {
    eyebrow: "Contact",
    heading: "Let's connect",
    intro:
      "Open to internships and entry-level roles in ML, Data Analytics, and Business Analytics.",
    links: [
      {
        label: "Email",
        value: "rahulprusty167@gmail.com",
        href: "mailto:rahulprusty167@gmail.com",
        external: false,
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/rahul-prusty-9b10332a8",
        href: "https://www.linkedin.com/in/rahul-prusty-9b10332a8",
        external: true,
      },
      {
        label: "GitHub",
        value: "github.com/rahulprusty167-cpu",
        href: "https://github.com/rahulprusty167-cpu",
        external: true,
      },
    ],
  },
};
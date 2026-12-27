/* ==========================================================================
   EDITABLE PORTFOLIO DATA BLOCK
   Update your personal details, skills, timeline, and projects here.
   Keep phone numbers and CGPA/marks OUT of this file (phone stays inside
   resume.pdf / resume-preview.png only).
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Rahul Kr Prusty",
    initials: "RP",
    // Optional: set to a relative path like "profile.jpg" if you add a photo.
    // Leave empty ("") to show your initials ("RP") in the menu panel.
    photoUrl: "",
    photoAlt: "Portrait of Rahul Kr Prusty",

    typingRoles: [
      "AI and ML student",
      "data analyst",
      "model builder",
    ],
    heroLead:
      "Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning, seeking an opportunity to develop professional skills and gain practical corporate experience. Experienced in building machine learning projects and web applications, collaborating on academic projects and coordinating team activities. Adaptable, responsible and eager to learn new skills and contribute to organizational growth.",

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
    heading: "Practical ML, clear analysis, honest work.",
    paragraphs: [
      "I am a final-year Computer Science and Engineering undergraduate specializing in AI and ML at Meghnad Saha Institute of Technology (7th semester, graduating in 2027).",
      "I enjoy turning messy datasets into readable findings and interpretable models—whether that means comparing classification algorithms, explaining predictions with SHAP, or mapping demand trends with spreadsheets and BI tools.",
      "Alongside technical roles in data science, machine learning, and analytics, I am also comfortable working on business-facing research, reporting, and cross-functional coordination. I am looking for an internship or entry-level role where I can learn on the job and contribute early.",
    ],
    facts: [
      {
        label: "Studying",
        value: "B.Tech in Computer Science & Engineering (AI & ML specialization)",
      },
      {
        label: "College",
        value: "Meghnad Saha Institute of Technology",
      },
      {
        label: "Graduating",
        value: "2027 (currently in 7th semester)",
      },
      {
        label: "Looking for",
        value: "An internship or entry-level role where I can learn on the job and contribute early",
      },
      {
        label: "Languages",
        value: "English (full professional), Bengali (fluent), Hindi (fluent)",
      },
      {
        label: "Email",
        value: "rahulprusty167@gmail.com",
        href: "mailto:rahulprusty167@gmail.com",
      },
    ],
  },

  skills: {
    eyebrow: "Skills",
    heading: "What I work with",
    intro:
      "Grouped by how I actually use them. Select any block to view the full list of skills.",
    groups: [
      {
        id: "data-analysis",
        title: "Data analysis",
        summary: "Turning raw datasets into clear, structured observations.",
        layout: "wide",
        items: [
          "Data cleaning",
          "Exploratory analysis",
          "Trend analysis",
          "Pattern finding",
          "Data interpretation",
        ],
      },
      {
        id: "ml-statistics",
        title: "Machine learning and statistics",
        summary: "Training, comparing, and explaining predictive models.",
        layout: "wide",
        items: [
          "Logistic Regression",
          "Random Forest",
          "Model evaluation",
          "SHAP",
          "Descriptive statistics",
        ],
      },
      {
        id: "programming-databases",
        title: "Programming and databases",
        summary: "Core languages and libraries for analysis workflows.",
        layout: "five",
        items: ["Python", "Pandas", "NumPy", "Basic SQL"],
      },
      {
        id: "reporting-office",
        title: "Reporting and office tools",
        summary: "Dashboards, spreadsheets, documents, and decks.",
        layout: "seven",
        items: [
          "Power BI",
          "MS Excel",
          "Google Sheets",
          "Google Docs",
          "MS PowerPoint",
          "Google Slides",
          "MS Word",
        ],
      },
      {
        id: "business-research",
        title: "Business and research",
        summary: "Structured research and framing problems clearly.",
        layout: "compact",
        items: [
          "Market research",
          "Online research",
          "Data collection",
          "Business analysis",
          "Problem solving",
          "Analytical thinking",
          "Organizing information",
          "Attention to detail",
        ],
      },
      {
        id: "communication-teamwork",
        title: "Communication and teamwork",
        summary: "Sharing findings plainly and keeping teams aligned.",
        layout: "compact",
        items: [
          "Verbal and written communication",
          "Presentation",
          "Team coordination",
          "Professional interaction",
        ],
      },
      {
        id: "professional-skills",
        title: "Professional skills",
        summary: "Day-to-day habits that keep work steady and reliable.",
        layout: "compact",
        items: [
          "Time management",
          "Adaptability",
          "Independent learning",
          "Responsibility",
        ],
      },
    ],
  },

  resume: {
    eyebrow: "Resume",
    heading: "Technical resume & background",
    intro:
      "One focused resume covering my machine learning projects, data analysis tools, education, and certificates.",
    education: [
      {
        period: "Expected 2027",
        title: "B.Tech in Computer Science and Engineering (AI & ML)",
        organization: "Meghnad Saha Institute of Technology",
        note: "Currently in 7th semester",
      },
      {
        period: "2023",
        title: "ISC (Science)",
        organization: "Higher Secondary",
        note: "Completed",
      },
      {
        period: "2021",
        title: "Class 10",
        organization: "Secondary School",
        note: "Completed",
      },
    ],
    certifications: [
      {
        type: "Internship certificate",
        title: "Business Analytics Internship",
        detail: "Internship certificate",
      },
      {
        type: "Participation certificate",
        title: "Smart India Hackathon",
        detail: "Participation certificate",
      },
      {
        type: "Participation certificate",
        title: "SAP Hackathon",
        detail: "Participation certificate",
      },
    ],
  },

  projects: {
    eyebrow: "Projects",
    heading: "Selected work",
    intro:
      "Click any card to read the full breakdown and tools used. Links appear only where a real repo or live app exists.",
    items: [
      {
        id: "telco-churn",
        index: "01",
        tag: "Machine learning & SHAP",
        status: "",
        title: "Telco customer churn prediction",
        summary:
          "Modelled customer churn patterns, compared Logistic Regression and Random Forest, and explained predictions with SHAP.",
        description:
          "Analysed customer data to uncover the patterns behind why telecom subscribers leave. Built and compared Logistic Regression and Random Forest models (and benchmarked against XGBoost in the repository), handled class imbalance during evaluation, and applied SHAP to explain individual and overall predictions so retention actions can be targeted clearly.",
        tools: ["Python", "Pandas", "NumPy", "SHAP"],
        featured: true,
        links: [
          {
            label: "GitHub repo",
            url: "https://github.com/rahulprusty167-cpu/Churn-Project",
          },
        ],
      },
      {
        id: "substation-load-risk",
        index: "02",
        tag: "Time series & forecasting",
        status: "Ongoing",
        title: "Weather forecasting and substation load risk",
        summary:
          "Forecasting substation demand from monthly Power System Parameter data and classifying transformer load stress.",
        description:
          "Used monthly Power System Parameter data to study electricity demand patterns, forecast substation load, and classify load stress by comparing predicted demand against transformer capacity. Built out as BengalGrid AI with an interactive web dashboard exploring thermal overload risk across substations.",
        tools: ["Data Analysis", "Forecasting", "JavaScript", "SHAP"],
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
        index: "03",
        tag: "Deployed ML app",
        status: "",
        title: "Heart disease prediction app",
        summary:
          "A Streamlit web app wrapping a trained ML classification model, deployed on Hugging Face Spaces.",
        description:
          "Built an end-to-end machine learning web application that takes patient clinical indicators and estimates heart disease risk through a clean Streamlit interface. Deployed publicly on Hugging Face Spaces so anyone can test the model directly in the browser.",
        tools: ["Python", "Scikit-learn", "Streamlit", "Hugging Face Spaces"],
        featured: false,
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
        id: "makaut-study-helper",
        index: "04",
        tag: "Web & database",
        status: "In progress",
        title: "MAKAUT study helper",
        summary:
          "A study website for MAKAUT students, being rebuilt with a SQL database for reliable lookups.",
        description:
          "A study website designed for MAKAUT students. The first AI-retrieval version ran into retrieval bugs, so it is now being rebuilt cleanly on top of a SQL database to keep answers dependable and easier to organize.",
        tools: ["SQL", "Web", "Information Organization"],
        featured: false,
        links: [],
      },
      {
        id: "b2b-waste-exchange",
        index: "05",
        tag: "Hackathon team project",
        status: "Smart India Hackathon",
        title: "B2B waste exchange platform",
        summary:
          "Smart India Hackathon concept connecting businesses to buy and sell recyclable or reusable waste.",
        description:
          "Developed as part of our Smart India Hackathon team project: a marketplace where businesses can buy and sell recyclable or reusable waste instead of discarding it. My contribution focused on research—studying the problem space and understanding what businesses actually need from such an exchange.",
        tools: ["Market Research", "Business Analysis", "Team Coordination"],
        featured: false,
        links: [],
      },
      {
        id: "content-startup",
        index: "06",
        tag: "Business & analytics",
        status: "",
        title: "Content startup",
        summary:
          "Content planning, trend and performance tracking, and creative team coordination for a digital startup.",
        description:
          "Contributed to content planning for a digital startup by studying trends, audience interests, and platform algorithms. Tracked views, reach, and engagement to guide decisions, and coordinated the graphic design and video editing team to keep deliverables aligned.",
        tools: ["Trend Analysis", "Audience Research", "Tracking & Reporting", "Team Coordination"],
        featured: false,
        links: [],
      },
    ],
  },

  contact: {
    eyebrow: "Contact",
    heading: "Let's connect",
    intro:
      "I am open to internships and entry-level roles in data science, machine learning, analytics, and business or management-track teams. Reach out directly through any link below.",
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

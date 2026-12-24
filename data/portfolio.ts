export type CertificatePreviewType = "image" | "pdf";

export interface Certificate {
  title: string;
  issuer: string;
  issuedOn: string;
  credentialId?: string;
  skills?: string[];
  fileUrl: string;
  thumbnailUrl?: string;
  previewType: CertificatePreviewType;
  featured?: boolean;
}

export interface Project {
  title: string;
  image?: string;
  gallery?: string[];
  description: string;
  year: string;
  category: string;
  technologies: string[];
  link: string;
  github?: string;
}

export interface Internship {
  title: string;
  company: string;
  period: string;
  duration: string;
  mode: string;
  badge: string;
  credentialId: string;
  offerLetterId?: string;
  accreditation: string;
  certificateUrl: string;
  offerLetterUrl: string;
  verifyUrl?: string;
  offerVerifyUrl?: string;
  skills: string[];
  highlights: string[];
}

export const personalInfo = {
  name: "Himanshu Kumar Gupta",
  title: "Artificial Intelligence and Machine Learning Engineer",
  tagline:
    "Exploring the space where human-centered design meets practical machine intelligence.",
  email: "himanshukumargptbth85@gmail.com",
  location: "West Champaran, Bihar, India",
  locationDetail: "Available for remote opportunities",
  github: "MrHimanshu21L",
  linkedin: "mrhimanshu21l",
  twitter: "Himansh46042369",
  instagram: "mr.himanshu21l",
  profileImage: "/images/profile.jpg",
  resumeUrl: "/resume.pdf",
};

export const aboutContent = {
  paragraphs: [
    {
      text: "I am Himanshu Kumar Gupta, an engineering student at B. P. Mandal College of Engineering (BEU, Patna) focused on Artificial Intelligence and Machine Learning (8.13 CGPA), with a strong interest in understanding how modern intelligent systems work underneath the surface.",
      highlights: [
        "Himanshu Kumar Gupta",
        "Artificial Intelligence",
        "Machine Learning",
        "8.13 CGPA",
      ],
    },
    {
      text: "My work style blends a first-principles mindset with hands-on building across 3 technical internships. I enjoy turning concepts into projects, developing Multi-Agent LLM architectures and CNN models, and shaping interfaces that feel modern, calm, and intentional.",
      highlights: ["first-principles mindset", "3 technical internships"],
    },
    {
      text: "The goal is simple: keep sharpening fundamentals, ship stronger projects, and build a portfolio that reflects technical depth with polished visual presentation.",
      highlights: [],
    },
  ],
};

export const metrics = [
  { value: "12+", label: "Projects", icon: "FolderOpen" },
  { value: "8.13", label: "Current CGPA", icon: "Award" },
  { value: "B.Tech", label: "AI Student", icon: "GraduationCap" },
  { value: "AI / ML", label: "Core Focus", icon: "Brain" },
];

export const skills = {
  languages: ["Python", "C", "C++", "JavaScript", "TypeScript", "SQL"],
  mlAi: [
    "PyTorch",
    "Scikit-learn",
    "NumPy",
    "Pandas",
    "TensorFlow",
    "CNN",
    "LLMs",
    "Multi-Agent Systems",
  ],
  web: ["HTML", "CSS", "JavaScript", "TypeScript", "Bootstrap", "Next.js", "Streamlit"],
  tools: [
    "Git",
    "GitHub",
    "MySQL",
    "Power BI",
    "Canva",
    "Vercel",
    "Gemini API",
    "Ollama",
    "VS Code",
    "MS Excel",
  ],
};

export const allSkills = [
  "Python",
  "C",
  "C++",
  "NumPy",
  "Pandas",
  "PyTorch",
  "Scikit-learn",
  "TensorFlow",
  "CNN",
  "LLMs",
  "Multi-Agent Systems",
  "DSA",
  "DBMS",
  "Operating Systems",
  "Computer Networks",
  "Cybersecurity",
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "Bootstrap",
  "Next.js",
  "Streamlit",
  "Gemini API",
  "Ollama",
  "MySQL",
  "SQL",
  "Git",
  "GitHub",
  "Power BI",
  "Canva",
  "Vercel",
  "VS Code",
  "MS Excel",
];

export const education = [
  {
    degree: "B.Tech in Computer Science and Engineering (AI & ML)",
    institution: "B. P. Mandal College of Engineering, Madhepura (BEU, Patna)",
    period: "Sep 2023 - Sep 2027",
    location: "Madhepura, Bihar",
    score: "8.13 / 10",
    scoreType: "CGPA",
    highlights: [
      "Core subjects: Engineering Maths, DSA, OS, COA, DBMS, TOC, CD, DAA, AI, ML, DL, Cloud Computing, Computer Networks, Cryptography, OOP.",
      "Consistent 8.13 CGPA across 6 semesters (Sem I: 8.37, Sem V: 8.15, Sem VI: 8.30) with NPTEL coursework.",
      "Skills strengthened through academics: C, C++, Python, and problem solving.",
    ],
    current: true,
  },
  {
    degree: "Class 12 (Science - PCM)",
    institution: "M.J.K. College, Bettiah (BSEB)",
    period: "Mar 2021 - Mar 2023",
    location: "Bettiah, Bihar",
    score: "84.6% (423 / 500)",
    scoreType: "Score",
    highlights: ["Studied Physics, Chemistry, and Mathematics."],
    current: false,
  },
  {
    degree: "Class 10 (Matriculation)",
    institution: "Saraswati Shiksha Sadan High School (BSEB)",
    period: "Apr 2020 - Apr 2021",
    location: "West Champaran, Bihar",
    score: "92% (460 / 500)",
    scoreType: "Score",
    highlights: [
      "Studied Science, Mathematics, English, Social Science, Hindi, and Sanskrit.",
      "Rank 1 in school.",
    ],
    current: false,
  },
];

export const internships: Internship[] = [
  {
    title: "Machine Learning Intern",
    company: "EzyIntern SDP Technology Private Limited",
    period: "25 Mar 2026 - 07 May 2026",
    duration: "6 Weeks",
    mode: "Online / Remote",
    badge: "93% Marks • 94% Attendance",
    credentialId: "EZ/2026/291",
    offerLetterId: "EZY/2026/IOL/1191",
    accreditation: "AICTE Approved • ISO 9001:2015",
    certificateUrl: "/certificates/internships/ezyintern-certificate.pdf",
    offerLetterUrl: "/certificates/internships/ezyintern-offer-letter.pdf",
    verifyUrl: "https://www.ezyintern.com/certificate-verification/",
    skills: [
      "Python",
      "Machine Learning",
      "Feature Pipelines",
      "Supervised Learning",
      "Model Validation",
    ],
    highlights: [
      "Completed 6-week industrial training in Machine Learning using Python, building predictive models and feature pipelines.",
      "Maintained 94% attendance and secured 93% marks in final technical evaluation across supervised learning and model validation.",
    ],
  },
  {
    title: "Systems Programming & C Intern",
    company: "Edulogy Private Limited (Edulogy Institute)",
    period: "16 Mar 2026 - 27 Apr 2026",
    duration: "6 Weeks",
    mode: "Online",
    badge: "Grade A++ (85%+)",
    credentialId: "2K26-ENTR-72481",
    offerLetterId: "ENR-001310",
    accreditation: "AICTE • National Internship Portal • MSME",
    certificateUrl: "/certificates/internships/edulogy-certificate.pdf",
    offerLetterUrl: "/certificates/internships/edulogy-offer-letter.pdf",
    verifyUrl: "https://edulogyinstitute.com/verify",
    skills: ["C Programming", "Pointers", "Memory Optimization", "Modular Design"],
    highlights: [
      "Completed 6-week Summer Entrepreneurship-II Program focusing on advanced C programming, pointers, and memory optimization.",
      "Delivered modular procedural applications and achieved the highest credential rating of Grade A++ (85% and above).",
    ],
  },
  {
    title: "Python Developer Intern",
    company: "Aagaaz Training Centre Pvt. Ltd.",
    period: "01 Jun 2025 - 30 Jun 2025",
    duration: "4 Weeks",
    mode: "Offline • Patna, Bihar",
    badge: "85.33% (256 / 300)",
    credentialId: "2K2506300046",
    accreditation: "ISO 9001:2015 • AICTE • MSME",
    certificateUrl: "/certificates/internships/aagaaz-certificate.pdf",
    offerLetterUrl: "/certificates/internships/aagaaz-offer-letter.pdf",
    verifyUrl: "https://atcpl.aagaazpatna.com/verifyCertificate.html",
    skills: ["Python", "OOP", "Automation Scripts", "Computational Workflows"],
    highlights: [
      "Underwent 4-week offline industrial training covering core Python, modular OOP architecture, automation scripts, and computational workflows.",
      "Scored 85.33% (256/300) across Theory (86/100), Practical (85/100), and Assessment & Report (85/100).",
    ],
  },
];

export const experience = [
  {
    title: "Machine Learning Intern",
    company: "EzyIntern SDP Technology Private Limited",
    period: "Mar 2026 - May 2026",
    location: "Remote (AICTE/ISO Certified)",
    badge: "93% Evaluation",
    highlights: [
      "Completed 6-week industrial training in Machine Learning using Python, building predictive models and feature pipelines.",
      "Maintained 94% attendance and scored 93% in final technical evaluation across supervised learning and model validation.",
    ],
  },
  {
    title: "Systems Programming & C Intern",
    company: "Edulogy Private Limited (Edulogy Institute)",
    period: "Mar 2026 - Apr 2026",
    location: "Online",
    badge: "Grade A++ (85%+)",
    highlights: [
      "Completed 6-week Summer Entrepreneurship-II Program focusing on advanced C programming, pointers, and memory optimization.",
      "Delivered modular procedural applications and achieved the highest credential rating of Grade A++ (85%+ score).",
    ],
  },
  {
    title: "Python Developer Intern",
    company: "Aagaaz Training Centre Pvt. Ltd.",
    period: "Jun 2025",
    location: "Patna, Bihar (Offline)",
    badge: "85.33% Score",
    highlights: [
      "Underwent 4-week industrial training covering core Python, modular OOP architecture, automation scripts, and computational workflows.",
      "Scored 85.33% (256/300) across comprehensive theory, practical coding labs, and project evaluation reports.",
    ],
  },
  {
    title: "Independent AI / Web Portfolio Builder",
    company: "Self-driven practical learning",
    period: "2024 - Present",
    location: "Remote",
    badge: "Learning Track",
    highlights: [
      "Building AI, web, and frontend projects with a strong focus on presentation quality.",
      "Practicing model thinking, clean UI implementation, and problem solving through hands-on work.",
      "Turning learning progress into portfolio-ready case studies and polished interfaces.",
    ],
  },
  {
    title: "Core Technical Practice",
    company: "Daily learning and experimentation",
    period: "2023 - Present",
    location: "India",
    badge: "Skill Growth",
    highlights: [
      "Working on Python, C, C++, data structures, databases, and ML fundamentals.",
      "Designing modern static web experiences that highlight technical work cleanly.",
      "Exploring AI concepts with an emphasis on clarity, structure, and implementation depth.",
    ],
  },
];

export const researchAreas = [
  {
    title: "Machine Learning",
    description:
      "Learning core modeling workflows, training logic, feature thinking, and evaluation practice.",
    icon: "Languages",
    color: "blue",
  },
  {
    title: "Data Analysis",
    description:
      "Using structured data exploration and transformation to support sharper decisions and better models.",
    icon: "Database",
    color: "purple",
  },
  {
    title: "Deep Learning",
    description:
      "Exploring neural-network intuition, CNN architectures, and practical use in real prediction tasks.",
    icon: "Zap",
    color: "green",
  },
  {
    title: "AI Interfaces",
    description:
      "Designing web experiences and Multi-Agent LLM tools that present technical work in a sharp, readable, and memorable way.",
    icon: "Globe",
    color: "orange",
  },
];

export const currentFocus = {
  description:
    "Right now the strongest direction is combining practical AI learning with polished product-style presentation. That means building Multi-Agent LLM systems and CNN models, documenting them clearly, and giving each portfolio section a stronger narrative instead of just listing skills.",
  tags: [
    "Machine Learning",
    "Multi-Agent Systems",
    "Data Visualization",
    "Model Building",
    "Portfolio Design",
    "Frontend Systems",
    "Project Storytelling",
  ],
};

export const projects: Project[] = [
  {
    title: "AI Handwritten Character Recognition",
    image: "/projects/character-recognition/cover.png",
    gallery: [
      "/projects/character-recognition/canvas.png",
      "/projects/character-recognition/prediction.png",
    ],
    description:
      "Developed an AI-powered handwritten character recognition system using CNN and the EMNIST dataset capable of identifying both digits and alphabet characters in real time, validated with confusion matrices.",
    year: "2025",
    category: "Artificial Intelligence",
    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "OpenCV",
      "NumPy",
      "EMNIST",
    ],
    link: "https://github.com/MrHimanshu21L/AlphaDigitAI",
    github: "https://github.com/MrHimanshu21L",
  },
  {
    title: "ResearchAI — Autonomous Multi-Agent Scientific Intelligence Platform",
    image: "/projects/research-ai/architecture.png",
    gallery: [
      "/projects/research-ai/architecture.png",
      "/projects/research-ai/portal.png",
      "/projects/research-ai/workspace.png",
      "/projects/research-ai/archive.png",
      "/projects/research-ai/report-overview.png",
      "/projects/research-ai/report-scope.png",
      "/projects/research-ai/report-methodology.png",
      "/projects/research-ai/report-findings.png",
      "/projects/research-ai/report-discussion.png",
      "/projects/research-ai/report-risks.png",
      "/projects/research-ai/report-conclusion.png",
      "/projects/research-ai/report-export-suite.png",
    ],
    description:
      "Automated scientific research and arXiv literature synthesis in under 45 seconds using 7 collaborative sub-agents (Manager, Collector, Researcher, Fact-Checker, Writer, Critic, Evaluator — 98% avg accuracy). Features a Claim-Level Evidence & Truth Graph, 6-format enterprise export suite (PDF, PPTX, LaTeX, BibTeX, Markdown, JSON), and 256-bit AES security with strict session isolation.",
    year: "2025",
    category: "Multi-Agent AI",
    technologies: [
      "Python",
      "Gemini 2.5 Flash",
      "Groq LLaMA 3.3",
      "Streamlit",
      "SQLAlchemy",
      "ArXiv API",
      "ReportLab",
      "Multi-Agent Systems",
    ],
    link: "https://lnkd.in/dWCbCkTj",
  },
  {
    title: "Modern Personal Portfolio",
    image: "/projects/portfolio/Hero.png",
    gallery: [
      "/projects/portfolio/Hero.png",
      "/projects/portfolio/about.png",
      "/projects/portfolio/projects-sections.png",
      "/projects/portfolio/certificate-section.png",
      "/projects/portfolio/Github-analytics-section.png",
      "/projects/portfolio/Skill-Research.png",
      "/projects/portfolio/contact-section.png",
    ],
    description:
      "A modern AI-focused personal portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. It features an animated hero section, project showcase, GitHub analytics dashboard, certifications gallery, research-focused sections, and a responsive UI.",
    year: "2026",
    category: "Web Development",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Lucide React",
      "GitHub API",
    ],
    link: "#",
    github: "https://github.com/MrHimanshu21L/MrHimanshu21L.github.io",
  },
];

export const certificates: Certificate[] = [
  {
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy & OpenEDG Python Institute",
    issuedOn: "May 2024",
    skills: ["Python", "PCAP Aligned", "OOP", "Problem Solving", "Software Development"],
    fileUrl: "/certificates/python-essentials-2.pdf",
    thumbnailUrl: "/certificates/python-essentials-2.jpg",
    previewType: "pdf",
    featured: true,
  },
  {
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy & OpenEDG Python Institute",
    issuedOn: "May 2024",
    skills: ["Python", "PCEP Aligned", "Programming Fundamentals", "Algorithms"],
    fileUrl: "/certificates/python-essentials-1.pdf",
    thumbnailUrl: "/certificates/python-essentials-1.jpg",
    previewType: "pdf",
    featured: true,
  },
  {
    title: "Cybersecurity Essentials",
    issuer: "Cisco Networking Academy",
    issuedOn: "May 2024",
    skills: ["Cybersecurity", "Network Security", "CIA Triad"],
    fileUrl: "/certificates/cybersecurity-essentials.pdf",
    thumbnailUrl: "/certificates/cybersecurity-essentials.jpg",
    previewType: "pdf",
    featured: true,
  },
  {
    title: "JavaScript Essentials 2",
    issuer: "Cisco Networking Academy & OpenEDG JS Institute",
    issuedOn: "May 2024",
    skills: ["JavaScript", "OOP", "Async Programming", "JSON", "Web Development"],
    fileUrl: "/certificates/javascript-essentials-2.pdf",
    thumbnailUrl: "/certificates/javascript-essentials-2.jpg",
    previewType: "pdf",
    featured: true,
  },
  {
    title: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy & OpenEDG JS Institute",
    issuedOn: "May 2024",
    skills: ["JavaScript", "Programming Logic", "Frontend Development"],
    fileUrl: "/certificates/javascript-essentials-1.pdf",
    thumbnailUrl: "/certificates/javascript-essentials-1.jpg",
    previewType: "pdf",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    issuedOn: "May 2024",
    skills: ["Cybersecurity", "Online Safety", "Digital Security"],
    fileUrl: "/certificates/introduction-to-cybersecurity.pdf",
    thumbnailUrl: "/certificates/introduction-to-cybersecurity.jpg",
    previewType: "pdf",
  },
  {
    title: "Python 3.4.3 Training",
    issuer: "EduPyramids, SINE IIT Bombay",
    issuedOn: "December 2025",
    credentialId: "3704772NW0",
    skills: ["Python", "Programming", "Software Development"],
    fileUrl: "/certificates/python-training.pdf",
    thumbnailUrl: "/certificates/python-training.jpg",
    previewType: "pdf",
  },
  {
    title: "C Programming Training",
    issuer: "Spoken Tutorial, IIT Bombay (Score: 80.00%, 2 Credits)",
    issuedOn: "February 2024",
    credentialId: "3704772WHC",
    skills: ["C Programming", "Pointers", "Problem Solving"],
    fileUrl: "/certificates/c-training.pdf",
    thumbnailUrl: "/certificates/c-training.jpg",
    previewType: "pdf",
  },
  {
    title: "Introduction to Computers",
    issuer: "Spoken Tutorial, IIT Bombay (Score: 90.00%)",
    issuedOn: "July 2024",
    credentialId: "3704772GF8",
    skills: ["Computer Fundamentals", "Digital Literacy"],
    fileUrl: "/certificates/introduction-to-computers.pdf",
    thumbnailUrl: "/certificates/introduction-to-computers.jpg",
    previewType: "pdf",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Research", href: "#research" },
  { label: "Internships", href: "#internships" },
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "GitHub", href: "#github" },
  { label: "Education", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const site = {
  name: "Robin",
  shortName: "Robin",
  mark: "ROBIN // 2026",
  title: "Robin — Cybersecurity Student & Full-Stack Developer",
  description:
    "Robin (Ajit Pawara) — cybersecurity student and developer from Karad, India. Building security tools, web applications, and practical systems with a focus on ethical hacking and clean engineering.",
  location: "Karad, Maharashtra, India",
  positioning:
    "I build practical security tools and web systems—learning by shipping, breaking, and securing real projects.",
  pillars: ["Cybersecurity Student", "Ethical Hacking", "Full-Stack Developer"],
  goal: "Building expertise in cybersecurity through hands-on projects, labs, and real-world engineering.",
  email: "ajitdawar1729@gmail.com",
  phone: "+91 9322076276",
  socials: {
    github: "https://github.com/Ajit-pawara",
    linkedin: "https://www.linkedin.com/in/ajit-pawara-69541a305/",
    instagram: "https://www.instagram.com/robin_igl",
    threads: "https://www.threads.net/@robin_igl",
    reddit: "https://www.reddit.com/user/Robin_iii/",
  },
  metrics: [
    { value: "13+", label: "Projects Built & Shipped" },
    { value: "7.55", label: "B.Tech IT CGPA (GCE Karad)" },
    { value: "3", label: "Industry Certifications" },
  ],
  about: [
    "I'm Ajit Ranjit Pawara, a B.Tech Information Technology student at Government College of Engineering, Karad, with a strong interest in cybersecurity and ethical hacking.",
    "I build hands-on projects across security tooling, web development, and systems—from a password hash analysis toolkit to real-time campus apps—while sharpening my fundamentals in networking, OS, and secure coding.",
    "My goal is simple: keep learning in public, turn concepts into working tools, and grow into a security engineer who can both build and defend real systems.",
  ],
  capabilities: [
    {
      num: "01",
      title: "Cybersecurity & Ethical Hacking",
      description:
        "Hands-on security practice through labs, CTF-style learning, hash analysis, phishing detection, and a 90-day public security challenge.",
    },
    {
      num: "02",
      title: "Full-Stack Web Development",
      description:
        "Building responsive, practical web applications with modern frontends, Firebase-backed features, and clean user-focused interfaces.",
    },
    {
      num: "03",
      title: "Systems & Problem Solving",
      description:
        "Strong foundations in DSA, databases, OS, and networking—turning coursework and ideas into working, maintainable projects.",
    },
  ],
  projects: [
    {
      title: "RobinCracker — Password Hash Analysis Toolkit",
      category: "Cybersecurity Tooling",
      summary:
        "A professional open-source web application for password security analysis, hash identification, and cracking workflow automation. Features 16 modules including hash identifier, password strength analyzer, and Hashcat/John the Ripper command builders.",
      stack: ["Security", "Hash Analysis", "Web App", "Hashcat", "John the Ripper"],
      link: "https://github.com/Ajit-pawara/RobinCracker",
      demo: "https://robin-cracker.vercel.app",
    },
    {
      title: "General Championship Scoreboard (GCTrack)",
      category: "Web Application",
      summary:
        "A web app for managing a college championship scoreboard with team registrations, live updates, real-time database sync, and secure authentication for campus events.",
      stack: ["JavaScript", "Firebase", "Real-time DB", "Auth"],
      link: "https://github.com/Ajit-pawara/GCTrack",
    },
    {
      title: "MailGuardian — Email Security & Phishing Detection",
      category: "Security & Analysis",
      summary:
        "An email security tool focused on phishing detection, email header analysis, spam scoring, and sender reputation checking to help identify malicious emails.",
      stack: ["Security", "Phishing Detection", "Email Analysis", "Python"],
      link: "https://github.com/Ajit-pawara/MailGuardian-",
    },
    {
      title: "Cybersecurity 90-Day Challenge Tracker",
      category: "Learning in Public",
      summary:
        "A comprehensive public logging repository tracking daily learning progress, labs, and security concepts completed during a 90-day cybersecurity challenge.",
      stack: ["Cybersecurity", "Labs", "Documentation", "Consistency"],
      link: "https://github.com/Ajit-pawara/Cyber_Security_90days",
    },
  ],
  journey: [
    {
      chapter: "Chapter 01",
      title: "Foundations",
      text: "Built a strong academic base at Government College of Engineering, Karad (B.Tech IT, 2024–2028) with core coursework in DSA, Computer Networks, Operating Systems, DBMS, and Security Fundamentals.",
    },
    {
      chapter: "Chapter 02",
      title: "Hands-On Building",
      text: "Moved from theory to practice by shipping projects across web development and security—creating tools like RobinCracker, GCTrack, and MailGuardian while earning industry certifications.",
    },
    {
      chapter: "Chapter 03",
      title: "Now & Next",
      text: "Deepening ethical hacking and defensive security skills through daily labs and a public 90-day challenge, aiming to grow into a professional security engineer.",
    },
  ],
  arsenal: {
    Languages: ["Java", "C / C++", "Python", "JavaScript", "SQL", "HTML/CSS"],
    "Security & Tools": ["Ethical Hacking", "Hash Analysis", "Wireshark", "Linux", "Git/GitHub", "Phishing Analysis"],
    "Web & Backend": ["React", "Next.js", "Firebase", "REST APIs", "Responsive UI", "Vercel"],
    Foundations: ["Data Structures", "Computer Networks", "Operating Systems", "DBMS", "OOP", "Problem Solving"],
  },
  education: [
    {
      degree: "B.Tech in Information Technology",
      school: "Government College of Engineering, Karad",
      period: "2024 – 2028",
      detail: "CGPA: 7.55 (Semester IV). Core: DSA, CN, OS, DBMS, Security Fundamentals.",
    },
    {
      degree: "Higher Secondary Education (HSC)",
      school: "HPS & Jr College, Dondaicha",
      period: "2022 – 2024",
      detail: "Maharashtra State Board — 79.00%.",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      school: "Hast Public School, Dondaicha",
      period: "2016 – 2022",
      detail: "Maharashtra State Board — 95.20%.",
    },
  ],
  certifications: [
    { name: "Solutions Architecture Job Simulation", provider: "AWS / Forage" },
    { name: "Cybersecurity Analyst Job Simulation", provider: "Tata / Forage" },
    { name: "Ethical Hacking Course", provider: "Udemy" },
  ],
} as const;

export type Site = typeof site;

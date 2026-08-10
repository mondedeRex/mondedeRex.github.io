// ================================================================
// EDIT THIS FILE TO PERSONALIZE YOUR WEBSITE.
// Replace every value wrapped in [SQUARE BRACKETS].
// For your photo: put profile.jpg in /public and set profilePhoto to "/profile.jpg".
// ================================================================

export const siteContent = {
  person: {
    name: "[YOUR NAME]",
    shortName: "[YN]",
    initials: "YN",
    status: "Incoming Ph.D. Student · Fall 2026",
    role: "Ph.D. Student in [YOUR AI FIELD]",
    institution: "[YOUR UNIVERSITY]",
    bio: "I study how intelligent systems can reason, learn, and collaborate reliably. My work sits at the intersection of [RESEARCH AREA 1], [RESEARCH AREA 2], and [RESEARCH AREA 3].",
    currentFocus: "I am currently exploring [YOUR CURRENT RESEARCH QUESTION] — with a particular interest in methods that are both principled and useful in the real world.",
    availability: "Open to collaboration",
    email: "your.name@university.edu",
    googleScholar: "https://scholar.google.com/",
    profilePhoto: "",
  },
  links: [
    { label: "Email", href: "mailto:your.name@university.edu", external: false },
    { label: "GitHub", href: "https://github.com/mondedeRex", external: true },
    { label: "Scholar", href: "https://scholar.google.com/", external: true },
    { label: "CV", href: "/cv.pdf", external: true },
  ],
  news: [
    { date: "2026.09", text: "Starting my Ph.D. journey at [YOUR UNIVERSITY]." },
    { date: "2026.06", text: "Graduated from [YOUR PREVIOUS UNIVERSITY] with [YOUR DEGREE]." },
    { date: "2026.03", text: "[Add a recent paper, award, internship, or project update.]" },
  ],
  research: {
    intro: "My long-term goal is to build AI systems that are capable, trustworthy, and aligned with how people actually work and think.",
    areas: [
      {
        title: "[Research Area One]",
        description: "Describe the central problem you study, why it matters, and the perspective you bring to it in two concise sentences.",
        keywords: ["Keyword", "Method", "Application"],
      },
      {
        title: "[Research Area Two]",
        description: "Describe a second research direction. Focus on the question, not just a list of techniques or fashionable terms.",
        keywords: ["Keyword", "Method", "Application"],
      },
      {
        title: "[Research Area Three]",
        description: "Describe an emerging interest or the broader impact you hope your research will have over the next few years.",
        keywords: ["Keyword", "Method", "Application"],
      },
    ],
  },
  publications: [
    {
      year: "2026",
      venue: "[CONFERENCE / JOURNAL]",
      status: "[ORAL / SPOTLIGHT / ACCEPTED]",
      title: "[Your Paper Title Goes Here]",
      authors: "[Your Name], [Co-author One], [Co-author Two]",
      links: [
        { label: "Paper", href: "#" },
        { label: "Code", href: "#" },
        { label: "Project", href: "#" },
      ],
    },
    {
      year: "2025",
      venue: "[CONFERENCE / JOURNAL]",
      status: "",
      title: "[Another Paper Title — Duplicate or Remove This Entry]",
      authors: "[Your Name], [Co-author One], [Co-author Two]",
      links: [
        { label: "Paper", href: "#" },
        { label: "Code", href: "#" },
      ],
    },
  ],
  projects: [
    {
      title: "[Project Name]",
      type: "Research system",
      year: "2026",
      monogram: "01",
      description: "A one- or two-sentence explanation of what you built, the problem it solves, and the most meaningful result.",
      stack: ["PyTorch", "Python", "LLMs"],
      href: "#",
    },
    {
      title: "[Open-source Project]",
      type: "Open source",
      year: "2025",
      monogram: "02",
      description: "Showcase a useful tool, reproduction, benchmark, or engineering project. Add numbers when you have them.",
      stack: ["Python", "Evaluation", "Open Source"],
      href: "#",
    },
  ],
  experience: [
    {
      period: "2026 — Present",
      type: "Education",
      role: "Ph.D. in [PROGRAM NAME]",
      organization: "[YOUR UNIVERSITY]",
      location: "[CITY, COUNTRY]",
      description: "Advisor: Prof. [ADVISOR NAME]. Researching [YOUR PRIMARY RESEARCH TOPIC].",
    },
    {
      period: "2022 — 2026",
      type: "Education",
      role: "[B.Eng. / B.Sc. / M.Sc.] in [MAJOR]",
      organization: "[PREVIOUS UNIVERSITY]",
      location: "[CITY, COUNTRY]",
      description: "GPA: [X.XX/4.00]. Honors: [SCHOLARSHIP / AWARD / RANKING].",
    },
    {
      period: "2025",
      type: "Research internship",
      role: "[RESEARCH INTERN / ENGINEERING INTERN]",
      organization: "[LAB OR COMPANY]",
      location: "[CITY OR REMOTE]",
      description: "Worked on [PROJECT / RESEARCH TOPIC], advised by [MENTOR]. Add one concrete outcome or metric.",
    },
  ],
} as const;

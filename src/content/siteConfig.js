/**
 * SITE CONFIG — edit this file to change names, links, headline, navigation, registration options.
 * No component code needs to change.
 *
 * Tip: in any headline string, wrap words in *asterisks* to highlight them with the marker effect.
 */
export const siteConfig = {
  // "dark" | "light" | "system" — what first-time visitors see
  defaultTheme: "light",

  club: {
    name: "AI Innovation & Creativity Club",
    shortName: "AI Innovation Club",
    // Short mark shown in the nav next to the logo and in the giant footer wordmark
    wordmark: "AEC",
    tagline: "A student-run AI innovation community",
  },

  college: {
    name: "Asansol Engineering College",
    shortName: "AEC",
    demonym: "AECian",
    department: "Department of Computer Science & Engineering (AI & ML)",
    departmentShort: "CSE (AI & ML)",
    location: "Asansol, West Bengal",
    website: "https://www.aecwb.edu.in/", // e.g. "https://www.aecwb.edu.in"
  },

  // Drop your logo at /public/assets/logo.png (or change this path).
  // If the file is missing, a clean "AEC" monogram is shown instead.
  logo: {
    src: "/assets/logo.png",
    alt: "Asansol Engineering College logo",
    monogram: "AEC",
  },

  // Leave href empty ("") to hide a link. Add as many as you like.
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/asansol_engineering_college/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/school/asansol-engineering-college-322/" },
    { label: "GitHub", href: "" },
    { label: "YouTube", href: "" },
    { label: "WhatsApp Community", href: "" },
  ],
  contactEmail: "abc@gmail.com", // e.g. "aiclub@yourcollege.edu"

  nav: [
    { label: "Home", to: "/" },
    { label: "Challenges", to: "/challenges" },
    { label: "Rules", to: "/rules" },
    { label: "Leaderboard", to: "/leaderboard" },
    { label: "Core Team", to: "/team" },
    { label: "Judges & Mentors", to: "/judges" },
  ],

  hero: {
    // Each entry is one line. *Words in asterisks* get the highlighter.
    headline: ["Make AI useful.", "Own what you build."],
    sub: "Build with AI. Understand every decision.",
    primaryCta: { label: "Register your team", to: "/register" },
    secondaryCta: { label: "Read the rulebook", to: "/rules" },
  },

  // The animated IDEA → AI → CREATION → PRESENTATION loop under the hero
  pipeline: [
    { key: "IDEA", title: "Start human", caption: "Frame the problem. Ask the questions no model can ask for you." },
    { key: "AI", title: "Use any AI", caption: "Research, brainstorm, generate, and then interrogate every output." },
    { key: "CREATION", title: "Build & understand", caption: "Turn it into a prototype, deck or codebase you can explain line by line." },
    { key: "PRESENTATION", title: "Defend it", caption: "Present to judges. Take the questions. Modify it live. Own it." },
  ],

  // Scrolling ribbon under the hero
  ribbon: [
    "Think beyond",
    "Build with intelligence",
    "Present with confidence",
    "Any AI",
    "Every decision understood",
    "Weekly challenges",
    "Placement-ready",
  ],

  philosophy: "AI IS NOT HERE TO REPLACE YOUR THINKING. IT IS HERE TO EXPAND WHAT YOU CAN CREATE.",

  // The highlighted statement (also used on the Rules page). One sentence per line.
  statement: ["USE ANY AI.", "QUESTION ITS OUTPUT.", "UNDERSTAND EVERY DECISION.", "OWN YOUR FINAL WORK."],

  // Final call-to-action band
  finalCta: {
    kicker: "Next challenge is open",
    headline: ["Your team.", "Any AI.", "One stage."],
    button: { label: "Register your team", to: "/register" },
  },

  registration: {
    minTeamSize: 2,
    maxTeamSize: 4, // leader + members
    departments: [
      "CSE (AI & ML)",
      "Computer Science & Engineering",
      "Information Technology",
      "Electronics & Communication",
      "Electrical Engineering",
      "Mechanical Engineering",
      "Civil Engineering",
      "Other",
    ],
    years: ["1st Year", "2nd Year", "3rd Year", "4th Year"],
    // Leave empty to accept any valid email. To insist on college emails, list domains:
    // collegeEmailDomains: ["aec.ac.in"]
    collegeEmailDomains: [],
    collegeEmailHint: "Use your college email address",
    skillOptions: [
      "Programming",
      "Data & ML",
      "Web / App development",
      "UI / UX design",
      "Presentation & public speaking",
      "Research & writing",
      "Product thinking",
      "Leadership & project management",
      "Video / content creation",
    ],
    // Shown on the success screen after a *real* successful submission
    nextSteps: [
      "Keep an eye on your college email for confirmation and challenge details.",
      "Read the rulebook together as a team. Judges will test your understanding.",
      "Start experimenting with the AI tools your team plans to use.",
    ],
  },

  footerNote: "Built by students, for students. AI enhances intelligence; it never replaces understanding.",
};

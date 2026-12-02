/**
 * CHALLENGES — the current weekly challenge, how a week works, and the archive.
 * ALL CHALLENGE TEXT BELOW IS SAMPLE CONTENT. Replace with your real challenges.
 * Dates use ISO format with timezone, e.g. "2026-12-12T15:00:00+05:30" (IST).
 */
export const challengesIntro = {
  label: "Weekly challenges",
  title: "One problem. One *week.* One stage.",
  lede: "Each week the club releases a new challenge. Teams build with AI, then present and defend their solution. (Sample challenge content. Edit in src/content/challenges.js.)",
};

export const weeklyFlow = [
  { step: "01", title: "Problem drops", text: "The challenge, constraints and deliverables are announced." },
  { step: "02", title: "Teams form", text: "Register a team of 2 to 4 and pick your approach." },
  { step: "03", title: "Build with AI", text: "Research, prototype, create. Any AI tool, your decisions." },
  { step: "04", title: "Prepare to defend", text: "Understand every part. Rehearse the hard questions." },
  { step: "05", title: "Present live", text: "Present to the judges and answer their questions." },
  { step: "06", title: "Scores & feedback", text: "Results go up. Feedback helps you improve next week." },
];

export const currentChallenge = {
  isSample: true,
  id: "W-04",
  week: 4,
  status: "Open",
  title: "Campus Pain-Point Solver",
  theme: "Applied AI for everyday problems",
  difficulty: "Intermediate",
  // Used for the live countdown. Past dates show "Presentation day".
  presentationDate: "2026-12-19T15:00:00+05:30",
  venue: "Venue to be announced",
  brief:
    "Pick one real problem that students or staff at AEC face every day, such as canteen queues, timetable clashes, notice-board chaos or lab slot booking. Design an AI-assisted solution, build a working prototype or a convincing demo, and show us why it would actually work.",
  constraints: [
    "Team size: 2 to 4 members",
    "Any AI tools allowed, but disclose them",
    "Must solve a real, specific problem, not a generic one",
    "Presentation limit: 8 minutes + Q&A",
    
  ],
  deliverables: [
    "A presentation (PPT / slides) telling the problem-to-solution story",
    "A prototype, demo, mock-up or working code",
    "A one-page note on your AI tools and workflow",
  ],
  focus: ["Problem selection", "Prototype quality", "Understanding of your own solution", "Clear storytelling"],
  suggestedTools: ["ChatGPT", "Claude", "Gemini", "Cursor", "Canva AI"],
};

export const previousChallenges = [
  {
    id: "W-03",
    week: 3,
    title: "Explain It Like I'm a Recruiter",
    tag: "Communication",
    date: "2026-12-05",
    summary: "Teams turned a technical topic into a 5-minute pitch that a non-technical recruiter could follow.",
    learnings: "The strongest teams cut jargon and led with the problem. The weakest led with the tool.",
    winner: "Demo Team Alpha",
    sample: true,
  },
  {
    id: "W-02",
    week: 2,
    title: "Debug the Hallucination",
    tag: "Critical thinking",
    date: "2026-11-28",
    summary: "Each team received an AI-generated report full of subtle errors, and had to find, prove and fix as many as they could.",
    learnings: "Verification beats speed. Teams who checked sources before slides scored highest.",
    winner: "Demo Team Gamma",
    sample: true,
  },
  {
    id: "W-01",
    week: 1,
    title: "Build a Study Buddy",
    tag: "Prototyping",
    date: "2026-11-21",
    summary: "Create a small AI study assistant for one engineering subject, and explain how you stopped it giving wrong answers.",
    learnings: "Teams who defined the limits of their assistant did far better in Q&A.",
    winner: "Demo Team Delta",
    sample: true,
  },
];

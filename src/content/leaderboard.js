/**
 * LEADERBOARD — CLEARLY MARKED DEMO DATA. Replace with real results after each round.
 *
 * Scores are listed in the same order as the rubric in rules.js:
 *   [understanding(30), originality(20), ai(15), presentation(20), teamwork(15)]
 * Each team's weekly total is the sum of those numbers (max 100). Overall = sum across weeks.
 *
 * To go live: set `isDemo: false` (the demo banner and tags disappear), edit `teams` and `weeks`.
 */
export const leaderboardMeta = {
  isDemo: true,
  label: "Leaderboard",
  title: "Who's *earning* it.",
  lede: "Rankings from the weekly challenges. Scores come from the judging rubric on the Rules page.",
  demoNotice:
    "DEMO DATA. These teams and scores are made up to show how the leaderboard will look. Real results appear here after judging.",
};

export const leaderboardTeams = [
  { id: "t1", name: "Demo Team Alpha", members: 4, tagline: "Placeholder team" },
  { id: "t2", name: "Demo Team Beta", members: 3, tagline: "Placeholder team" },
  { id: "t3", name: "Demo Team Gamma", members: 4, tagline: "Placeholder team" },
  { id: "t4", name: "Demo Team Delta", members: 2, tagline: "Placeholder team" },
  { id: "t5", name: "Demo Team Epsilon", members: 3, tagline: "Placeholder team" },
  { id: "t6", name: "Demo Team Zeta", members: 4, tagline: "Placeholder team" },
  { id: "t7", name: "Demo Team Eta", members: 2, tagline: "Placeholder team" },
];

export const leaderboardWeeks = [
  {
    id: "w1",
    label: "Week 1",
    challenge: "Build a Study Buddy",
    results: [
      { team: "t4", scores: [27, 17, 13, 17, 12] },
      { team: "t1", scores: [25, 16, 12, 18, 13] },
      { team: "t3", scores: [24, 15, 13, 16, 12] },
      { team: "t2", scores: [22, 14, 11, 15, 11] },
      { team: "t5", scores: [20, 14, 10, 14, 11] },
      { team: "t6", scores: [18, 12, 10, 13, 10] },
    ],
  },
  {
    id: "w2",
    label: "Week 2",
    challenge: "Debug the Hallucination",
    results: [
      { team: "t3", scores: [28, 16, 14, 17, 13] },
      { team: "t1", scores: [26, 15, 13, 17, 12] },
      { team: "t2", scores: [25, 15, 12, 16, 12] },
      { team: "t4", scores: [23, 13, 12, 15, 10] },
      { team: "t6", scores: [21, 13, 11, 14, 11] },
      { team: "t5", scores: [19, 12, 10, 13, 10] },
      { team: "t7", scores: [17, 11, 9, 12, 9] },
    ],
  },
  {
    id: "w3",
    label: "Week 3",
    challenge: "Explain It Like I'm a Recruiter",
    results: [
      { team: "t1", scores: [27, 17, 13, 19, 14] },
      { team: "t2", scores: [26, 16, 13, 18, 13] },
      { team: "t6", scores: [24, 15, 12, 17, 13] },
      { team: "t3", scores: [24, 14, 12, 16, 12] },
      { team: "t7", scores: [21, 13, 11, 15, 11] },
      { team: "t5", scores: [20, 13, 10, 14, 10] },
      { team: "t4", scores: [19, 12, 10, 13, 10] },
    ],
  },
];

/**
 * RULES — everything shown on the Rules page. Edit the text; the page rebuilds itself.
 * `icon` names come from lucide-react (see the iconMap in src/components/icons.js).
 */
export const rules = {
  statement: ["USE ANY AI.", "QUESTION ITS OUTPUT.", "UNDERSTAND EVERY DECISION.", "OWN YOUR FINAL WORK."],

  intro:
    "This handbook is short on purpose. The rules protect one idea: AI can do a lot of the work, but you must be able to stand behind all of it.",

  // The headline rules, in order of importance
  glance: [
    { icon: "Users", title: "Teams of 2–4", text: "Every team has between two and four members, including the leader." },
    { icon: "Sparkles", title: "Any AI tool is allowed", text: "Research, PPT creation, coding, brainstorming, problem-solving. Use whatever helps." },
    { icon: "Brain", title: "Understand everything you create", text: "If AI wrote it, you must still be able to explain it." },
    { icon: "Wrench", title: "Modify, explain, debug, improve", text: "Be ready to change AI-generated work on the spot." },
    { icon: "Code", title: "Own your codebase", text: "For coding tasks: know your logic, your structure and your important files." },
    { icon: "CircleX", title: "No blind copy-paste", text: "Submitting AI output you do not understand is unacceptable." },
    { icon: "Eye", title: "Disclose your tools & workflow", text: "Tell us which AI tools you used and how they fit into your process." },
    { icon: "ShieldCheck", title: "Originality & responsible AI", text: "Original thinking, honest credit, and careful, ethical use of AI." },
    { icon: "Gavel", title: "Judges can probe", text: "Expect questions and live modification requests during judging." },
  ],

  // Expandable handbook sections
  sections: [
    {
      id: "teams",
      icon: "Users",
      title: "Teams & participation",
      summary: "Two to four people. One shared responsibility.",
      points: [
        "Teams must have 2 to 4 members, including the team leader.",
        "Every member must be registered and must be present on presentation day.",
        "All members are expected to contribute and to be able to speak about the work.",
        "Any member may be asked a question by the judges, not only the leader.",
      ],
    },
    {
      id: "ai-usage",
      icon: "Sparkles",
      title: "Using AI tools",
      summary: "Any tool is fair game. The thinking must still be yours.",
      points: [
        "You may use any AI tool for research, brainstorming, PPT creation, coding or problem-solving.",
        "Free and paid tools are both fine. Use what you have access to.",
        "AI is an assistant, not an author. Direction, decisions and verification are human responsibilities.",
        "Treat every output as a draft that needs checking: facts, logic, code and sources.",
      ],
    },
    {
      id: "understanding",
      icon: "Brain",
      title: "Understanding is mandatory",
      summary: "If you cannot explain it, you cannot submit it.",
      points: [
        "You must understand everything you create using AI.",
        "You must be able to modify it, explain it, debug it and improve it.",
        "Judges may ask why a decision was made. 'The AI suggested it' is not an answer on its own.",
        "Knowing the limits, risks and trade-offs of your solution counts as understanding.",
      ],
    },
    {
      id: "coding",
      icon: "Code",
      title: "Coding challenges",
      summary: "Know your code, your logic and your important files.",
      points: [
        "Understand your entire codebase: structure, flow and the purpose of every important file.",
        "Be ready to walk through the core logic and explain why it works.",
        "Be ready to fix a bug or make a small change live when a judge asks.",
        "Dependencies and libraries you add should be ones you can justify.",
      ],
    },
    {
      id: "disclosure",
      icon: "Eye",
      title: "Disclosure of AI use",
      summary: "Be open about your tools and your workflow.",
      points: [
        "List the AI tools your team used on the submission and in your presentation.",
        "Briefly describe the important workflows, such as what you used each tool for.",
        "Disclosure is never penalised. Hiding AI use is.",
        "Credit sources, datasets and any external work you built on.",
      ],
    },
    {
      id: "judging",
      icon: "Gavel",
      title: "Judging & live questions",
      summary: "Present, answer, adapt.",
      points: [
        "Teams present their work before a panel of judges.",
        "Judges may ask any team member questions about decisions, design, code or content.",
        "Judges may request a live modification to test how deeply you understand your own work.",
        "Scoring covers understanding, originality, responsible AI use, presentation and teamwork.",
      ],
    },
    {
      id: "originality",
      icon: "ShieldCheck",
      title: "Originality & responsible AI",
      summary: "Create, don't just collect.",
      points: [
        "Work must be genuinely your team's. Do not submit someone else's project as your own.",
        "Be careful with private or personal data in prompts. Avoid sharing sensitive information.",
        "Check outputs for bias, errors and made-up facts or citations before presenting.",
        "Respect the intellectual property of others and credit what you build on.",
      ],
    },
    {
      id: "unacceptable",
      icon: "CircleX",
      title: "What is unacceptable",
      summary: "The single line you should not cross.",
      points: [
        "Blindly copying AI output without understanding it.",
        "Presenting AI-generated work as if you fully understood it when you did not.",
        "Hiding the use of AI tools, or misrepresenting your workflow.",
        "Plagiarising other teams or external projects.",
      ],
    },
  ],

  // Competition-day timeline. Durations are examples; edit to match your format.
  timeline: [
    { time: "Day 0", title: "Challenge drops", text: "The problem statement and constraints are published." },
    { time: "Build window", title: "Team up & build", text: "Plan, research, build with any AI. Keep notes on your workflow for disclosure." },
    { time: "Deadline", title: "Submit & disclose", text: "Submit your deck, prototype or code along with your list of AI tools." },
    { time: "Show day", title: "Present", text: "A short, structured presentation to the judging panel." },
    { time: "Right after", title: "Judge Q&A", text: "Questions for every team member. Expect 'why', 'how' and 'what if'." },
    { time: "If asked", title: "Live modification", text: "A judge may ask you to change, debug or extend something right there." },
    { time: "Results", title: "Scores & feedback", text: "Scores go to the leaderboard. Written feedback helps you improve next week." },
  ],

  // Scoring criteria. `max` values should total 100. The leaderboard uses this too.
  rubric: [
    { id: "understanding", label: "Understanding & ownership", max: 30, text: "Can you explain, modify and defend every part of your work?" },
    { id: "originality", label: "Originality & problem fit", max: 20, text: "Is the idea fresh, and does it truly solve the stated problem?" },
    { id: "ai", label: "Smart & responsible AI use", max: 15, text: "Right tools, clear workflow, verified outputs, honest disclosure." },
    { id: "presentation", label: "Presentation & delivery", max: 20, text: "Structure, clarity, confidence, time management." },
    { id: "teamwork", label: "Teamwork", max: 15, text: "Visible collaboration; every member can speak to the work." },
  ],

  dos: [
    "Write down which AI tools you used and why",
    "Verify facts, code and numbers before you present",
    "Rehearse answering questions from every angle",
    "Share the speaking and the building across the team",
    "Be honest about what the solution cannot do",
  ],
  donts: [
    "Paste AI output you have not read or tested",
    "Say 'the AI did it' when asked why",
    "Hide or downplay the tools you used",
    "Let one person carry the whole project",
    "Submit work you cannot modify on the spot",
  ],

  // Interactive "Understanding check" demo on the Rules page
  scenarios: [
    {
      id: "model",
      judge: "Why did you pick this approach over a simpler one?",
      blind: "ChatGPT suggested it, so we used it.",
      owned:
        "We compared a rule-based baseline with this model. It handled messy input better, but it needs more data. Here is where it fails, and how we would improve it.",
    },
    {
      id: "bug",
      judge: "Change this threshold live. What happens to the results?",
      blind: "Um, we are not sure which file that is in. The AI wrote most of this part.",
      owned:
        "It is in config.py. Raising it reduces false alarms but misses some real cases. Let me change it and run the test so you can see.",
    },
    {
      id: "slide",
      judge: "Where did this statistic on your slide come from?",
      blind: "It was in the AI's answer. We did not check the source.",
      owned:
        "We found the original report, cross-checked the number, and cited it on the slide. The AI helped us find it, we confirmed it.",
    },
  ],
};

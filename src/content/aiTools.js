/**
 * AI TOOLS — the tools showcase on the landing page and the options in the registration form.
 * Add, remove or reorder freely. `mono` is the two-letter mark shown in the list.
 * Any AI tool is allowed in the competition; this list is a showcase, not a restriction.
 */
export const aiToolsIntro = {
  label: "The toolbox",
  title: "Any AI. *Your* decisions.",
  lede: "Use whatever helps you think, build and present better. Here are some tools our teams reach for. This list is a starting point, not a limit.",
};

export const aiTools = [
  { id: "chatgpt", name: "ChatGPT", maker: "OpenAI", category: "Reasoning & drafting", mono: "Ch", url: "https://chatgpt.com", use: "Brainstorm ideas, structure arguments, explain concepts, draft and debug code." },
  { id: "claude", name: "Claude", maker: "Anthropic", category: "Writing, analysis & code", mono: "Cl", url: "https://claude.ai", use: "Long-document analysis, careful writing, code generation and thoughtful review." },
  { id: "gemini", name: "Gemini", maker: "Google", category: "Multimodal & research", mono: "Ge", url: "https://gemini.google.com", use: "Work across text, images and documents; quick research and summaries." },
  { id: "cursor", name: "Cursor", maker: "Anysphere", category: "AI code editor", mono: "Cu", url: "https://cursor.com", use: "Build and refactor projects with an AI-native editor. Understand every diff you accept." },
  { id: "copilot", name: "GitHub Copilot", maker: "GitHub", category: "Coding assistant", mono: "Co", url: "https://github.com/features/copilot", use: "In-editor suggestions, chat and tests. Great for speed, dangerous without review." },
  { id: "canva", name: "Canva AI", maker: "Canva", category: "Design & presentations", mono: "Ca", url: "https://www.canva.com", use: "Turn ideas into clean slides, posters and visuals quickly." },
  { id: "perplexity", name: "Perplexity", maker: "Perplexity AI", category: "Cited research", mono: "Pe", url: "https://www.perplexity.ai", use: "Research with sources you can open and verify yourself." },
  { id: "notebooklm", name: "NotebookLM", maker: "Google", category: "Source-grounded notes", mono: "Nb", url: "https://notebooklm.google.com", use: "Upload your sources and ask questions grounded in them." },
  { id: "gamma", name: "Gamma", maker: "Gamma", category: "AI slide decks", mono: "Ga", url: "https://gamma.app", use: "Generate a first-draft deck, then rewrite it until it is truly yours." },
  { id: "v0", name: "v0", maker: "Vercel", category: "UI generation", mono: "v0", url: "https://v0.dev", use: "Prototype interfaces from a prompt and study the code it produces." },
];

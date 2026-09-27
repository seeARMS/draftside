export const defaultSiteUrl = "https://draftside.ai";
export const siteName = "Draftside";
export const authorName = "Colin Armstrong";
export const xHandle = "@colinarms";
export const title = "Draftside — Open Source, Offline AI Writing Editor";
export const description =
  "Draftside is an open source writing editor that runs 100% offline. Chrome's built-in Gemini Nano powers inline completions, rewrites, alternate phrasing, and draft classification — all on your device, without a model backend.";
export const examplePrompt = "finish the next sentence";
export const ogImagePath = "/og/home.png";
export const ogImageAlt =
  "Draftside homepage for private offline writing with local AI assistance.";
export const ogHeadline = "Draftside\nPrivate AI writing.";
export const repoUrl = "https://github.com/seeARMS/draftside";
export const editorDescription =
  "A private offline writing editor powered by TipTap and Chrome built-in Gemini Nano.";

// The landing page's copy, which the page (index.astro) and its Markdown
// version (index.md.ts) both read.
export const tagline = "Open source · 100% offline · Local AI";
export const intro =
  "An open source writing editor that runs entirely in your browser. Chrome's built-in Gemini Nano powers inline completions, rewrites, alternate phrasing, translation, and draft classification — all on your device.";
export const heroNote = "No account. No API key. No backend AI. 100% free & open source.";
export const whyLabel = "Why it exists";
export const whyHeading = "AI help that stays beside the draft, not above it.";
// In page order: index.astro pairs each one with its icon.
export const reasons = [
  {
    title: "100% offline. Always.",
    text: "Drafts live in your browser's storage. Install Draftside as a PWA and keep writing on a plane, in a tunnel, or anywhere there's no network.",
  },
  {
    title: "On-device Gemini Nano",
    text: "Chrome runs the model on your machine. No API keys, no rate limits, no backend model calls. Your draft never leaves the tab.",
  },
  {
    title: "An assistant, not just autocomplete",
    text: "Chat with the draft, translate selections to another language, transcribe a voice note, or ask the local model to read what you've written and name its form, intent, stance, and friction. Every pass runs in the tab.",
  },
  {
    title: "Suggestions, not interruptions",
    text: "Pause briefly and Draftside offers a faint continuation. Highlight a phrase to swap in alternate wording. Tab to accept, keep typing to ignore.",
  },
  {
    title: "A vault, sealed to your passkey",
    text: "Move sensitive drafts into a Private Vault encrypted on this device. Touch ID, Windows Hello, or a hardware key unlocks them. There's no password to phish, no key on a server, and a one-time recovery code in case you lose the device.",
  },
];
export const closingHeading = "Open a blank page with a useful edge.";
export const closingText =
  "Draftside is built for notes, essays, posts, and any draft that benefits from a second pass without leaving the writing flow. Open source, no account, runs in your browser. Open it and start typing.";

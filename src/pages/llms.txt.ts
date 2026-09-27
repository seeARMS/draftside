// llms.txt (llmstxt.org): what Draftside is, in brief, for agents, with links
// to the Markdown version of each page and to the source. The privacy facts
// follow the README's "Privacy model"; keep them in step.

import type { APIRoute } from "astro";
import { authorName, defaultSiteUrl, description, repoUrl, siteName } from "../site-meta.js";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site?.toString().replace(/\/$/, "") ?? defaultSiteUrl;
  const rawRepoUrl = `https://raw.githubusercontent.com${new URL(repoUrl).pathname}/main`;
  const text = [
    `# ${siteName}`,
    `> ${description}`,
    `Draftside is a writing editor that runs in the browser, at ${siteUrl}/write/. Its AI features (inline completions you accept with Tab, rewrites, alternate phrasing, translation, chat about the draft, voice transcription and draft classification) run on the device through Chrome's built-in AI APIs and Gemini Nano. There's no account, API key or server-side model. It installs as a progressive web app and works offline once loaded.`,
    [
      "Requirements:",
      "",
      "- The editor and saved drafts work in any modern browser.",
      "- The AI features need Chrome, or another Chromium browser such as Edge, with the built-in AI APIs available. The first AI session can trigger a one-time Gemini Nano download of about 1–2 GB.",
    ].join("\n"),
    [
      "Privacy:",
      "",
      "- Drafts stay in the browser's IndexedDB on the device and aren't uploaded.",
      "- AI prompts and responses go to Chrome's built-in AI APIs and run on the device.",
      "- An optional Private Vault encrypts drafts with AES-GCM, under a key wrapped with a passkey (WebAuthn PRF) plus a one-time recovery key.",
      `- The landing page (${siteUrl}/) loads Google Analytics. The editor (${siteUrl}/write/) doesn't.`,
    ].join("\n"),
    `Draftside is free and open source under the MIT license. It's made by ${authorName} (https://armstr.ng).`,
    "Each page on this site has a Markdown version at its address plus `.md`: `/index.md` for the home page and `/write.md` for the editor. A page's own address also serves that Markdown to requests whose Accept header prefers `text/markdown`.",
    "## Docs",
    [
      `- [Draftside home page](${siteUrl}/index.md): what Draftside does, in Markdown`,
      `- [Draftside editor](${siteUrl}/write.md): what the editor page is and what it needs`,
      `- [GitHub repository](${repoUrl}): source code and issues`,
      `- [README](${rawRepoUrl}/README.md): features, requirements, privacy model and development`,
    ].join("\n"),
    "## Optional",
    [
      `- [Security policy](${rawRepoUrl}/SECURITY.md): how to report a vulnerability`,
      `- [${authorName}](https://armstr.ng): who made Draftside`,
    ].join("\n"),
  ].join("\n\n");
  return new Response(`${text}\n`, { headers: { "content-type": "text/plain; charset=utf-8" } });
};

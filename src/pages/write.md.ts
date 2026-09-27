// The editor page in Markdown, for agents. The page is a JavaScript app with
// no copy of its own, so this says what it is, where to open it and what it
// needs (facts from the README). src/worker.ts serves it here and at /write/
// when a request's Accept header prefers text/markdown.

import type { APIRoute } from "astro";
import { defaultSiteUrl, editorDescription, siteName } from "../site-meta.js";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site?.toString().replace(/\/$/, "") ?? defaultSiteUrl;
  const pageUrl = `${siteUrl}/write/`;
  const frontMatter = [
    "---",
    `title: ${JSON.stringify(siteName)}`,
    `description: ${JSON.stringify(editorDescription)}`,
    `url: ${JSON.stringify(pageUrl)}`,
    "---",
  ].join("\n");
  const markdown = [
    frontMatter,
    `# ${siteName} editor`,
    `This page is the ${siteName} editor, a writing app that runs in the browser. It has no text of its own; open ${pageUrl} in a browser to start writing.`,
    [
      "- No account or API key. Drafts are saved in the browser's IndexedDB on this device and aren't uploaded.",
      "- The editor and saved drafts work in any modern browser. The AI features (inline completions, rewrites, alternate phrasing, translation, chat, transcription and draft classification) need Chrome's built-in AI with Gemini Nano, in Chrome or another Chromium browser such as Edge. The first AI session can trigger a one-time model download of about 1–2 GB; after that, the AI runs on the device.",
      "- It installs as a progressive web app and works offline once it has loaded.",
      "- This page doesn't load Google Analytics.",
    ].join("\n"),
    `What ${siteName} is and does: [the home page, in Markdown](${siteUrl}/index.md).`,
  ].join("\n\n");
  return new Response(`${markdown}\n`, { headers: { "content-type": "text/markdown; charset=utf-8" } });
};

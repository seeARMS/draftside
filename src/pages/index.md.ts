// The landing page in Markdown, for agents: the page's copy, facts and links,
// without the nav, demo, icons or footer. src/worker.ts serves it here and at
// / when a request's Accept header prefers text/markdown.

import type { APIRoute } from "astro";
import {
  authorName,
  closingHeading,
  closingText,
  defaultSiteUrl,
  description,
  heroNote,
  intro,
  reasons,
  repoUrl,
  siteName,
  tagline,
  title,
  whyHeading,
  whyLabel,
} from "../site-meta.js";

export const prerender = true;

export const GET: APIRoute = ({ site }) => {
  const siteUrl = site?.toString().replace(/\/$/, "") ?? defaultSiteUrl;
  // The page links to /write, which Cloudflare redirects to /write/.
  const editorUrl = `${siteUrl}/write/`;
  const frontMatter = [
    "---",
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `url: ${JSON.stringify(`${siteUrl}/`)}`,
    "---",
  ].join("\n");
  const markdown = [
    frontMatter,
    tagline,
    `# ${siteName}`,
    intro,
    // The page's buttons, whose labels index.astro spells out too.
    [`- [Start writing](${editorUrl})`, `- [View on GitHub](${repoUrl})`].join("\n"),
    heroNote,
    whyLabel,
    `## ${whyHeading}`,
    ...reasons.map((reason) => `### ${reason.title}\n\n${reason.text}`),
    `## ${closingHeading}`,
    closingText,
    `[Start writing](${editorUrl})`,
    `Made by [${authorName}](https://armstr.ng).`,
  ].join("\n\n");
  return new Response(`${markdown}\n`, { headers: { "content-type": "text/markdown; charset=utf-8" } });
};

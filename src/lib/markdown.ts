// Markdown to HTML that renders the same on the server and in the browser.
// Raw HTML in an article is shown as text, and only ordinary link types work,
// so no separate sanitizer (which crashed server rendering) is needed.
import { Marked } from "marked";

const escape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const SAFE_URL = /^(https?:|mailto:|tel:|\/|#)/i;

const md = new Marked({
  gfm: true,
  breaks: true,
  renderer: { html: ({ text }) => escape(text) },
  walkTokens(token) {
    if ((token.type === "link" || token.type === "image") && !SAFE_URL.test(token.href)) token.href = "#";
  },
});

export function renderMarkdown(source: string): string {
  return md.parse(source ?? "", { async: false }) as string;
}

import { Marked } from "marked";
import { SITE } from "../i18n";

/**
 * An article is Markdown with a few blocks of its own, each on lines of their
 * own:
 *   [[calculator]]                      the missed appointments calculator
 *   [[sms Title]] ... [[/sms]]          an SMS to copy, with its length
 *   [[text Title]] ... [[/text]]        any other text to copy
 *   [[checklist Title]] ... [[/checklist]]  one item per line, printable
 */
export type Block =
  | { kind: "html"; html: string }
  | { kind: "calculator" }
  | { kind: "copy"; title: string; text: string; sms: boolean }
  | { kind: "checklist"; title: string; items: string[] };

const attr = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");

// Links to other sites open in a new tab, so the reader keeps the article.
const md = new Marked({
  gfm: true,
  renderer: {
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href) && !href.startsWith(SITE);
      return `<a href="${attr(href)}"${title ? ` title="${attr(title)}"` : ""}${
        external ? ' target="_blank" rel="noopener noreferrer"' : ""
      }>${text}</a>`;
    },
  },
});

const CALCULATOR = /^\[\[calculator\]\]$/;
const OPEN = /^\[\[(sms|text|checklist) (.+)\]\]$/;
const CLOSE = /^\[\[\/(sms|text|checklist)\]\]$/;

// A wide table scrolls sideways inside its own box on a phone, not the page.
const wrapTables = (html: string) =>
  html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");

/** The article as HTML pieces with the interactive parts between them. */
export function blocks(body: string): Block[] {
  const out: Block[] = [];
  let chunk: string[] = [];
  let open: { kind: string; title: string; lines: string[] } | null = null;

  const flush = () => {
    const text = chunk.join("\n").trim();
    if (text) out.push({ kind: "html", html: wrapTables(md.parse(text) as string) });
    chunk = [];
  };

  for (const raw of body.split("\n")) {
    const line = raw.trim();
    if (open) {
      const end = line.match(CLOSE);
      if (end && end[1] === open.kind) {
        const lines = open.lines.join("\n").trim().split("\n");
        if (open.kind === "checklist") {
          out.push({ kind: "checklist", title: open.title, items: lines.map((l) => l.trim()).filter(Boolean) });
        } else {
          out.push({ kind: "copy", title: open.title, text: lines.map((l) => l.trim()).join("\n"), sms: open.kind === "sms" });
        }
        open = null;
      } else {
        open.lines.push(raw);
      }
      continue;
    }
    const start = line.match(OPEN);
    if (start) {
      flush();
      open = { kind: start[1], title: start[2].trim(), lines: [] };
    } else if (CALCULATOR.test(line)) {
      flush();
      out.push({ kind: "calculator" });
    } else {
      chunk.push(raw);
    }
  }
  if (open) throw new Error(`blog: [[${open.kind} ${open.title}]] is never closed`);
  flush();
  return out;
}

/** Plain text of a Markdown body, for the reading time. */
export function plainText(body: string): string {
  return body
    .replace(/\[\[\/?[a-z]+[^\]]*\]\]/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#*_>|`-]/g, " ");
}

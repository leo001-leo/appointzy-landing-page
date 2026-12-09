import { useRef, useState } from "react";
import { ui } from "./ui";

/** A text the reader can copy and use today: a reminder, a rule, a call. */
export function CopyText({ title, text, sms }: { title: string; text: string; sms: boolean }) {
  const [copied, setCopied] = useState(false);
  const body = useRef<HTMLParagraphElement>(null);

  const done = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  // The in-app browsers of Instagram and Facebook, where ad visitors land,
  // may refuse the clipboard API. Then the older copy command is tried, and
  // failing that the text is selected so the reader can copy it by hand.
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      done();
      return;
    } catch {
      // fall through
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    if (ok) {
      done();
    } else if (body.current) {
      const range = document.createRange();
      range.selectNodeContents(body.current);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  };

  return (
    <figure className="my-8 overflow-hidden rounded-2xl border border-border bg-white">
      <figcaption className="flex items-center justify-between gap-3 border-b border-border bg-muted px-5 py-2.5">
        <span className="text-sm font-semibold">{title}</span>
        <button
          type="button"
          onClick={copy}
          className="no-print shrink-0 cursor-pointer rounded-lg border border-border bg-white px-3 py-1 text-xs font-semibold text-foreground transition-colors hover:bg-secondary"
        >
          {copied ? ui.copied : ui.copy}
        </button>
      </figcaption>
      <p ref={body} className="whitespace-pre-line px-5 py-4 text-[1.0625rem] leading-relaxed">
        {text}
      </p>
      {sms && <p className="px-5 pb-4 text-xs text-muted-foreground">{ui.smsLength(text.length)}</p>}
    </figure>
  );
}

/**
 * A list to take into a demo. Printing copies the list on its own outside the
 * page, so the printout holds only the list.
 */
export function Checklist({ title, items }: { title: string; items: string[] }) {
  const ref = useRef<HTMLElement>(null);

  const print = () => {
    if (!ref.current) return;
    const root = document.documentElement;
    const copy = ref.current.cloneNode(true) as HTMLElement;
    copy.classList.add("print-copy");
    document.body.appendChild(copy);
    root.classList.add("print-checklist");
    const done = () => {
      copy.remove();
      root.classList.remove("print-checklist");
      window.removeEventListener("afterprint", done);
    };
    window.addEventListener("afterprint", done);
    window.print();
  };

  return (
    <section ref={ref} className="checklist my-10 rounded-2xl border border-[#fed7aa] bg-secondary p-5 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">{title}</h3>
        <button
          type="button"
          onClick={print}
          className="no-print cursor-pointer rounded-lg bg-foreground px-3.5 py-1.5 text-xs font-semibold text-background transition-colors hover:bg-foreground/85"
        >
          {ui.print}
        </button>
      </div>
      <ol className="mt-4 space-y-2.5">
        {items.map((item, i) => (
          <li key={item} className="flex gap-3 leading-snug">
            <span aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 rounded border-2 border-foreground/40 bg-white" />
            <span>
              {i + 1}. {item}
            </span>
          </li>
        ))}
      </ol>
      <p className="print-only mt-5 text-xs text-muted-foreground">{ui.printFooter}</p>
    </section>
  );
}

import type { ReactNode } from "react";

// Minimal chat markdown: # headings, --- rules, "* " / "- " bullets (indent = nesting),
// numbered items ("1. ") each on their own line, **bold** and *italic*.
function renderInline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }

    return part;
  });
}

export default function FormattedText({ text }: { text: string }) {
  const spaced = text.replace(/(\S)\s+(?=\d+\.\s)/g, "$1\n");

  return (
    <>
      {spaced.split("\n").map((line, i) => {
        const trimmed = line.trim();

        if (!trimmed) {
          return <div key={i} className="h-3" />;
        }

        if (/^([-*_])\1{2,}$/.test(trimmed)) {
          return <hr key={i} className="my-2 border-current opacity-20" />;
        }

        const heading = trimmed.match(/^#{1,6}\s+(.*)$/);

        if (heading) {
          return (
            <div key={i} className="mt-1 font-bold">
              {renderInline(heading[1].replace(/\*\*/g, ""))}
            </div>
          );
        }

        const bullet = line.match(/^(\s*)[*-]\s+(.*)$/);

        if (bullet) {
          const level = Math.min(Math.floor(bullet[1].length / 2), 4);

          return (
            <div
              key={i}
              className="flex gap-2"
              style={{ paddingLeft: `${level * 1}rem` }}
            >
              <span aria-hidden>•</span>
              <span>{renderInline(bullet[2])}</span>
            </div>
          );
        }

        return <div key={i}>{renderInline(trimmed)}</div>;
      })}
    </>
  );
}

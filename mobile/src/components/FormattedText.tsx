import { Text } from "react-native";

// Minimal chat markdown: # headings, --- rules, "* " / "- " bullets (indent = nesting),
// numbered items ("1. ") each on their own line, **bold** and *italic*.
// Mirrors components/chat/FormattedText.tsx on the web. Renders nested <Text>, so it must be
// placed inside a parent <Text> that carries the base styling.
function renderInline(text: string, keyPrefix: string) {
  return text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g).map((part, i) => {
    const key = `${keyPrefix}-${i}`;

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <Text key={key} className="font-bold">
          {part.slice(2, -2)}
        </Text>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return (
        <Text key={key} className="italic">
          {part.slice(1, -1)}
        </Text>
      );
    }

    return part;
  });
}

export function FormattedText({ text }: { text: string }) {
  const lines = text.replace(/(\S)\s+(?=\d+\.\s)/g, "$1\n").split("\n");

  return (
    <>
      {lines.map((line, i) => {
        const trimmed = line.trim();
        const separator = i < lines.length - 1 ? "\n" : "";
        const key = `line-${i}`;

        if (!trimmed) {
          return separator;
        }

        if (/^([-*_])\1{2,}$/.test(trimmed)) {
          return `────────${separator}`;
        }

        const heading = trimmed.match(/^#{1,6}\s+(.*)$/);

        if (heading) {
          return (
            <Text key={key} className="font-bold">
              {heading[1].replace(/\*\*/g, "")}
              {separator}
            </Text>
          );
        }

        const bullet = line.match(/^(\s*)[*-]\s+(.*)$/);

        if (bullet) {
          const indent = "    ".repeat(Math.min(Math.floor(bullet[1].length / 2), 4));

          return (
            <Text key={key}>
              {indent}• {renderInline(bullet[2], key)}
              {separator}
            </Text>
          );
        }

        return (
          <Text key={key}>
            {renderInline(trimmed, key)}
            {separator}
          </Text>
        );
      })}
    </>
  );
}

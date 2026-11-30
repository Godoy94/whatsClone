import { splitHighlight } from "../lib/text.ts";

type HighlightProps = {
  text: string;
  query: string;
};

export function Highlight({ text, query }: HighlightProps) {
  const parts = splitHighlight(text, query);
  return parts.map((part, index) =>
    part.match ? (
      <mark key={`${index}-${part.text}`} className="rounded-sm">
        {part.text}
      </mark>
    ) : (
      <span key={`${index}-${part.text}`}>{part.text}</span>
    ),
  );
}

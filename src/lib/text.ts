const AVATAR_COLORS = [
  "#0f766e",
  "#1d4ed8",
  "#7c2d12",
  "#6d28d9",
  "#9f1239",
  "#155e75",
  "#3f6212",
  "#1e3a8a",
] as const;

const SENDER_COLORS = ["#0f766e", "#1d4ed8", "#9f1239", "#7c2d12", "#6d28d9"] as const;

export function normalize(value: string): string {
  return value.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("pt-BR");
}

const NAME_PARTICLES = new Set(["da", "de", "do", "das", "dos", "e"]);

export function initialsFrom(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  const words = parts.filter(
    (part, index) => index === 0 || !NAME_PARTICLES.has(part.toLocaleLowerCase("pt-BR")),
  );
  const first = words[0];
  if (!first) return "?";
  const second = words[1];
  const letters = second ? `${first[0] ?? ""}${second[0] ?? ""}` : first.slice(0, 2);
  return letters.toLocaleUpperCase("pt-BR");
}

export function colorForName(name: string, palette: readonly string[] = AVATAR_COLORS): string {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return palette[hash % palette.length] ?? AVATAR_COLORS[0];
}

export function senderColor(name: string): string {
  return colorForName(name, SENDER_COLORS);
}

function fold(value: string): { folded: string; map: number[] } {
  let folded = "";
  const map: number[] = [];

  for (let index = 0; index < value.length; index += 1) {
    const char = value[index] ?? "";
    const base = char.normalize("NFD").replace(/\p{M}/gu, "").toLocaleLowerCase("pt-BR");
    for (const piece of base) {
      folded += piece;
      map.push(index);
    }
  }

  return { folded, map };
}

export function splitHighlight(
  text: string,
  query: string,
): { text: string; match: boolean }[] {
  const needle = normalize(query.trim());
  if (!needle) return [{ text, match: false }];

  const { folded, map } = fold(text);
  const parts: { text: string; match: boolean }[] = [];
  let cursor = 0;
  let searchFrom = 0;

  while (searchFrom < folded.length) {
    const found = folded.indexOf(needle, searchFrom);
    if (found === -1) {
      parts.push({ text: text.slice(cursor), match: false });
      break;
    }

    const start = map[found] ?? cursor;
    const last = map[found + needle.length - 1] ?? start;
    const end = last + 1;
    if (start > cursor) parts.push({ text: text.slice(cursor, start), match: false });
    if (end > start) parts.push({ text: text.slice(start, end), match: true });
    cursor = Math.max(end, cursor);
    searchFrom = found + needle.length;
  }

  return parts.length > 0 ? parts : [{ text, match: false }];
}

import type { Chat } from "../types.ts";
import { normalize } from "./text.ts";

export function lastTimestamp(chat: Chat): number {
  const last = chat.messages.at(-1);
  if (!last) return 0;
  const time = Date.parse(last.sentAt);
  return Number.isNaN(time) ? 0 : time;
}

export function previewOf(chat: Chat): string {
  const last = chat.messages.at(-1);
  if (!last) return "Nenhuma mensagem ainda";
  const text = last.text.replace(/\s+/g, " ").trim();
  if (last.author === "me") return `Você: ${text}`;
  if (chat.isGroup && last.sender) return `${last.sender}: ${text}`;
  return text;
}

export function filterChats(chats: Chat[], query: string): Chat[] {
  const q = normalize(query.trim());
  if (!q) return chats;

  return chats.filter((chat) => {
    if (normalize(chat.name).includes(q)) return true;
    return chat.messages.some((message) => {
      if (normalize(message.text).includes(q)) return true;
      return message.sender ? normalize(message.sender).includes(q) : false;
    });
  });
}

export function matchKind(chat: Chat, query: string): "name" | "preview" | "older" | "none" {
  const q = normalize(query.trim());
  if (!q) return "none";
  if (normalize(chat.name).includes(q)) return "name";
  if (normalize(previewOf(chat)).includes(q)) return "preview";
  return "older";
}

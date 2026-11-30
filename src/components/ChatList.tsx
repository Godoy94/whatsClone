import type { RefObject } from "react";
import type { Chat } from "../types.ts";
import { matchKind, previewOf } from "../lib/chats.ts";
import { formatChatListTime } from "../lib/time.ts";
import { Avatar } from "./Avatar.tsx";
import { Highlight } from "./Highlight.tsx";

type ChatListProps = {
  chats: Chat[];
  allCount: number;
  query: string;
  selectedId: string | null;
  onOpen: (id: string, via: "pointer" | "keyboard") => void;
  buttonRefs: RefObject<Map<string, HTMLButtonElement>>;
  now: Date;
};

export function ChatList({
  chats,
  allCount,
  query,
  selectedId,
  onOpen,
  buttonRefs,
  now,
}: ChatListProps) {

  if (chats.length === 0) {
    return (
      <p className="px-6 py-12 text-center text-sm leading-6 text-wa-muted">
        {allCount === 0
          ? "Nenhuma conversa por aqui."
          : `Nenhuma conversa encontrada para “${query.trim()}”.`}
      </p>
    );
  }

  function move(currentId: string, key: string) {
    const ids = chats.map((chat) => chat.id);
    const index = ids.indexOf(currentId);
    if (key === "Home") return ids[0];
    if (key === "End") return ids[ids.length - 1];
    if (key === "ArrowDown") return ids[Math.min(ids.length - 1, index + 1)];
    if (key === "ArrowUp") return ids[Math.max(0, index - 1)];
    return undefined;
  }

  return (
    <ul aria-label="Conversas" className="min-h-0 flex-1 overflow-y-auto scroll-thin">
      {chats.map((chat) => {
        const selected = chat.id === selectedId;
        const preview = previewOf(chat);
        const last = chat.messages.at(-1);
        const kind = matchKind(chat, query);
        const unread = chat.unread > 0;

        return (
          <li key={chat.id}>
            <button
              type="button"
              ref={(node) => {
                if (node) buttonRefs.current.set(chat.id, node);
                else buttonRefs.current.delete(chat.id);
              }}
              aria-current={selected ? "true" : undefined}
              className={`flex w-full cursor-pointer items-center gap-3 px-3 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-wa-teal ${
                selected ? "bg-wa-active" : "hover:bg-wa-hover"
              }`}
              onClick={() => onOpen(chat.id, "pointer")}
              onKeyDown={(event) => {
                const nextId = move(chat.id, event.key);
                if (!nextId || nextId === chat.id) return;
                event.preventDefault();
                const mobile = window.matchMedia("(max-width: 767px)").matches;
                if (mobile) {
                  buttonRefs.current.get(nextId)?.focus();
                  return;
                }
                onOpen(nextId, "keyboard");
                buttonRefs.current.get(nextId)?.focus();
              }}
            >
              <Avatar initials={chat.initials} color={chat.color} />
              <span className="flex min-h-[72px] min-w-0 flex-1 flex-col justify-center border-b border-wa-border py-2 pr-1">
                <span className="flex items-baseline justify-between gap-3">
                  <span className={`truncate text-[17px] ${unread ? "font-semibold" : ""}`}>
                    <Highlight text={chat.name} query={query} />
                  </span>
                  {last ? (
                    <time
                      dateTime={last.sentAt}
                      className={`shrink-0 text-xs ${unread ? "font-medium text-wa-teal-dark" : "text-wa-muted"}`}
                    >
                      {formatChatListTime(last.sentAt, now)}
                    </time>
                  ) : null}
                </span>
                <span className="mt-0.5 flex items-center justify-between gap-3">
                  <span className="min-w-0 flex-1">
                    <span className={`block truncate text-sm ${unread ? "font-medium text-wa-ink" : "text-wa-muted"}`}>
                      <Highlight text={preview} query={query} />
                    </span>
                    {kind === "older" ? (
                      <span className="block truncate text-xs font-medium text-wa-teal-dark">
                        Mensagem encontrada
                      </span>
                    ) : null}
                  </span>
                  {unread ? (
                    <span className="grid h-5 min-w-5 shrink-0 place-items-center rounded-full bg-wa-teal-dark px-1.5 text-xs font-semibold text-white">
                      {chat.unread > 99 ? "99+" : chat.unread}
                      <span className="sr-only"> não {chat.unread === 1 ? "lida" : "lidas"}</span>
                    </span>
                  ) : null}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

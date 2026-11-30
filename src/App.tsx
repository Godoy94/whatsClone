import { useEffect, useRef, useState } from "react";
import { initialChats } from "./data/chats.ts";
import { lastTimestamp } from "./lib/chats.ts";
import { colorForName, initialsFrom } from "./lib/text.ts";
import type { Chat, FocusMode, Message, OpenVia } from "./types.ts";
import { AboutDialog } from "./components/AboutDialog.tsx";
import { Conversation } from "./components/Conversation.tsx";
import { Sidebar } from "./components/Sidebar.tsx";

function focusFor(via: OpenVia): FocusMode {
  const mobile = window.matchMedia("(max-width: 767px)").matches;
  if (mobile) return "back";
  if (via === "keyboard") return "list";
  return "composer";
}

export default function App() {
  const [chats, setChats] = useState<Chat[]>(initialChats);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [focusMode, setFocusMode] = useState<FocusMode>("list");
  const [status, setStatus] = useState("");
  const [now] = useState(() => new Date());
  const buttonRefs = useRef(new Map<string, HTMLButtonElement>());
  const aboutRef = useRef<HTMLDialogElement>(null);
  const previousSelected = useRef<string | null>(null);

  const selected = chats.find((chat) => chat.id === selectedId) ?? null;
  const unreadTotal = chats.reduce((sum, chat) => sum + chat.unread, 0);

  useEffect(() => {
    const prefix = unreadTotal > 0 ? `(${unreadTotal}) ` : "";
    document.title = selected ? `${prefix}${selected.name} — Whats Clone` : `${prefix}Whats Clone`;
  }, [selected, unreadTotal]);

  useEffect(() => {
    const previous = previousSelected.current;
    if (previous && !selectedId) buttonRefs.current.get(previous)?.focus();
    previousSelected.current = selectedId;
  }, [selectedId]);

  function openChat(id: string, via: OpenVia) {
    setFocusMode(focusFor(via));
    setSelectedId(id);
    setChats((current) =>
      current.map((chat) => (chat.id === id && chat.unread > 0 ? { ...chat, unread: 0 } : chat)),
    );
  }

  function createChat(name: string) {
    const chat: Chat = {
      id: crypto.randomUUID(),
      name,
      initials: initialsFrom(name),
      color: colorForName(name),
      unread: 0,
      messages: [],
    };
    setChats((current) => [chat, ...current]);
    setSelectedId(chat.id);
    setFocusMode(focusFor("create"));
    setStatus(`Conversa com ${name} criada.`);
  }

  function sendMessage(chatId: string, text: string) {
    const name = chats.find((chat) => chat.id === chatId)?.name ?? "a conversa";
    const message: Message = {
      id: crypto.randomUUID(),
      author: "me",
      text,
      sentAt: new Date().toISOString(),
    };

    setChats((current) => {
      if (!current.some((chat) => chat.id === chatId)) return current;
      return current
        .map((chat) =>
          chat.id === chatId ? { ...chat, unread: 0, messages: [...chat.messages, message] } : chat,
        )
        .toSorted((a, b) => lastTimestamp(b) - lastTimestamp(a));
    });
    setStatus(`Mensagem enviada para ${name}: ${text}`);
  }

  return (
    <div className="relative h-dvh overflow-hidden bg-wa-canvas text-wa-ink">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow"
      >
        Pular para o conteúdo
      </a>
      <h1 className="sr-only">Whats Clone, demonstração do layout do WhatsApp Web</h1>
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden h-[127px] bg-wa-teal md:block" aria-hidden="true" />
      <p className="sr-only" role="status">
        {status}
      </p>
      <AboutDialog dialogRef={aboutRef} />

      <div
        id="conteudo"
        className="relative flex h-dvh w-full overflow-hidden bg-white md:absolute md:top-[19px] md:left-1/2 md:h-[calc(100dvh-38px)] md:w-[calc(100%-38px)] md:max-w-[1600px] md:-translate-x-1/2 md:shadow-[0_1px_1px_rgba(0,0,0,0.06),0_2px_5px_rgba(0,0,0,0.2)]"
      >
        <Sidebar
          chats={chats}
          selectedId={selectedId}
          hiddenOnMobile={Boolean(selected)}
          onOpen={openChat}
          onCreate={createChat}
          onAbout={() => aboutRef.current?.showModal()}
          buttonRefs={buttonRefs}
          now={now}
        />
        <Conversation
          key={selected?.id ?? "nenhuma"}
          chat={selected}
          focusMode={focusMode}
          onBack={() => setSelectedId(null)}
          onSend={sendMessage}
          onAbout={() => aboutRef.current?.showModal()}
          now={now}
        />
      </div>
    </div>
  );
}

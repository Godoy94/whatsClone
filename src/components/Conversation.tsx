import { useEffect, useId, useRef, useState } from "react";
import type { Chat, FocusMode, Message } from "../types.ts";
import { normalize, senderColor } from "../lib/text.ts";
import { dayKey, formatDayLabel, formatLastSeen, formatMessageTime } from "../lib/time.ts";
import { Avatar } from "./Avatar.tsx";
import { BackIcon, ChatIcon, ChecksIcon, IconButton, MenuIcon, SearchIcon } from "./icons.tsx";
import { Composer } from "./Composer.tsx";

type ConversationProps = {
  chat: Chat | null;
  focusMode: FocusMode;
  onBack: () => void;
  onSend: (chatId: string, text: string) => void;
  onAbout: () => void;
  now: Date;
};

function lastSeen(chat: Chat, now: Date): string {
  if (chat.isGroup) return "grupo de demonstração";
  const incoming = chat.messages.findLast((message) => message.author === "them");
  if (!incoming) return "conversa iniciada agora";
  return `visto por último ${formatLastSeen(incoming.sentAt, now)}`;
}

function MessageBubble({
  message,
  isGroup,
  grouped,
}: {
  message: Message;
  isGroup: boolean;
  grouped: boolean;
}) {
  const mine = message.author === "me";
  const time = formatMessageTime(message.sentAt);
  const stamp = (
    <span className="invisible ml-2 inline-flex items-center gap-1 align-bottom text-[11px]">
      {time}
      {mine ? <ChecksIcon /> : null}
    </span>
  );

  return (
    <div className={`flex ${mine ? "justify-end" : "justify-start"} ${grouped ? "mt-0.5" : "mt-2"}`}>
      <div
        className={`relative max-w-[85%] rounded-lg px-1.5 pt-1 pb-1 shadow-[0_1px_0.5px_rgba(11,20,26,0.13)] md:max-w-[65%] ${
          mine ? "rounded-br-sm bg-wa-outgoing" : "rounded-bl-sm bg-white"
        }`}
      >
        {isGroup && !mine && message.sender ? (
          <p className="px-1 text-[13px] font-semibold" style={{ color: senderColor(message.sender) }}>
            {message.sender}
          </p>
        ) : null}
        <p className="px-1 text-[14.5px] leading-[19px] text-wa-ink">
          <span className="whitespace-pre-wrap break-words">{message.text}</span>
          {stamp}
        </p>
        <span className="absolute right-2 bottom-1 inline-flex items-center gap-1 text-[11px] text-wa-muted">
          <time dateTime={message.sentAt}>{time}</time>
          {mine ? (
            <>
              <ChecksIcon className="h-[13px] w-4 text-[#53bdeb]" />
              <span className="sr-only">, enviada</span>
            </>
          ) : null}
        </span>
      </div>
    </div>
  );
}

export function Conversation({ chat, focusMode, onBack, onSend, onAbout, now }: ConversationProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [messageQuery, setMessageQuery] = useState("");
  const scrollerRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const searchFieldId = useId();

  useEffect(() => {
    if (focusMode === "back") backRef.current?.focus();
  }, [focusMode, chat?.id]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller || messageQuery.trim()) return;
    scroller.scrollTop = scroller.scrollHeight;
  }, [chat?.id, chat?.messages.length, messageQuery]);

  if (!chat) {
    return (
      <section
        id="conversa"
        aria-label="Nenhuma conversa selecionada"
        className="hidden h-full min-h-0 min-w-0 flex-1 flex-col bg-wa-header md:flex"
      >
        <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
          <div className="mb-6 grid h-28 w-28 place-items-center rounded-full bg-white text-wa-teal shadow-sm">
            <ChatIcon className="h-14 w-14" />
          </div>
          <h2 className="text-3xl font-light text-wa-ink">Whats Clone</h2>
          <p className="mt-3 max-w-md text-sm leading-6 text-wa-muted">
            Selecione uma conversa para ler e responder. As mensagens desta demonstração ficam
            apenas no seu navegador.
          </p>
        </div>
      </section>
    );
  }

  const query = normalize(messageQuery.trim());
  const visible = query
    ? chat.messages.filter((message) => normalize(message.text).includes(query))
    : chat.messages;

  return (
    <section
      id="conversa"
      aria-label={`Conversa com ${chat.name}`}
      className="flex h-full min-h-0 min-w-0 flex-1 flex-col bg-white"
    >
      {searchOpen ? (
        <header className="flex h-[59px] shrink-0 items-center gap-2 border-b border-[#d1d7db] bg-wa-header px-2">
          <IconButton
            label="Fechar busca da conversa"
            onClick={() => {
              setSearchOpen(false);
              setMessageQuery("");
            }}
          >
            <BackIcon />
          </IconButton>
          <label htmlFor={searchFieldId} className="sr-only">
            Pesquisar nesta conversa
          </label>
          <input
            id={searchFieldId}
            autoFocus
            value={messageQuery}
            maxLength={80}
            placeholder="Pesquisar nesta conversa"
            onChange={(event) => setMessageQuery(event.target.value)}
            className="h-10 min-w-0 flex-1 rounded-lg bg-white px-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-wa-teal"
          />
        </header>
      ) : (
        <header className="flex h-[59px] shrink-0 items-center gap-2 border-b border-[#d1d7db] bg-wa-header pr-2 pl-1 md:pl-4">
          <button
            ref={backRef}
            type="button"
            className="grid h-10 w-10 cursor-pointer place-items-center rounded-full text-wa-muted hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wa-teal md:hidden"
            onClick={onBack}
          >
            <BackIcon />
            <span className="sr-only">Voltar para as conversas</span>
          </button>
          <Avatar initials={chat.initials} color={chat.color} size="sm" />
          <div className="min-w-0 flex-1">
            <h2 className="truncate text-base font-medium text-wa-ink" tabIndex={-1}>
              {chat.name}
            </h2>
            <p className="truncate text-xs text-wa-muted">{lastSeen(chat, now)}</p>
          </div>
          <IconButton label="Pesquisar nesta conversa" onClick={() => setSearchOpen(true)}>
            <SearchIcon />
          </IconButton>
          <IconButton label="Abrir informações da demonstração" onClick={onAbout}>
            <MenuIcon />
          </IconButton>
        </header>
      )}

      {query ? (
        <p className="shrink-0 bg-[#f0f2f5] px-4 py-1 text-center text-xs text-wa-muted">
          {visible.length === 0
            ? "Nenhuma mensagem encontrada"
            : `${visible.length} ${visible.length === 1 ? "mensagem encontrada" : "mensagens encontradas"}`}
        </p>
      ) : null}

      <div
        ref={scrollerRef}
        className={`chat-wallpaper min-h-0 flex-1 overflow-y-auto scroll-thin px-4 py-3 md:px-[8%] ${
          chat.messages.length === 0 ? "grid place-items-center" : ""
        }`}
        aria-label={`Mensagens de ${chat.name}`}
      >
        {chat.messages.length === 0 ? (
          <p className="max-w-sm rounded-lg bg-white px-3 py-2 text-center text-sm text-wa-muted shadow-sm">
            Nenhuma mensagem ainda. Envie a primeira para {chat.name}.
          </p>
        ) : null}
        {visible.length === 0 && chat.messages.length > 0 ? (
          <p className="mx-auto mt-8 max-w-sm rounded-lg bg-white px-3 py-2 text-center text-sm text-wa-muted shadow-sm">
            Nenhuma mensagem encontrada para “{messageQuery.trim()}”.
          </p>
        ) : null}
        {visible.map((message, index) => {
          const previous = visible[index - 1];
          const showDay = !previous || dayKey(previous.sentAt) !== dayKey(message.sentAt);
          const grouped =
            !showDay &&
            previous?.author === message.author &&
            previous.sender === message.sender;
          return (
            <div key={message.id}>
              {showDay ? (
                <div className="my-2 flex justify-center">
                  <span className="rounded-lg bg-white px-3 py-1 text-xs text-wa-muted shadow-sm">
                    {formatDayLabel(message.sentAt, now)}
                  </span>
                </div>
              ) : null}
              <MessageBubble message={message} isGroup={Boolean(chat.isGroup)} grouped={grouped} />
            </div>
          );
        })}
      </div>

      <Composer
        chatName={chat.name}
        focusComposer={focusMode === "composer"}
        onSend={(text) => onSend(chat.id, text)}
      />
    </section>
  );
}

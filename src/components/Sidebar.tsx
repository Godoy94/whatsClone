import { useId, useRef, useState, type RefObject } from "react";
import type { Chat } from "../types.ts";
import { filterChats } from "../lib/chats.ts";
import { ChatList } from "./ChatList.tsx";
import { CloseIcon, IconButton, MenuIcon, NewChatIcon, SearchIcon, UserIcon } from "./icons.tsx";
import { NewChatDialog } from "./NewChatDialog.tsx";

type SidebarProps = {
  chats: Chat[];
  selectedId: string | null;
  hiddenOnMobile: boolean;
  onOpen: (id: string, via: "pointer" | "keyboard") => void;
  onCreate: (name: string) => void;
  onAbout: () => void;
  buttonRefs: RefObject<Map<string, HTMLButtonElement>>;
  now: Date;
};

export function Sidebar({
  chats,
  selectedId,
  hiddenOnMobile,
  onOpen,
  onCreate,
  onAbout,
  buttonRefs,
  now,
}: SidebarProps) {
  const [query, setQuery] = useState("");
  const searchId = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const createRef = useRef<HTMLDialogElement>(null);
  const filtered = filterChats(chats, query);
  const resultLabel =
    query.trim().length > 0
      ? `${filtered.length} ${filtered.length === 1 ? "conversa encontrada" : "conversas encontradas"}`
      : "";

  return (
    <aside
      id="conversas"
      aria-label="Lista de conversas"
      className={`${
        hiddenOnMobile ? "hidden md:flex" : "flex"
      } h-full min-h-0 w-full flex-col bg-white md:w-[clamp(320px,32%,420px)] md:max-w-[420px] md:shrink-0 md:border-r md:border-[#d1d7db]`}
    >
      <header className="flex h-[59px] shrink-0 items-center justify-between bg-wa-header px-4">
        <div className="grid h-10 w-10 place-items-center rounded-full bg-wa-teal text-white" aria-hidden="true">
          <UserIcon />
        </div>
        <span className="sr-only">Painel da conta de demonstração</span>
        <div className="flex items-center gap-1">
          <IconButton
            label="Nova conversa"
            onClick={() => {
              createRef.current?.showModal();
            }}
          >
            <NewChatIcon />
          </IconButton>
          <IconButton label="Abrir informações da demonstração" onClick={onAbout}>
            <MenuIcon />
          </IconButton>
        </div>
      </header>

      <form
        role="search"
        className="shrink-0 bg-white px-3 py-2"
        onSubmit={(event) => {
          event.preventDefault();
          searchRef.current?.blur();
        }}
      >
        <label htmlFor={searchId} className="sr-only">
          Pesquisar ou começar uma conversa
        </label>
        <div className="relative">
          <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-wa-muted">
            <SearchIcon />
          </span>
          <input
            id={searchId}
            ref={searchRef}
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            maxLength={80}
            value={query}
            placeholder="Pesquisar ou começar uma conversa"
            onChange={(event) => setQuery(event.target.value)}
            className="h-[35px] w-full rounded-lg bg-wa-header pr-10 pl-10 text-base text-wa-ink outline-none placeholder:text-wa-muted focus-visible:ring-2 focus-visible:ring-wa-teal"
          />
          {query ? (
            <button
              type="button"
              aria-label="Limpar pesquisa"
              className="absolute top-1/2 right-1 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-wa-muted hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wa-teal"
              onClick={() => {
                setQuery("");
                searchRef.current?.focus();
              }}
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          ) : null}
        </div>
        <p className="sr-only" aria-live="polite">
          {resultLabel}
        </p>
      </form>

      <ChatList
        chats={filtered}
        allCount={chats.length}
        query={query}
        selectedId={selectedId}
        onOpen={onOpen}
        buttonRefs={buttonRefs}
        now={now}
      />

      <NewChatDialog
        dialogRef={createRef}
        onCreate={(name) => {
          setQuery("");
          onCreate(name);
        }}
      />
    </aside>
  );
}

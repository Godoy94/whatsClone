import { useEffect, useId, useRef, useState } from "react";
import { EmojiIcon, IconButton, SendIcon } from "./icons.tsx";

const EMOJIS = [
  { char: "😀", label: "Rosto sorrindo" },
  { char: "😂", label: "Rosto chorando de rir" },
  { char: "❤️", label: "Coração" },
  { char: "👍", label: "Joinha" },
  { char: "🙏", label: "Mãos juntas" },
  { char: "🎉", label: "Festa" },
  { char: "🔥", label: "Fogo" },
  { char: "✅", label: "Marca de verificação" },
  { char: "👀", label: "Olhos" },
  { char: "💬", label: "Balão de conversa" },
  { char: "🚀", label: "Foguete" },
  { char: "☕", label: "Café" },
] as const;

type ComposerProps = {
  chatName: string;
  onSend: (text: string) => void;
  focusComposer: boolean;
};

function resize(element: HTMLTextAreaElement) {
  element.style.height = "auto";
  element.style.height = `${Math.min(element.scrollHeight, 128)}px`;
}

export function Composer({ chatName, onSend, focusComposer }: ComposerProps) {
  const [draft, setDraft] = useState("");
  const [emojiOpen, setEmojiOpen] = useState(false);
  const fieldId = useId();
  const hintId = useId();
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const emojiButtonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!focusComposer) return;
    inputRef.current?.focus();
  }, [focusComposer, chatName]);

  useEffect(() => {
    if (!emojiOpen) return;

    function onPointerDown(event: PointerEvent) {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (panelRef.current?.contains(target) || emojiButtonRef.current?.contains(target)) return;
      setEmojiOpen(false);
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setEmojiOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [emojiOpen]);

  function publish(text: string) {
    const trimmed = text.trim();
    if (!trimmed) return;
    onSend(trimmed);
    setDraft("");
    setEmojiOpen(false);
    const field = inputRef.current;
    if (field) {
      field.style.height = "auto";
      field.focus();
    }
  }

  function insertEmoji(emoji: string) {
    const field = inputRef.current;
    const start = field?.selectionStart ?? draft.length;
    const end = field?.selectionEnd ?? draft.length;
    const next = `${draft.slice(0, start)}${emoji}${draft.slice(end)}`.slice(0, 4000);
    setDraft(next);
    requestAnimationFrame(() => {
      if (!field) return;
      resize(field);
      const caret = Math.min(start + emoji.length, next.length);
      field.focus();
      field.setSelectionRange(caret, caret);
    });
  }

  const canSend = draft.trim().length > 0;

  return (
    <form
      className="relative flex shrink-0 items-end gap-2 bg-wa-header px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
      onSubmit={(event) => {
        event.preventDefault();
        publish(draft);
      }}
    >
      <div ref={emojiButtonRef} className="relative">
        <IconButton
          label={emojiOpen ? "Fechar emojis" : "Abrir emojis"}
          pressed={emojiOpen}
          onClick={() => setEmojiOpen((open) => !open)}
        >
          <EmojiIcon />
        </IconButton>
        {emojiOpen ? (
          <div
            ref={panelRef}
            role="group"
            aria-label="Emojis"
            className="absolute bottom-12 left-0 z-20 grid w-56 grid-cols-6 gap-1 rounded-xl border border-wa-border bg-white p-2 shadow-lg"
          >
            {EMOJIS.map((emoji) => (
              <button
                key={emoji.label}
                type="button"
                aria-label={emoji.label}
                className="grid h-8 cursor-pointer place-items-center rounded-md text-lg hover:bg-wa-hover focus-visible:outline-2 focus-visible:outline-wa-teal"
                onClick={() => insertEmoji(emoji.char)}
              >
                {emoji.char}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      <div className="min-w-0 flex-1">
        <label htmlFor={fieldId} className="sr-only">
          Digite uma mensagem para {chatName}
        </label>
        <p id={hintId} className="sr-only">
          Enter envia. Shift+Enter insere uma quebra de linha.
        </p>
        <textarea
          id={fieldId}
          ref={inputRef}
          rows={1}
          maxLength={4000}
          value={draft}
          aria-describedby={hintId}
          placeholder="Digite uma mensagem"
          className="max-h-32 w-full resize-none rounded-lg bg-white px-3 py-2.5 text-base leading-5 outline-none placeholder:text-wa-muted focus-visible:ring-2 focus-visible:ring-wa-teal"
          onChange={(event) => {
            setDraft(event.target.value);
            resize(event.target);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              publish(draft);
            }
          }}
        />
      </div>

      <button
        type="submit"
        aria-label={`Enviar mensagem para ${chatName}`}
        disabled={!canSend}
        className="mb-0.5 grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full text-wa-teal hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wa-teal disabled:cursor-not-allowed disabled:text-wa-muted disabled:opacity-40"
      >
        <SendIcon />
      </button>
    </form>
  );
}

import { useState, type RefObject } from "react";

type NewChatDialogProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  onCreate: (name: string) => void;
};

export function NewChatDialog({ dialogRef, onCreate }: NewChatDialogProps) {
  const [error, setError] = useState("");

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="new-chat-title"
      className="w-[min(28rem,calc(100vw-2rem))] rounded-2xl shadow-2xl"
      onClose={() => setError("")}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <form
        className="p-6"
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          const name = String(data.get("name") ?? "").trim();
          if (!name) {
            setError("Informe um nome.");
            return;
          }
          onCreate(name);
          event.currentTarget.reset();
          setError("");
          dialogRef.current?.close();
        }}
      >
        <h2 id="new-chat-title" className="text-lg font-semibold text-wa-ink">
          Nova conversa
        </h2>
        <p className="mt-2 text-sm leading-6 text-wa-muted">
          A conversa é criada só nesta aba, com um nome de demonstração.
        </p>
        <label htmlFor="new-chat-name" className="mt-4 block text-sm font-medium text-wa-ink">
          Nome
        </label>
        <input
          id="new-chat-name"
          name="name"
          type="text"
          required
          maxLength={40}
          autoComplete="off"
          placeholder="Ex.: João Silva"
          className="mt-1 w-full rounded-lg border border-wa-border bg-wa-header px-3 py-2 text-base outline-none focus-visible:ring-2 focus-visible:ring-wa-teal"
        />
        {error ? (
          <p role="alert" className="mt-2 text-sm text-red-700">
            {error}
          </p>
        ) : null}
        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            className="cursor-pointer rounded-full px-4 py-2 text-sm font-semibold text-wa-muted hover:bg-wa-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wa-teal"
            onClick={() => dialogRef.current?.close()}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-full bg-wa-teal px-4 py-2 text-sm font-semibold text-white hover:bg-wa-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wa-teal"
          >
            Criar conversa
          </button>
        </div>
      </form>
    </dialog>
  );
}

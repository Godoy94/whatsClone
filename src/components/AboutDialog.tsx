import type { RefObject } from "react";

type AboutDialogProps = {
  dialogRef: RefObject<HTMLDialogElement | null>;
};

export function AboutDialog({ dialogRef }: AboutDialogProps) {
  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="about-title"
      className="w-[min(28rem,calc(100vw-2rem))] rounded-2xl shadow-2xl"
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="p-6">
        <h2 id="about-title" className="text-lg font-semibold text-wa-ink">
          Sobre esta demonstração
        </h2>
        <p className="mt-3 text-sm leading-6 text-wa-muted">
          Clone de estudo do layout do WhatsApp Web. As conversas iniciais são fictícias.
          Mensagens que você envia ficam só neste navegador e somem ao recarregar a página.
          O projeto não tem ligação com o WhatsApp nem com a Meta.
        </p>
        <p className="mt-3 text-sm leading-6 text-wa-muted">
          Enter envia a mensagem. Shift+Enter insere uma quebra de linha. As setas do teclado
          percorrem a lista de conversas.
        </p>
        <form method="dialog" className="mt-6 flex justify-end">
          <button
            type="submit"
            className="cursor-pointer rounded-full bg-wa-teal px-4 py-2 text-sm font-semibold text-white hover:bg-wa-teal-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wa-teal"
          >
            Fechar
          </button>
        </form>
      </div>
    </dialog>
  );
}

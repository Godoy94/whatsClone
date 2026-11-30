import type { Chat, Message } from "../types.ts";
import { lastTimestamp } from "../lib/chats.ts";

const minute = 60_000;
const hour = 60 * minute;
const day = 24 * hour;

function ago(ms: number): string {
  return new Date(Date.now() - ms).toISOString();
}

function message(
  id: string,
  author: Message["author"],
  text: string,
  msAgo: number,
  sender?: string,
): Message {
  return sender
    ? { id, author, text, sentAt: ago(msAgo), sender }
    : { id, author, text, sentAt: ago(msAgo) };
}

/** Conversas fictícias para demonstrar a interface. Não representam pessoas reais. */
const seed: Chat[] = [
  {
    id: "ana",
    name: "Ana Lima",
    initials: "AL",
    color: "#0f766e",
    unread: 2,
    messages: [
      message("ana-1", "them", "Oi! Conseguiu abrir o protótipo?", 3 * hour),
      message("ana-2", "me", "Consegui. A coluna da esquerda ficou mais leve.", 2.6 * hour),
      message("ana-3", "them", "Dá uma olhada no campo de busca no celular?", 12 * minute),
      message(
        "ana-4",
        "them",
        "Se a conversa não abrir em tela cheia, me avisa que eu anoto o ajuste.",
        8 * minute,
      ),
    ],
  },
  {
    id: "grupo",
    name: "Grupo de estudos",
    initials: "GE",
    color: "#6d28d9",
    isGroup: true,
    unread: 3,
    messages: [
      message("g-1", "them", "Pessoal, alguém revisa o componente de mensagem?", 30 * hour, "Marina"),
      message("g-2", "me", "Eu olho hoje à noite.", 29 * hour),
      message("g-3", "them", "Deixei um comentário sobre o contraste do horário.", 2 * hour, "Rafael"),
      message(
        "g-4",
        "them",
        "O badge de não lidas também precisa aparecer no celular.",
        50 * minute,
        "Marina",
      ),
      message(
        "g-5",
        "them",
        "No telefone a lista some quando a conversa abre, certo?",
        35 * minute,
        "Rafael",
      ),
    ],
  },
  {
    id: "carlos",
    name: "Carlos Mendes",
    initials: "CM",
    color: "#1d4ed8",
    unread: 0,
    messages: [
      message("c-1", "them", "Te mandei o PDF da aula de componentes.", 5 * hour),
      message("c-2", "me", "Recebi. A parte de estado local está bem direta.", 4 * hour),
      message("c-3", "them", "Quer que eu anote os pontos de acessibilidade?", 3.2 * hour),
      message("c-4", "me", "Pode ser. Foco no teclado e nos rótulos já ajuda bastante.", 2.2 * hour),
    ],
  },
  {
    id: "beatriz",
    name: "Beatriz Rocha",
    initials: "BR",
    color: "#9f1239",
    unread: 1,
    messages: [
      message("b-1", "them", "Bom dia! O café de estudos ainda é às 9h?", 26 * hour),
      message("b-2", "me", "É sim. Vou levar o notebook.", 25 * hour),
      message("b-3", "them", "Perfeito. Separei uma mesa perto da janela.", 22 * hour),
      message("b-4", "them", "Cheguei um pouco antes.", 20 * hour),
    ],
  },
  {
    id: "lucas",
    name: "Lucas Ferreira",
    initials: "LF",
    color: "#7c2d12",
    unread: 0,
    messages: [
      message("l-1", "me", "Terminei o rascunho da lista de conversas.", 3 * day + 2 * hour),
      message("l-2", "them", "Ficou fácil de ler. O nome e a prévia estão no lugar certo.", 3 * day),
      message("l-3", "them", "Amanhã eu testo o envio de mensagem.", 2 * day + 3 * hour),
    ],
  },
  {
    id: "marina",
    name: "Marina Costa",
    initials: "MC",
    color: "#155e75",
    unread: 0,
    messages: [
      message("m-1", "them", "A cor do balão enviado pode ser um verde mais suave.", 4 * day),
      message("m-2", "me", "Troquei para um verde claro, parecido com o app de referência.", 4 * day - 2 * hour),
      message("m-3", "them", "Gostei. O texto continua com contraste bom.", 3 * day + 4 * hour),
    ],
  },
  {
    id: "pedro",
    name: "Pedro Alves",
    initials: "PA",
    color: "#3f6212",
    unread: 0,
    messages: [
      message("p-1", "them", "Salvei umas anotações sobre o layout no caderno.", 6 * day),
      message("p-2", "me", "Quando puder, compara com a versão no celular.", 6 * day - hour),
      message("p-3", "them", "Teste de busca: João também precisa aparecer.", 6 * day - 2 * hour),
    ],
  },
  {
    id: "juliana",
    name: "Juliana Dias",
    initials: "JD",
    color: "#1e3a8a",
    unread: 0,
    messages: [
      message("j-1", "them", "O espaçamento dos balões ficou agradável de ler.", 12 * day),
      message("j-2", "me", "Que bom. Queria algo calmo, sem poluição visual.", 12 * day - 3 * hour),
      message("j-3", "them", "Conseguiu. Dá para acompanhar a conversa sem esforço.", 12 * day - 2 * hour),
    ],
  },
];

export const initialChats: Chat[] = seed.toSorted((a, b) => lastTimestamp(b) - lastTimestamp(a));

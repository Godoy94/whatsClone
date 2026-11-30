export type Author = "me" | "them";

export type Message = {
  id: string;
  author: Author;
  text: string;
  sentAt: string;
  sender?: string;
};

export type Chat = {
  id: string;
  name: string;
  initials: string;
  color: string;
  messages: Message[];
  unread: number;
  isGroup?: boolean;
};

export type OpenVia = "pointer" | "keyboard" | "create";

export type FocusMode = "list" | "composer" | "back";

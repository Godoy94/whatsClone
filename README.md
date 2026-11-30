# Whats Clone

Clone do layout do WhatsApp Web, reescrito como aplicação React. O repositório começou como uma página estática em HTML e CSS, com a moldura da interface e a mesma conversa repetida. Esta versão mantém a estrutura reconhecível — faixa verde, lista à esquerda e conversa à direita — e acrescenta estado, busca e um layout que funciona no celular.

Projeto de [Gustavo Godoy](https://github.com/Godoy94).

## Demonstração

[whats-clone-one.vercel.app](https://whats-clone-one.vercel.app)

A Vercel publica o branch `master`. Esse endereço passa a servir esta versão quando ela entra em `master`.

## Capturas

### Desktop

A tela larga mostra a lista e a conversa ao mesmo tempo. A conversa selecionada sai da lista de não lidas.

![Lista de conversas e um grupo aberto no desktop](docs/desktop.png)

### Busca

A pesquisa ignora maiúsculas e acentos. `joao` encontra `João` no nome ou no texto das mensagens.

![Busca por joao destacando João na lista e abrindo a conversa](docs/busca.png)

### Celular

No celular, a lista ocupa a tela. A conversa só aparece depois do toque, com um botão para voltar.

![Lista de conversas em uma tela estreita](docs/mobile-lista.png)

![Conversa de grupo aberta no celular, com o botão voltar](docs/mobile-conversa.png)

## O que dá para fazer

- Escolher uma conversa e ler o histórico, com separadores de dia
- Enviar uma mensagem. Ela entra na conversa, atualiza a prévia e leva o contato para o topo da lista
- Enter envia. Shift+Enter quebra a linha
- Inserir um emoji no texto
- Buscar na lista pelo nome ou por qualquer mensagem
- Buscar só dentro da conversa aberta
- Criar uma conversa nova nesta aba
- No desktop, percorrer a lista com as setas do teclado

As conversas iniciais são fictícias e servem só para demonstrar a interface. Nada é enviado a um servidor. Recarregar a página restaura os dados iniciais.

## Stack

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- Publicação na [Vercel](https://vercel.com/)

## Como executar

É preciso ter o Node.js 20 ou superior.

```bash
git clone https://github.com/Godoy94/whatsClone.git
cd whatsClone
npm install
npm run dev
```

O Vite abre o app em [http://localhost:5173](http://localhost:5173).

```bash
npm run lint
npm run build
npm run preview
```

`npm run build` gera a pasta `dist`. `npm run preview` serve essa pasta localmente.

## Acessibilidade

- O documento está em português (`lang="pt-BR"`)
- Campos, botões e regiões têm nome acessível
- Dá para usar a lista, o envio e os diálogos só com o teclado
- No celular, abrir uma conversa move o foco para o botão voltar e não chama o teclado sozinho
- Um aviso discreto informa o leitor de tela quando uma mensagem é enviada e quando a busca devolve resultados
- O texto dos horários e das prévias usa um cinza escuro o suficiente para leitura

## Aviso

O projeto estuda o layout do WhatsApp Web. Não é o WhatsApp e não tem ligação com a Meta. A logomarca e o papel de parede originais não são usados.

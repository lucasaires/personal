# Componentes do portfólio

Os componentes específicos do site estão em `components/site/`:

- `Header.tsx`: navegação responsiva e troca de idioma.
- `SiteLayout.tsx`: estrutura semântica comum, link para pular ao conteúdo e rodapé.
- `Pages.tsx`: composições de página compartilhadas pelas rotas em português e inglês.
- `content.ts`: textos localizados, experiência e metadados por rota.

As páginas do App Router fornecem o idioma e os metadados de cada URL. O formulário antigo foi removido porque não enviava mensagens; a página de contato agora abre o cliente de e-mail do visitante.

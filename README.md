# Portal de Saúde da Mulher — Dra. Bárbara

Blog educativo estático (HTML, CSS e JS puros, sem build), feito para ser simples de manter e de publicar em qualquer hospedagem estática (Cloudflare Pages/Workers, GitHub Pages, Netlify).

## Como rodar localmente

Esta máquina não tem Node nem Python, então o projeto inclui um mini servidor em PowerShell:

```powershell
cd "C:\Users\Rafael\OneDrive\Documentos\BlogSaude"
powershell -NoProfile -ExecutionPolicy Bypass -File serve.ps1
```

Depois abra <http://127.0.0.1:8124>.

## Estrutura

```
index.html            home: hero, artigos (com filtro e busca), guias, vídeos, sobre, newsletter
artigo.html           página de leitura (?id=<id-do-artigo>)
guias.html            guias práticos para pacientes (accordion)
sobre.html            bio + contato/agendamento
css/styles.css        visual completo (tema vinho/rosa/creme, responsivo)
js/artigos.js         conteúdo dos artigos (É AQUI que se escreve)
js/app.js             renderização, filtros, busca, página de artigo, newsletter
icons/logo.svg        logotipo
manifest.webmanifest  PWA básico
serve.ps1             servidor local de teste
```

## Como publicar um artigo novo

1. Abra `js/artigos.js`.
2. Copie um bloco `{ ... }` existente.
3. Ajuste `id` (único, sem espaços), `titulo`, `categoria`, `data` (AAAA-MM-DD), `resumo`, `tempo` e `conteudo` (HTML simples: `<p>`, `<h2>`, `<ul>`, `<li>`, `<blockquote>`).
4. A home, os filtros e a busca se atualizam sozinhos.

## O que personalizar (procurar por estes textos)

- `index.html`: nome na barra superior, hero, e-mail da newsletter (`contato@drabarbara.exemplo`).
- `js/app.js`: o mesmo e-mail da newsletter no `mailto:`.
- `sobre.html`: bio, e-mail, WhatsApp, Instagram, local de atendimento, **CRM**.
- `icons/logo.svg` e `manifest.webmanifest`: marca e cores do PWA.

## Deploy

Já está configurado para Cloudflare Workers (`wrangler.jsonc` + `.assetsignore`). O passo a passo completo (GitHub + integração automática da Cloudflare) está em `DEPLOY.md`.

## Notas

- Os artigos são renderizados no navegador (JS). Se o SEO virar prioridade, dá para pré-renderizar cada artigo em HTML estático.
- Conteúdo médico: manter o aviso educativo no rodapé e revisar os textos com a Dra. Bárbara antes de publicar.

# Deploy no Cloudflare

O projeto já está configurado (`wrangler.jsonc` + `.assetsignore`). Só faltam as contas.

## O que você precisa

- Uma conta no **GitHub** (para guardar o código)
- Uma conta na **Cloudflare** (a mesma do CaoPlay serve)

## Passo a passo (recomendado): GitHub + Cloudflare Workers Builds

Igual ao CaoPlay: a cada commit no GitHub, o Cloudflare republica o site sozinho.

1. **Criar o repositório no GitHub**
   - Abra <https://github.com/new>
   - Nome sugerido: `blog-dra-barbara` · pode ser público ou privado
   - Não marque nada além do nome → **Create repository**

2. **Subir os arquivos** (pelo site do GitHub ou GitHub Desktop)
   - No repositório vazio, clique em **uploading an existing file**
   - Arraste o conteúdo da pasta `C:\Users\Rafael\OneDrive\Documentos\BlogSaude`
   - Commit

3. **Conectar na Cloudflare**
   - Painel Cloudflare → **Workers & Pages** → **Create** → **Workers** → **Import a repository**
   - Escolha o repositório `blog-dra-barbara`
   - Configurações de build:
     - *Build command*: (vazio)
     - *Deploy command*: `npx wrangler deploy`
   - **Deploy**

4. Pronto: o site fica em algo como
   `https://blog-dra-barbara.<sua-conta>.workers.dev`

## Domínio próprio (opcional)

- Cloudflare → o Worker do blog → **Settings** → **Domains & Routes** → **Add custom domain**
- Ex.: `dra-barbara.com.br` (o domínio precisa estar registrado e, de preferência, gerenciado na Cloudflare)

## Alternativa: deploy direto da máquina

Precisa de Node.js instalado:

```powershell
npm install -g wrangler
wrangler login
wrangler deploy
```

## Depois do deploy

- Troque os placeholders (CRM, e-mail, redes) em `sobre.html` e `index.html`.
- Para cada artigo novo: edite `js/artigos.js`, commit e push → deploy automático.

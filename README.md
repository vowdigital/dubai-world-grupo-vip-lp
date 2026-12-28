# Dubai World · Landing page do grupo VIP

Página de captação para o grupo VIP de WhatsApp da Dubai World (perfumaria árabe).6
Domínio previsto: `grupo.dubaiworld.com.br` (Vercel)

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (tokens da marca em `src/index.css`)
- GSAP + ScrollTrigger: abertura do isotipo, decant que enche no scroll, parallax do vídeo
- Framer Motion: botão, abas Decants/Kits, botão flutuanteaa
- Lenis: rolagem suave
- WebGL puro: fumaça de fundo (`src/components/SmokeCanvas.tsx`)

## Rodar

```bash
npm install
cp .env.example .env   # opcional: link do grupo
npm run dev
```

`npm run build` gera a versão de produção em `dist/`.

## Antes de publicar

1. **Link do grupo**: já está em `src/config.ts` (`GROUP_URL`). Para trocar sem mexer no código,
   defina `VITE_GROUP_URL` no `.env` ou nas variáveis de ambiente da Vercel.
2. **Pixel da Meta**: `PageView` e `Lead` são disparados pelo GTM (`GTM-TS9RK7KT`), não pelo código.
   O clique no botão também envia `grupo_vip_click` ao `dataLayer`.
3. **Textos das vantagens** (`src/components/Benefits.tsx`): confirme com o cliente o que o grupo entrega de fato.
4. **Preços** (`src/data/products.ts`): conferidos na loja em 18/12/2026. Revise antes de cada campanha
   ou use `priceFrom: null` para esconder.

## Onde mexer

| O quê | Arquivo |
| --- | --- |
| Links, CNPJ, Instagram | `src/config.ts` |
| Título e subtítulo do topo | `src/components/Hero.tsx` |
| Vantagens do grupo | `src/components/Benefits.tsx` |
| Produtos, fotos e preços | `src/data/products.ts` e `src/assets/produtos/` |
| Chamada final e rodapé | `src/components/FinalCta.tsx` |
| Filme da Coleção Dubai (acima do rodapé) | `src/components/BrandFilm.tsx` e `src/assets/media/colecao-dubai-*` |
| Cores e fontes | `src/index.css` (`@theme`) |
| Clima da fumaça por seção | `src/hooks/useAtmosphere.ts` |

## Deploy na Vercel

Importe o repositório (framework: Vite, sem configuração extra), adicione as variáveis de ambiente
e aponte o domínio `grupo.dubaiworld.com.br` (CNAME para `cname.vercel-dns.com`).

## Origem dos materiais

- Logo, cores e fontes: manual da marca no Drive do cliente (Trajan Pro 3 e Montserrat; na web a Trajan é
  substituída pela Cinzel, que tem o mesmo desenho de capitulares).
- Vídeo: `VIDEOS/produção de decants.mp4` do Drive, recortado sem as legendas.
- Filme da Coleção Dubai: `DUBAI (1).mp4` enviado pelo cliente (4K, 516 MB). O original fica em `originais/`,
  fora do git; a página usa versões 1080p (12 MB) e 720p (6 MB) feitas com ffmpeg (H.264, 30 fps).
  A 720p vai para telas em que o vídeo aparece com até 1300 pixels reais de largura.
- Fotos e nomes dos produtos: loja `www.dubaiworld.com.br`.

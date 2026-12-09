# Casa Ulisses: landing page

Site de aluguel de temporada da Casa Ulisses (Cananéia, SP).
React, TypeScript, Vite, Tailwind CSS, Framer Motion e Lucide.

## Ver o site no seu computador

**Jeito mais rápido:** abra `site-pronto/index.html` com dois cliques. Funciona sem instalar nada
(o mapa do Google precisa de internet). Mantenha a pasta `site-pronto/video` ao lado do `index.html`.

**Com servidor local (para editar):** dê dois cliques em `iniciar-site.bat`.
Na primeira vez ele instala as dependências (precisa do [Node.js](https://nodejs.org) 20 ou mais novo)
e depois abre http://localhost:5173. Toda alteração salva aparece na hora no navegador.
O endereço "Network" mostrado na janela permite abrir o site pelo celular na mesma rede Wi-Fi.

Pelo terminal:

```bash
npm install
npm run dev            # servidor de desenvolvimento
npm run build          # build de produção em dist/ (para hospedar)
npm run build:single   # um único index.html em dist-arquivo-unico/
```

## O que editar

| O quê | Onde |
|---|---|
| Número do WhatsApp, mensagem, Instagram, endereço do mapa, informações de acesso | `src/config/site.ts` |
| Fotos das seções e da galeria | `src/config/photos.ts` + arquivos em `public/fotos/` |
| Título, descrição e Open Graph (SEO) | `index.html` |
| Cores e fontes | `src/index.css` (bloco `@theme`) |
| Textos de cada seção | `src/sections/*.tsx` |

### Vídeo da primeira dobra

O vídeo de drone fica em `public/video/`, em duas versões otimizadas (sem áudio): `hero-1080.mp4` para telas grandes
e `hero-720.mp4` para celular. O primeiro quadro vira imagem (`hero-poster.webp`), que aparece na hora.
O vídeo só começa a baixar depois que a página carregou e pausa quando sai da tela. Ele não carrega quando o visitante
ativou "reduzir movimento" ou "economia de dados". O arquivo original fica em `midia-original/`, fora de `public/`,
para não ir junto no site publicado.

Para trocar o vídeo, gere as versões com o [ffmpeg](https://ffmpeg.org) e mantenha os mesmos nomes:

```bash
ffmpeg -i original.mp4 -an -vf scale=1920:-2 -c:v libx264 -preset slow -crf 27 -maxrate 2.5M -bufsize 5M -movflags +faststart public/video/hero-1080.mp4
ffmpeg -i original.mp4 -an -vf scale=1280:-2 -c:v libx264 -preset slow -crf 28 -maxrate 1.2M -bufsize 2.4M -movflags +faststart public/video/hero-720.mp4
ffmpeg -i original.mp4 -frames:v 1 -vf scale=1600:-2 -quality 72 public/video/hero-poster.webp
ffmpeg -i original.mp4 -frames:v 1 -vf scale=828:-2 -quality 70 public/video/hero-poster-mobile.webp
```

Para usar só a imagem, mude `enabled` para `false` em `heroVideo` (`src/config/site.ts`).

### Trocar as fotos temporárias

As imagens atuais são temporárias e mostram o selo "Foto temporária".
1. Salve a foto em `public/fotos/` (de preferência `.webp`).
2. Em `src/config/photos.ts`, preencha o `src`, por exemplo `src: 'fotos/piscina-01.webp'`.
3. Para a galeria, adicione uma linha na lista `gallery` com a categoria (Casa, Piscina, Gourmet, Canal, Pesca ou Natureza).

## Estrutura

```
src/
  config/      site.ts (contato, mapa), photos.ts (fotos e galeria)
  lib/         booking.ts (ponto único de reservas; hoje abre o WhatsApp)
  components/  layout (Header, Footer, Logo, botão flutuante) e ui (Photo, Reveal, Counter, WhatsAppButton)
  sections/    Hero, Experience, Structure, Gourmet, Canal, Orchard, Gallery, Location, Booking
```

Para um sistema de reservas no futuro, troque a função `requestAvailability` em `src/lib/booking.ts`
por uma chamada à API. Os componentes não precisam mudar.

## Acessibilidade e desempenho

- Animações respeitam "reduzir movimento" do sistema (`prefers-reduced-motion`).
- Fontes servidas pelo próprio site (sem Google Fonts), imagens com lazy loading e suporte a WebP/AVIF.
- HTML semântico, navegação por teclado e foco visível; galeria com setas do teclado, Esc e arrastar no celular.

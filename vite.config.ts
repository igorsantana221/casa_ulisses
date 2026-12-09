import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build`        -> build de produção normal (pasta dist/), para hospedar em qualquer servidor.
// `npm run build:single` -> gera um único index.html (dist-arquivo-unico/) que abre com duplo clique, sem servidor.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), tailwindcss(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: mode === 'single' ? { outDir: 'dist-arquivo-unico', assetsInlineLimit: 100_000_000 } : {},
}))

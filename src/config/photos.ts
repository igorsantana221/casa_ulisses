/**
 * FOTOS DO SITE
 * -------------
 * Enquanto `src` estiver vazio, o site mostra uma imagem temporária identificada
 * ("Foto temporária"). Para colocar a foto real:
 *   1. Salve o arquivo em  public/fotos/  (de preferência .webp; .avif opcional)
 *   2. Preencha `src` com o caminho, ex.: 'fotos/piscina-01.webp'
 *   3. (Opcional) preencha `avif` com a versão .avif da mesma foto
 *
 * Para a GALERIA, basta adicionar um novo item em `gallery` com a categoria desejada.
 */

export type Tone = 'agua' | 'mata' | 'areia' | 'madeira' | 'entardecer' | 'canal'

export type Photo = {
  src: string
  avif?: string
  alt: string
  /** Cor da imagem temporária enquanto não houver foto real */
  tone: Tone
}

const p = (alt: string, tone: Tone, src = ''): Photo => ({ src, alt, tone })

/** Fotos das seções da página */
export const photos = {
  hero: p('Vista aérea de Cananéia, à beira do canal', 'entardecer', 'video/hero-poster.webp'),
  experienciaFamilia: p('Família aproveitando a área externa', 'areia'),
  experienciaAmigos: p('Amigos reunidos no espaço gourmet', 'madeira'),
  experienciaNatureza: p('Vegetação ao redor da casa', 'mata'),
  experienciaCanal: p('Canal em frente à propriedade', 'canal'),
  piscina: p('Piscina da Casa Ulisses', 'agua'),
  gourmet: p('Espaço gourmet completo', 'madeira'),
  convivencia: p('Área externa de convivência', 'areia'),
  canal: p('Canal visto da plataforma de pesca', 'canal'),
  plataforma: p('Plataforma exclusiva para pesca', 'madeira'),
  descida: p('Descida para lanchas e jet skis', 'agua'),
  pomar: p('Árvores frutíferas do pomar', 'mata'),
  pomarDetalhe: p('Detalhe das frutas no pé', 'areia'),
}

export const categories = ['Casa', 'Piscina', 'Gourmet', 'Canal', 'Pesca', 'Natureza'] as const
export type Category = (typeof categories)[number]

export type GalleryItem = Photo & {
  category: Category
  /** Proporção da foto na grade: 'retrato' (3:4), 'paisagem' (4:3) ou 'panorama' (16:9) */
  shape: 'retrato' | 'paisagem' | 'panorama'
}

const g = (category: Category, alt: string, tone: Tone, shape: GalleryItem['shape'], src = ''): GalleryItem => ({
  category, alt, tone, shape, src,
})

export const gallery: GalleryItem[] = [
  g('Casa', 'Fachada da Casa Ulisses', 'areia', 'paisagem'),
  g('Piscina', 'Piscina vista da varanda', 'agua', 'retrato'),
  g('Gourmet', 'Espaço gourmet', 'madeira', 'paisagem'),
  g('Canal', 'Canal ao fim da tarde', 'canal', 'panorama'),
  g('Natureza', 'Árvores frutíferas', 'mata', 'retrato'),
  g('Pesca', 'Plataforma de pesca', 'madeira', 'paisagem'),
  g('Casa', 'Sala de estar', 'areia', 'retrato'),
  g('Piscina', 'Borda da piscina', 'agua', 'paisagem'),
  g('Canal', 'Descida para embarcações', 'canal', 'retrato'),
  g('Natureza', 'Jardim e área externa', 'mata', 'panorama'),
  g('Gourmet', 'Mesa posta no espaço gourmet', 'madeira', 'retrato'),
  g('Casa', 'Um dos cinco quartos', 'areia', 'paisagem'),
]

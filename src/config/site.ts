/**
 * CONFIGURAÇÃO DO SITE — CASA ULISSES
 * -----------------------------------
 * Tudo o que muda com frequência fica aqui: contato, redes sociais, mapa e fotos.
 * Nenhum componente precisa ser editado para trocar essas informações.
 */

export const site = {
  name: 'Casa Ulisses',
  city: 'Cananéia',
  state: 'SP',

  /** Número do WhatsApp só com dígitos: código do país + DDD + número. Ex.: 5513991234567 */
  whatsappNumber: '5511991881440',
  whatsappMessage:
    'Olá! Conheci a Casa Ulisses pelo site e gostaria de consultar a disponibilidade para uma hospedagem.',

  /** Usuário do Instagram, sem o @ */
  instagram: 'casaulisses', // TODO: confirmar o perfil

  /**
   * Links dos anúncios nas plataformas de reserva.
   * Por enquanto apontam para os sites oficiais; troque pelo link do anúncio quando ele for criado.
   */
  bookingUrl: 'https://www.booking.com/', // TODO: link do anúncio no Booking.com
  airbnbUrl: 'https://www.airbnb.com.br/', // TODO: link do anúncio no Airbnb

  /** Endereço ou ponto usado no mapa. Troque pelo endereço exato quando quiser. */
  mapQuery: 'Cananéia, SP',

  /**
   * Informações de acesso exibidas na seção Localização.
   * Deixe `value` vazio ('') para mostrar "a preencher".
   */
  access: [
    { label: 'Endereço', value: '' },
    { label: 'De São Paulo (capital)', value: '' },
    { label: 'Como chegar', value: '' },
    { label: 'Check-in e check-out', value: '' },
  ],
} as const

export const whatsappUrl = (message: string = site.whatsappMessage) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`

export const instagramUrl = `https://instagram.com/${site.instagram}`

export const nav = [
  { id: 'experiencia', label: 'A experiência' },
  { id: 'estrutura', label: 'Estrutura' },
  { id: 'canal', label: 'O canal' },
  { id: 'galeria', label: 'Galeria' },
  { id: 'localizacao', label: 'Localização' },
] as const

/**
 * VÍDEO DA PRIMEIRA DOBRA (drone de Cananéia)
 * Versões otimizadas geradas a partir de video_drone.mp4 (sem áudio, H.264, início rápido).
 * - desktop: 1920x1080 (~7 MB) para telas a partir de 1024px
 * - mobile: 1280x720 (~3,4 MB) para celulares e tablets
 * - poster: primeiro quadro em WebP, aparece na hora enquanto o vídeo carrega
 * Para trocar o vídeo, substitua os arquivos em public/video/ mantendo os nomes.
 * Deixe `enabled: false` para usar só a imagem.
 */
export const heroVideo = {
  enabled: true,
  desktop: 'video/hero-1080.mp4',
  mobile: 'video/hero-720.mp4',
  poster: 'video/hero-poster.webp',
  posterMobile: 'video/hero-poster-mobile.webp',
  alt: 'Vista aérea de Cananéia: casas à beira do canal, coqueiros e o mar ao fundo',
}

/**
 * Links e identificadores da página.
 *
 * PENDENTE: o link de convite do grupo VIP ainda não foi enviado pelo cliente.
 * Defina VITE_GROUP_URL (arquivo .env local e nas variáveis de ambiente da Vercel)
 * com o link no formato https://chat.whatsapp.com/XXXXXXXXXXXX
 */
export const GROUP_URL: string = import.meta.env.VITE_GROUP_URL ?? ''

export const isGroupLinkPending = !/^https:\/\/chat\.whatsapp\.com\/\w+/.test(GROUP_URL)

export const INSTAGRAM_URL = 'https://instagram.com/dubaiworld.oficial'
export const INSTAGRAM_HANDLE = '@dubaiworld.oficial'

/** Opcional: ID do Pixel da Meta. Sem ele, nenhum script de terceiros é carregado. */
export const META_PIXEL_ID: string = import.meta.env.VITE_META_PIXEL_ID ?? ''

export const COMPANY = {
  legalName: 'Luxscent Perfumes e Cosméticos Ltda',
  cnpj: '62.333.397/0001-90',
}

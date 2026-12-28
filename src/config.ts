/**
 * Links e identificadores da página.
 *
 * Link de convite do grupo VIP no WhatsApp, usado pelos três botões da página.
 * Para trocar sem mexer no código, defina VITE_GROUP_URL (.env ou variáveis da Vercel).
 */
export const GROUP_URL: string =
  import.meta.env.VITE_GROUP_URL || 'https://chat.whatsapp.com/Lh6Zyg2lvnzAMuBx5y8huY'

export const isGroupLinkPending = !/^https:\/\/chat\.whatsapp\.com\/\w+/.test(GROUP_URL)

export const INSTAGRAM_URL = 'https://instagram.com/dubaiworld.oficial'
export const INSTAGRAM_HANDLE = '@dubaiworld.oficial'

export const COMPANY = {
  legalName: 'Luxscent Perfumes e Cosméticos Ltda',
  cnpj: '62.333.397/0001-90',
}

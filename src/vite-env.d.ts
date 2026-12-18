/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Link de convite do grupo VIP (https://chat.whatsapp.com/...). */
  readonly VITE_GROUP_URL?: string
  /** ID do Pixel da Meta (opcional). */
  readonly VITE_META_PIXEL_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Link de convite do grupo VIP (https://chat.whatsapp.com/...). */
  readonly VITE_GROUP_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

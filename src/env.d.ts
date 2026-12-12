/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly PUBLIC_R2_BASE_URL: string;
  readonly PUBLIC_STREAM_SUBDOMAIN: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

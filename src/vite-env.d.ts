/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Optional override for the contact form endpoint (defaults to /contact.php). */
  readonly VITE_CONTACT_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

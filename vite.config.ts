import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { site } from './src/data/site.ts';

const escapeHtml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/**
 * Injects SEO / OpenGraph values from src/data/site.ts into index.html so the
 * brand identity lives in exactly one file.
 */
const siteMetaPlugin = (): Plugin => {
  const tokens: Record<string, string> = {
    SITE_TITLE: site.seo.title,
    SITE_DESCRIPTION: site.seo.description,
    SITE_NAME: site.fullName,
    SITE_URL: site.url.replace(/\/$/, ''),
    SITE_MONOGRAM: site.monogram,
    SITE_OG_TITLE: site.seo.ogTitle,
    SITE_OG_DESCRIPTION: site.seo.ogDescription,
  };
  return {
    name: 'site-meta',
    transformIndexHtml: (html) =>
      html.replace(/%(SITE_[A-Z_]+)%/g, (match, key: string) =>
        key in tokens ? escapeHtml(tokens[key]) : match,
      ),
  };
};

// Static build for cPanel shared hosting: everything (including public/.htaccess
// and public/contact.php) is emitted into dist/ and uploaded to public_html/.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss(), siteMetaPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: 'assets',
    sourcemap: false,
    target: 'es2020',
  },
});

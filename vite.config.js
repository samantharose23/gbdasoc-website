import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Link previews (Instagram, LinkedIn, iMessage) need the full web address of the share image.
// Set SITE_URL (for example https://gbdasoc.ca) in the hosting dashboard. Vercel and Netlify
// builds fall back to their own production address automatically.
const SITE_URL = (
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + process.env.VERCEL_PROJECT_PRODUCTION_URL) ||
  process.env.URL ||
  ''
).replace(/\/$/, '');

const siteUrl = () => ({
  name: 'site-url',
  transformIndexHtml: (html) => html.replaceAll('__SITE_URL__', SITE_URL),
});

export default defineConfig({
  plugins: [react(), siteUrl()],
});

// @ts-check
import { defineConfig, envField } from 'astro/config';

import sitemap from '@astrojs/sitemap';

import netlify from '@astrojs/netlify';

// https://astro.build/config
export default defineConfig({
  site: 'https://masteraccount.co',
  integrations: [sitemap()],
  // Skip local Edge Functions emulation (we don't use them; avoids a Deno error in dev)
  adapter: netlify({ devFeatures: { edgeFunctions: false } }),
  env: {
    schema: {
      SMTP_HOST: envField.string({ context: 'server', access: 'secret' }),
      SMTP_PORT: envField.number({ context: 'server', access: 'secret', default: 465 }),
      SMTP_USER: envField.string({ context: 'server', access: 'secret' }),
      SMTP_PASS: envField.string({ context: 'server', access: 'secret' }),
      CONTACT_TO: envField.string({ context: 'server', access: 'secret' }),
    },
  },
});
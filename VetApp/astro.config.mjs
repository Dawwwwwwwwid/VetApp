// @ts-check
import { defineConfig } from 'astro/config';

import db from '@astrojs/db';

import node from '@astrojs/node';

export default defineConfig({
  site: 'https://dawwwwwwwwid.github.io',
  base: '/VetApp',
  // Render pages on the server so logins and database writes work.
  output: 'server',
  integrations: [db()],

  adapter: node({
    mode: 'standalone',
  }),
});
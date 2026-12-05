// @ts-check
import { defineConfig } from 'astro/config';

import db from '@astrojs/db';

export default defineConfig({
  site: 'https://dawwwwwwwwid.github.io',
  base: '/VetApp',
  integrations: [db()],
});
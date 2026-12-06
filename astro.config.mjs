// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages (https://tenbentenkw-hue.github.io/ten/) での公開用設定。
  // 独自ドメイン/Cloudflare Pagesに移行する際は site を実際のドメインに、
  // base を "/" に変更する（src/utils/url.ts が base を参照しているため連動する）。
  site: "https://tenbentenkw-hue.github.io/ten",
  base: "/ten/",
  vite: {
    plugins: [tailwindcss()]
  }
});
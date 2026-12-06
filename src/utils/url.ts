// astro.config.mjs の `base`（GitHub Pagesのサブパス運用用）を踏まえて
// サイト内リンクの先頭に base を付与するヘルパー。
// カスタムドメイン運用時は base を "/" に戻せば、このファイルを変更せずそのまま動く。
export function url(path: string): string {
  const base = import.meta.env.BASE_URL;
  const trimmedBase = base.endsWith("/") ? base.slice(0, -1) : base;
  return path === "/" ? base : `${trimmedBase}${path}`;
}

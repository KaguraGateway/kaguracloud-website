# kaguracloud-website

https://kagura.cloud/ のサイトです。[Next.js](https://nextjs.org/) で静的ファイルに書き出し、Cloudflare Pages で配信します。

## 開発

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm lint
pnpm typecheck
pnpm build      # out/ に書き出す
```

ページの中身は `pages/index.tsx` にあります。

## Cloudflare Pages の設定

| 項目 | 値 |
| --- | --- |
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npx next build` |
| Build output directory | `out` |
| Build system version | 3 |

Node.js の版は `.node-version` で指定しています。環境変数 `NODE_VERSION` があるとそちらと食い違うので、設定しないでください。

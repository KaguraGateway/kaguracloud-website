/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // サーバー側の処理がないので、静的ファイルとして out/ に書き出す
  output: 'export',
  images: {
    unoptimized: true,
  }
}

module.exports = nextConfig

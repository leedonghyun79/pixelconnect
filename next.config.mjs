/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    inlineCss: true,
  },
  poweredByHeader: false,
  // Next 15.2+ streaming metadata 끔: 기본값이면 Daum·GPTBot·ClaudeBot·Perplexity 등
  // JS 안 돌리는 크롤러가 <title>/<meta>를 <body> 끝에서 받음. 칼럼 상세는 어차피
  // 본문도 fetchColumn을 기다리므로 head에 넣어도 TTFB 손해 거의 없음.
  htmlLimitedBots: /.*/,
  images: {
    domains: ['cdn.pixelconnect.co.kr'],
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
    ];
  },
};

export default nextConfig;

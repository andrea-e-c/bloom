/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow embedding in Squarespace via iframe
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Remove X-Frame-Options so Squarespace can embed us
          {
            key: 'X-Frame-Options',
            value: 'ALLOWALL',
          },
          // Or use CSP frame-ancestors instead (more modern)
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors *;",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

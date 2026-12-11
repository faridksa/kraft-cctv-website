/** @type {import('next').NextConfig} */
const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
];

const nextConfig = {
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  async redirects() {
    return [{ source: '/services/dvr-nvr-remote-monitoring', destination: '/services/cctv-camera-installation', permanent: true },
      { source: '/services/pos-kot-systems', destination: '/services/pos-systems', permanent: true },
      { source: '/services/fittings-accessories', destination: '/services', permanent: false }];
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      { source: '/images/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
    ];
  },
};

export default nextConfig;

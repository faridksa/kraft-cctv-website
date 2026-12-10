export default function manifest() {
  return {
    name: 'KRAFT Enterprises',
    short_name: 'KRAFT',
    description: 'CCTV and security solutions',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#0f1b2d',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}

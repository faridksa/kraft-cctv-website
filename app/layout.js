import './globals.css';
import { getContent } from '@/lib/store';

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0f1b2d' };

export async function generateMetadata() {
  const { business } = await getContent();
  const title = `${business.name} | CCTV, Biometric & Security Solutions in Mira Road & North Mumbai`;
  const description = 'CCTV camera installation, DVR/NVR set-up, biometric attendance, access control, automatic doors, repair and AMC in Mira Road, Bhayandar, Dahisar, Borivali and North Mumbai. Free site survey.';
  return {
    metadataBase: new URL(business.siteUrl || 'http://localhost:3000'),
    title: { default: title, template: `%s | ${business.name}` },
    description,
    openGraph: { title, description, siteName: business.name, images: ['/images/hero.jpg'], locale: 'en_IN', type: 'website' },
    twitter: { card: 'summary_large_image', title, description, images: ['/images/hero.jpg'] },
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

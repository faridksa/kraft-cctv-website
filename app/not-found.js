import Link from 'next/link';
import Logo from '@/components/Logo';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="notfound">
      <Logo />
      <h1>404</h1>
      <p>This page is not under surveillance. It does not exist.</p>
      <div>
        <Link href="/" className="btn btn--accent">Go to Home</Link>
        <Link href="/contact" className="btn btn--dark">Contact Us</Link>
      </div>
    </div>
  );
}

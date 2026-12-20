import Link from 'next/link';
export const metadata = { title: 'Page not found' };
export default function NotFound() {
  return (
    <div className="page-header" style={{ minHeight: '60vh' }}>
      <p className="eyebrow">404</p>
      <h1 className="page-title">Lost <em>frame.</em></h1>
      <p style={{ margin: '24px 0 32px', color: 'rgba(240,237,232,0.5)' }}>That page doesn&apos;t exist.</p>
      <Link className="btn-primary" href="/">Back home</Link>
    </div>
  );
}

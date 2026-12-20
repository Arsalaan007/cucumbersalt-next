import { site } from '@/config';
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-links">
        <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
        <a href={site.youtube} target="_blank" rel="noopener noreferrer">YouTube ↗</a>
      </div>
      <span className="footer-copy">
        © {new Date().getFullYear()} · Cucumbersaltmedia built by{' '}
        <a href="https://akwebdevelopers.com" target="_blank" rel="noopener noreferrer">akwebdevelopers.com</a>
      </span>
    </footer>
  );
}

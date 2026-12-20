import VideoGrid from '@/components/VideoGrid';
import films from '@/data/films.json';

export const metadata = { title: 'Videos', description: 'Films and campaigns by CucumberSalt.', alternates: { canonical: '/videos/' } };

export default function Videos() {
  return (
    <div className="page active">
      <VideoGrid films={films}>
        <p className="eyebrow">Motion</p>
        <h1 className="page-title">Video<br /><em>Stories</em></h1>
        <p style={{ fontSize: 13, color: 'rgba(240,237,232,0.4)', marginTop: 20, maxWidth: 380, lineHeight: 1.7 }}>Tap to watch. Every frame is intentional.</p>
      </VideoGrid>
    </div>
  );
}

import Link from 'next/link';
import Hero from '@/components/Hero';
import WorkList from '@/components/WorkList';
import home from '@/data/home.json';
import hero from '@/data/hero.json';

const words = ['Fashion', 'Automobile', 'Beauty', 'Lifestyle', 'Performance', 'Humor', 'Editorial', 'Commercial'];
const services = [
  ['01', 'Production House', 'End-to-end production for campaigns, editorials, and brand films — from concept to delivery.'],
  ['02', 'Creative Strategy', 'We find your brand voice, build visual frameworks, and design campaigns that resonate.'],
  ['03', 'Video Creation', 'From short-form social content to full brand films — cinematic storytelling that moves.'],
];

export default function Home() {
  const poster = Array.isArray(hero) ? hero[0] : hero;
  return (
    <div className="page active">
      <Hero poster={poster} />
      <div className="marquee-strip" aria-hidden="true">
        <div className="marquee-inner">
          {[0, 1].flatMap((k) => words.map((w) => <span key={`${k}-${w}`}>{w}</span>))}
        </div>
      </div>

      <div className="section" style={{ paddingBottom: 32 }}>
        <p className="eyebrow fade-up">What we do</p>
      </div>
      <div className="services-grid">
        {services.map(([n, name, desc], i) => (
          <div className="service-card fade-up" key={n} style={i ? { transitionDelay: `${i * 0.1}s` } : undefined}>
            <div className="service-body">
              <p className="service-num">{n}</p>
              <p className="service-name">{name}</p>
              <p className="service-desc">{desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="section" style={{ paddingTop: 100 }}>
        <div className="work-header fade-up" style={{ marginBottom: 56 }}>
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Our Work</h2>
          </div>
          <Link className="view-all" href="/print/">View all &rarr;</Link>
        </div>
        <WorkList items={home} />
      </div>

      <div className="about-strip">
        <div className="about-inner">
          <div className="fade-up">
            <p className="eyebrow">About</p>
            <h2 className="section-title" style={{ marginBottom: 24 }}>About<br />Cucumbersalt.</h2>
            <Link className="btn-primary" href="/connect/">Get in Touch</Link>
          </div>
          <div className="fade-up" style={{ transitionDelay: '0.15s' }}>
            <p className="about-quote"><strong>Our work starts by listening</strong> — discovering your vision and engaging in processes that are focused, effective and enjoyable.</p>
            <p className="about-quote" style={{ marginTop: 18, fontSize: 15 }}>Cucumbersalt creates new ways of reaching your audience, playing an integral part of the process all the way from concept to consumer. We help create a different future.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

import { ArrowDown, Phone } from 'lucide-react';

const stats = [
  { num: '15+', label: 'Godina iskustva' },
  { num: '500+', label: 'Zadovoljnih klijenata' },
  { num: '24/7', label: 'Dostupnost' },
  { num: '98%', label: 'Točnost dostave' },
];

export default function Hero() {
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0D1B2A 0%, #1A2E42 60%, #0D2137 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative blobs */}
      <div style={{
        position: 'absolute', top: '15%', left: '5%',
        width: 480, height: 480, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(242,101,34,.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '5%',
        width: 360, height: 360, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(36,59,85,.6) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Grid lines decoration */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '130px 24px 80px' }}>
        {/* Badge */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          background: 'rgba(242,101,34,.15)',
          border: '1px solid rgba(242,101,34,.35)',
          color: 'var(--orange-light)',
          fontSize: '.78rem', fontWeight: 700, letterSpacing: '.1em',
          textTransform: 'uppercase', padding: '8px 20px', borderRadius: 100,
          marginBottom: 28,
          animation: 'fadeInDown .7s ease both',
        }}>
          <Phone size={13} />
          Pouzdani partner za transport tereta
        </div>

        {/* Title */}
        <h1 style={{
          fontSize: 'clamp(2.6rem, 6.5vw, 5.2rem)',
          fontWeight: 900, color: '#fff', lineHeight: 1.07,
          marginBottom: 24,
          animation: 'fadeInUp .8s ease .15s both',
        }}>
          Vaš teret<br />
          <span style={{ color: 'var(--orange)' }}>naša odgovornost</span>
        </h1>

        {/* Description */}
        <p style={{
          fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
          color: 'rgba(255,255,255,.72)', maxWidth: 580, margin: '0 auto 44px',
          lineHeight: 1.75,
          animation: 'fadeInUp .8s ease .3s both',
        }}>
          Profesionalni cestovni transport tereta kamionima diljem
          Hrvatske i Europe. Točnost, sigurnost i pouzdanost na svakom kilometru.
        </p>

        {/* CTA buttons */}
        <div style={{
          display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap',
          marginBottom: 72,
          animation: 'fadeInUp .8s ease .45s both',
        }}>
          <button className="btn btn-primary" style={{ fontSize: '1rem', padding: '15px 32px' }}
            onClick={() => scrollTo('#kontakt')}>
            Zatražite besplatnu ponudu
          </button>
          <button className="btn btn-outline"
            onClick={() => scrollTo('#usluge')}>
            Naše usluge
          </button>
        </div>

        {/* Stats */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexWrap: 'wrap',
          background: 'rgba(255,255,255,.05)',
          border: '1px solid rgba(255,255,255,.1)',
          borderRadius: 20, padding: '28px 20px',
          backdropFilter: 'blur(8px)',
          gap: 0,
          animation: 'fadeInUp .8s ease .6s both',
        }}>
          {stats.map((s, i) => (
            <div key={s.num} style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 32px' }}>
                <span style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--orange)', lineHeight: 1 }}>{s.num}</span>
                <span style={{ fontSize: '.78rem', color: 'rgba(255,255,255,.55)', fontWeight: 500, marginTop: 4 }}>{s.label}</span>
              </div>
              {i < stats.length - 1 && (
                <div style={{ width: 1, height: 48, background: 'rgba(255,255,255,.12)' }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <button
        onClick={() => scrollTo('#usluge')}
        style={{
          position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)',
          background: 'none', border: 'none', cursor: 'pointer',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
          color: 'rgba(255,255,255,.45)', fontSize: '.72rem', letterSpacing: '.1em',
          textTransform: 'uppercase',
          animation: 'fadeIn 1s ease 1s both',
        }}>
        <span>Skrolaj dolje</span>
        <div style={{
          width: 18, height: 18,
          borderRight: '2px solid rgba(255,255,255,.35)',
          borderBottom: '2px solid rgba(255,255,255,.35)',
          transform: 'rotate(45deg)',
          animation: 'bounce 1.5s ease infinite',
        }} />
      </button>
    </section>
  );
}

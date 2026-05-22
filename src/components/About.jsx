import { CheckCircle2, Truck, Shield, MapPin, Clock } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const features = [
  { icon: <CheckCircle2 size={18} color="var(--orange)" />, text: 'Licencirani vozači s dugogodišnjim iskustvom' },
  { icon: <Truck size={18} color="var(--orange)" />, text: 'Moderna flota kamiona i prikolica Euro 6' },
  { icon: <MapPin size={18} color="var(--orange)" />, text: 'GPS praćenje svakog vozila u realnom vremenu' },
  { icon: <Shield size={18} color="var(--orange)" />, text: 'Potpuno osiguranje tereta – bez iznimke' },
  { icon: <Clock size={18} color="var(--orange)" />, text: 'Podrška i komunikacija 24/7' },
];

export default function About() {
  const leftRef = useScrollReveal(0);
  const rightRef = useScrollReveal(150);

  return (
    <section className="section section-dark" id="o-nama">
      <div className="container" style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'center',
      }}>

        {/* Visual */}
        <div ref={leftRef} style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: '100%', maxWidth: 460, height: 400,
            borderRadius: 24,
            background: 'linear-gradient(135deg, var(--navy-mid) 0%, var(--navy-light) 100%)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            overflow: 'hidden', position: 'relative',
            border: '1px solid rgba(255,255,255,.08)',
          }}>
            {/* Road animation */}
            <div style={{
              position: 'absolute', bottom: 0, left: 0, right: 0, height: 90,
              background: '#1a1a2e',
              borderTop: '2px solid rgba(242,101,34,.25)',
            }}>
              <div style={{
                position: 'absolute', top: '50%', left: 0, right: 0, height: 3,
                background: 'repeating-linear-gradient(90deg, rgba(242,101,34,.5) 0px, rgba(242,101,34,.5) 30px, transparent 30px, transparent 60px)',
                animation: 'roadMove 1.2s linear infinite',
              }} />
            </div>

            {/* Truck icon */}
            <div style={{ fontSize: '6rem', animation: 'truckSlide 3s ease-in-out infinite', zIndex: 1 }}>
              🚛
            </div>

            {/* Route dots */}
            {[...Array(3)].map((_, i) => (
              <div key={i} style={{
                position: 'absolute', top: `${25 + i * 15}%`, right: `${8 + i * 5}%`,
                width: 8, height: 8, borderRadius: '50%',
                background: 'var(--orange)', opacity: .6 - i * .15,
              }} />
            ))}
          </div>

          {/* Badge */}
          <div style={{
            position: 'absolute', bottom: -18, right: -18,
            background: 'var(--orange)', borderRadius: 14,
            padding: '18px 22px', display: 'flex', flexDirection: 'column', alignItems: 'center',
            boxShadow: '0 12px 40px rgba(242,101,34,.4)',
          }}>
            <span style={{ fontSize: '2.4rem', fontWeight: 900, color: '#fff', lineHeight: 1 }}>15</span>
            <span style={{ fontSize: '.72rem', fontWeight: 600, color: 'rgba(255,255,255,.9)', textAlign: 'center', lineHeight: 1.3 }}>
              Godina<br />iskustva
            </span>
          </div>
        </div>

        {/* Content */}
        <div ref={rightRef} style={{ color: 'rgba(255,255,255,.8)' }}>
          <span className="section-tag section-tag-light" style={{ marginBottom: 16, display: 'inline-block' }}>O tvrtki</span>
          <h2 className="section-title section-title-light" style={{ marginBottom: 20 }}>
            Pouzdani partner u transportu
          </h2>
          <p style={{ marginBottom: 16, fontSize: '1rem', lineHeight: 1.78, color: 'rgba(255,255,255,.72)' }}>
            Tvrtka Prijevoz Adžaga osnovana je s jednim ciljem – pružiti klijentima
            najpouzdaniji i najsigurniji prijevoz tereta na tržištu. Kroz godine rada
            izgradili smo reputaciju partnera kojemu se bezuvjetno može vjerovati.
          </p>
          <p style={{ marginBottom: 32, fontSize: '1rem', lineHeight: 1.78, color: 'rgba(255,255,255,.72)' }}>
            Naš tim iskusnih vozača i logističara osigurava da svaki teret stigne na
            odredište točno na vrijeme i u savršenom stanju, jer znamo da vaš posao
            ne čeka.
          </p>

          <ul style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 36 }}>
            {features.map(f => (
              <li key={f.text} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: '.95rem' }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 8,
                  background: 'rgba(242,101,34,.15)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>{f.icon}</div>
                {f.text}
              </li>
            ))}
          </ul>

          <button className="btn btn-primary"
            onClick={() => document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' })}>
            Surađujmo zajedno
          </button>
        </div>

        <style>{`@media(max-width:860px){
          #o-nama .container{ grid-template-columns:1fr!important; gap:48px!important; }
        }`}</style>
      </div>
    </section>
  );
}

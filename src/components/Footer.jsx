import { Truck, Phone, Mail, MapPin, ArrowUpCircle } from 'lucide-react';

const serviceLinks = [
  { label: 'Cjeloviti utovar (FTL)', href: '#usluge' },
  { label: 'Grupni prijevoz (LTL)', href: '#usluge' },
  { label: 'Međunarodni transport', href: '#usluge' },
  { label: 'Hladnjačarski prijevoz', href: '#usluge' },
  { label: 'Industrijski transport', href: '#usluge' },
  { label: 'Hitni prijevoz', href: '#usluge' },
];

const companyLinks = [
  { label: 'O nama', href: '#o-nama' },
  { label: 'Naša flota', href: '#flota' },
  { label: 'Zašto mi?', href: '#zasto-mi' },
  { label: 'Recenzije', href: '#recenzije' },
  { label: 'Kontakt', href: '#kontakt' },
];

export default function Footer() {
  const navTo = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: '#060E18', color: 'rgba(255,255,255,.55)' }}>
      {/* Main footer */}
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: '2fr 1fr 1fr 1.3fr',
        gap: 48, padding: '72px 24px 48px',
      }}>
        {/* Brand */}
        <div>
          <a href="#hero" onClick={e => navTo(e, '#hero')}
            style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
            <div style={{
              width: 40, height: 40, borderRadius: 10,
              background: 'linear-gradient(135deg, var(--orange), var(--orange-dark))',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Truck size={20} color="#fff" strokeWidth={2} />
            </div>
            <div>
              <div style={{ fontSize: '.95rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>Prijevoz Adžaga</div>
              <div style={{ fontSize: '.65rem', color: 'var(--orange)', fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase' }}>Cestovni transport</div>
            </div>
          </a>
          <p style={{ fontSize: '.88rem', lineHeight: 1.7, maxWidth: 260, marginBottom: 24 }}>
            Pouzdani partner za prijevoz tereta diljem Hrvatske i Europe. Sigurnost, točnost i profesionalnost na svakom kilometru.
          </p>
          <div style={{ display: 'flex', gap: 10 }}>
            {['FB', 'LI', 'IG'].map(s => (
              <div key={s} style={{
                width: 36, height: 36, borderRadius: 8,
                background: 'rgba(255,255,255,.06)',
                border: '1px solid rgba(255,255,255,.1)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '.72rem', fontWeight: 700, color: 'rgba(255,255,255,.5)',
                cursor: 'pointer', transition: 'all .2s',
              }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--orange)'; e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'var(--orange)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,.06)'; e.currentTarget.style.color = 'rgba(255,255,255,.5)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,.1)'; }}>
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 20 }}>
            Usluge
          </h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {serviceLinks.map(l => (
              <li key={l.label}>
                <a href={l.href} onClick={e => navTo(e, l.href)} style={{ fontSize: '.875rem', transition: 'color .2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--orange-light)'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.55)'}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 20 }}>
            Tvrtka
          </h4>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {companyLinks.map(l => (
              <li key={l.label}>
                <a href={l.href} onClick={e => navTo(e, l.href)} style={{ fontSize: '.875rem', transition: 'color .2s' }}
                  onMouseEnter={e => e.target.style.color = 'var(--orange-light)'}
                  onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.55)'}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ color: '#fff', fontSize: '.82rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: 20 }}>
            Kontakt
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { icon: <Phone size={14} />, value: '+385 91 234 5678', href: 'tel:+385912345678' },
              { icon: <Mail size={14} />, value: 'info@prijevoz-adzaga.hr', href: 'mailto:info@prijevoz-adzaga.hr' },
              { icon: <MapPin size={14} />, value: 'Hrvatska' },
            ].map(c => (
              <div key={c.value} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '.875rem' }}>
                <span style={{ color: 'var(--orange)', opacity: .8 }}>{c.icon}</span>
                {c.href
                  ? <a href={c.href} style={{ transition: 'color .2s' }}
                      onMouseEnter={e => e.target.style.color = 'var(--orange-light)'}
                      onMouseLeave={e => e.target.style.color = 'rgba(255,255,255,.55)'}>
                      {c.value}
                    </a>
                  : <span>{c.value}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,.07)' }}>
        <div className="container" style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 12, padding: '20px 24px',
          fontSize: '.8rem',
        }}>
          <span>© 2026 Prijevoz Adžaga. Sva prava pridržana.</span>
          <span>Cestovni transport · Hrvatska & Europa</span>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,.4)', display: 'flex', alignItems: 'center', gap: 6, fontSize: '.8rem', transition: 'color .2s' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--orange-light)'}
            onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,.4)'}>
            <ArrowUpCircle size={16} /> Na vrh
          </button>
        </div>
      </div>

      <style>{`@media(max-width:860px){ footer .container{ grid-template-columns:1fr 1fr !important; } } @media(max-width:500px){ footer .container{ grid-template-columns:1fr !important; } }`}</style>
    </footer>
  );
}

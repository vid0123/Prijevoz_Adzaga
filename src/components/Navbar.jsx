import { useState, useEffect } from 'react';
import { Menu, X, Truck } from 'lucide-react';

const links = [
  { href: '#usluge', label: 'Usluge' },
  { href: '#o-nama', label: 'O nama' },
  { href: '#flota', label: 'Flota' },
  { href: '#zasto-mi', label: 'Zašto mi?' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (e, href) => {
    e.preventDefault();
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      transition: 'all .3s ease',
      background: scrolled ? 'rgba(13,27,42,.97)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      boxShadow: scrolled ? '0 2px 24px rgba(0,0,0,.3)' : 'none',
    }}>
      <nav className="container" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 72,
      }}>
        {/* Logo */}
        <a href="#hero" onClick={e => handleNav(e, '#hero')} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 42, height: 42, borderRadius: 10,
            background: 'linear-gradient(135deg, var(--orange), var(--orange-dark))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <Truck size={22} color="#fff" strokeWidth={2} />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '1rem', fontWeight: 800, color: '#fff', lineHeight: 1.1 }}>
              Prijevoz Adžaga
            </span>
            <span style={{ fontSize: '.68rem', color: 'var(--orange-light)', fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase' }}>
              Cestovni transport
            </span>
          </div>
        </a>

        {/* Desktop links */}
        <ul style={{ display: 'flex', alignItems: 'center', gap: 4, listStyle: 'none' }}
          className="desktop-nav">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={e => handleNav(e, l.href)} style={{
                color: 'rgba(255,255,255,.82)', fontSize: '.9rem', fontWeight: 500,
                padding: '8px 14px', borderRadius: 6,
                transition: 'all .2s',
                display: 'block',
              }}
                onMouseEnter={e => { e.target.style.color = '#fff'; e.target.style.background = 'rgba(255,255,255,.1)'; }}
                onMouseLeave={e => { e.target.style.color = 'rgba(255,255,255,.82)'; e.target.style.background = 'transparent'; }}
              >{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#kontakt" onClick={e => handleNav(e, '#kontakt')} className="btn btn-primary"
              style={{ padding: '10px 20px', fontSize: '.88rem' }}>
              Kontaktirajte nas
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          aria-label="Izbornik"
          onClick={() => setOpen(o => !o)}
          style={{
            display: 'none', background: 'none', border: 'none', cursor: 'pointer',
            color: '#fff', padding: 6, borderRadius: 6,
          }}
          className="hamburger-btn">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: 'rgba(13,27,42,.98)', backdropFilter: 'blur(12px)',
          borderTop: '1px solid rgba(255,255,255,.08)',
          padding: '20px 24px 32px',
        }}>
          {[...links, { href: '#kontakt', label: 'Kontaktirajte nas' }].map(l => (
            <a key={l.href} href={l.href} onClick={e => handleNav(e, l.href)} style={{
              display: 'block', color: 'rgba(255,255,255,.85)', fontWeight: 500,
              padding: '14px 0', borderBottom: '1px solid rgba(255,255,255,.07)',
              fontSize: '.95rem',
            }}>{l.label}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 700px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}

import { useState, useEffect, useRef } from 'react';

function AnimatedNumber({ target, suffix = '' }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 2000;
        const start = performance.now();
        const tick = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          setVal(Math.floor(eased * target));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    }, { threshold: 0.4 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{val}{suffix}</span>;
}

const counters = [
  { label: 'Uspješnih isporuka', target: 12000, suffix: '+' },
  { label: 'Zadovoljnih klijenata', target: 500, suffix: '+' },
  { label: 'Km pređeno godišnje', target: 2, suffix: 'M+' },
  { label: 'Zemalja pokrivenosti', target: 28, suffix: '' },
];

export default function LiveCounter() {
  return (
    <div style={{
      background: 'linear-gradient(135deg, var(--orange) 0%, var(--orange-dark) 100%)',
      padding: '60px 0',
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 0,
      }}>
        {counters.map((c, i) => (
          <div key={c.label} style={{
            textAlign: 'center', padding: '20px 24px',
            borderRight: i < counters.length - 1 ? '1px solid rgba(255,255,255,.2)' : 'none',
          }}>
            <div style={{ fontSize: '2.6rem', fontWeight: 900, color: '#fff', lineHeight: 1 }}>
              <AnimatedNumber target={c.target} suffix={c.suffix} />
            </div>
            <div style={{ fontSize: '.82rem', color: 'rgba(255,255,255,.8)', fontWeight: 500, marginTop: 6 }}>
              {c.label}
            </div>
          </div>
        ))}
      </div>
      <style>{`@media(max-width:600px){ .counter-grid div { border-right: none !important; border-bottom: 1px solid rgba(255,255,255,.15); } }`}</style>
    </div>
  );
}

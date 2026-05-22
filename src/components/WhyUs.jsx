import { Target, BadgeEuro, MapPin, ShieldCheck, Headphones, Leaf } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const reasons = [
  {
    icon: <Target size={26} color="var(--orange)" />,
    num: '01',
    title: 'Točnost dostave 98%',
    desc: 'Dostavimo na dogovoreno mjesto i u dogovoreno vrijeme. Pratimo svaki teret i proaktivno komuniciramo o statusu.',
  },
  {
    icon: <BadgeEuro size={26} color="var(--orange)" />,
    num: '02',
    title: 'Transparentne cijene',
    desc: 'Bez skrivenih troškova i iznenađenja. Dobivate jasnu kalkulaciju unaprijed, a dogovorena cijena ostaje fiksna.',
  },
  {
    icon: <MapPin size={26} color="var(--orange)" />,
    num: '03',
    title: 'Praćenje u realnom vremenu',
    desc: 'U svakom trenutku znate gdje se vaš teret nalazi zahvaljujući GPS sustavu praćenja integriranom u sva naša vozila.',
  },
  {
    icon: <ShieldCheck size={26} color="var(--orange)" />,
    num: '04',
    title: 'Osigurani tereti',
    desc: 'Svaka pošiljka je u potpunosti osigurana. Vaša roba je u sigurnim rukama od ukrcaja do konačne isporuke.',
  },
  {
    icon: <Headphones size={26} color="var(--orange)" />,
    num: '05',
    title: 'Podrška 24/7',
    desc: 'Naš tim uvijek je dostupan – za pitanja, hitne situacije ili izmjene rasporeda. Uvijek na liniji, uvijek spremni.',
  },
  {
    icon: <Leaf size={26} color="var(--orange)" />,
    num: '06',
    title: 'Ekološka odgovornost',
    desc: 'Vozimo modernim Euro 6 vozilima i optimiziramo rute kako bismo smanjili emisije CO₂ i ekološki otisak.',
  },
];

function WhyCard({ reason, index }) {
  const ref = useScrollReveal(index * 90);
  return (
    <div ref={ref} style={{
      background: 'rgba(255,255,255,.05)',
      border: '1px solid rgba(255,255,255,.09)',
      borderRadius: 20, padding: '34px 28px',
      transition: 'all .25s ease',
      position: 'relative', overflow: 'hidden',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,.08)';
        e.currentTarget.style.borderColor = 'rgba(242,101,34,.45)';
        e.currentTarget.style.transform = 'translateY(-5px)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = 'rgba(255,255,255,.05)';
        e.currentTarget.style.borderColor = 'rgba(255,255,255,.09)';
        e.currentTarget.style.transform = 'none';
      }}>

      {/* Number watermark */}
      <div style={{
        position: 'absolute', top: 12, right: 16,
        fontSize: '3.5rem', fontWeight: 900,
        color: 'rgba(242,101,34,.12)', lineHeight: 1,
        userSelect: 'none',
      }}>{reason.num}</div>

      <div style={{
        width: 50, height: 50, borderRadius: 12,
        background: 'rgba(242,101,34,.15)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        marginBottom: 20,
      }}>{reason.icon}</div>

      <h3 style={{ fontWeight: 700, fontSize: '1rem', color: '#fff', marginBottom: 10 }}>
        {reason.title}
      </h3>
      <p style={{ color: 'rgba(255,255,255,.62)', fontSize: '.9rem', lineHeight: 1.7 }}>
        {reason.desc}
      </p>
    </div>
  );
}

export default function WhyUs() {
  return (
    <section className="section section-dark" id="zasto-mi">
      <div className="container">
        <div className="section-header">
          <span className="section-tag section-tag-light">Naše prednosti</span>
          <h2 className="section-title section-title-light">Zašto odabrati Prijevoz Adžaga?</h2>
          <p className="section-desc section-desc-light">
            Više od 15 godina gradimo povjerenje kroz dosljednost, profesionalnost i predanost klijentima
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 20,
        }}>
          {reasons.map((r, i) => <WhyCard key={r.num} reason={r} index={i} />)}
        </div>
      </div>
    </section>
  );
}

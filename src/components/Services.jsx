import { Factory, Package, Truck, Globe, Thermometer, Zap } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const services = [
  {
    icon: <Truck size={32} color="var(--orange)" />,
    title: 'Cjeloviti utovar (FTL)',
    desc: 'Cijeli kamion rezerviran isključivo za vaš teret. Maksimalna fleksibilnost, brza isporuka i potpuna sigurnost tereta od ukrcaja do odredišta.',
    tags: ['Do 24t', 'Direktna dostava', 'GPS praćenje'],
  },
  {
    icon: <Package size={32} color="var(--orange)" />,
    title: 'Grupni prijevoz (LTL)',
    desc: 'Optimiziran prijevoz manjih pošiljki uz dijeljenje prostora kamiona. Isplativo rješenje za manje količine tereta bez kompromisa u kvaliteti.',
    tags: ['Ekonomično', 'Fleksibilno', 'Ekološki'],
    featured: true,
  },
  {
    icon: <Globe size={32} color="var(--orange)" />,
    title: 'Međunarodni transport',
    desc: 'Pouzdani prijevoz tereta kroz cijelu Europu. Brinemo o kompletnoj carinskoj dokumentaciji i pratimo propise svake države tranzita.',
    tags: ['Cijela Europa', 'Carinska docs.', 'Praćenje'],
  },
  {
    icon: <Thermometer size={32} color="var(--orange)" />,
    title: 'Hladnjačarski prijevoz',
    desc: 'Transport temperaturno osjetljive robe u kontroliranim uvjetima. Prehrambeni proizvodi, farmaceutika i sve što zahtijeva preciznu temperaturu.',
    tags: ['-25°C do +25°C', 'HACCP', 'Non-stop monitor'],
  },
  {
    icon: <Factory size={32} color="var(--orange)" />,
    title: 'Industrijski transport',
    desc: 'Prijevoz teških strojeva, industrijske opreme i nestandardnih tereta. Raspolažemo specijalnim vozilima i svim potrebnim dozvolama.',
    tags: ['Teški tereti', 'Specijalna vozila', 'Dozvole'],
  },
  {
    icon: <Zap size={32} color="var(--orange)" />,
    title: 'Hitni prijevoz',
    desc: 'Kada je svaki sat bitan – reagiramo odmah. Ekspresna dostava 24/7 za hitne situacije koje ne trpe odgodu.',
    tags: ['24/7', 'Brz odgovor', 'Prioritetno'],
  },
];

function ServiceCard({ service, index }) {
  const ref = useScrollReveal(index * 80);
  return (
    <div ref={ref} style={{
      background: '#fff',
      border: service.featured ? '1.5px solid var(--orange)' : '1.5px solid var(--gray-200)',
      borderRadius: 20,
      padding: '36px 30px',
      position: 'relative',
      transition: 'all .25s ease',
      boxShadow: service.featured ? '0 0 0 1px var(--orange), var(--shadow-md)' : 'none',
      display: 'flex', flexDirection: 'column', gap: 0,
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,.14)';
        e.currentTarget.style.borderColor = 'var(--orange)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = service.featured ? '0 0 0 1px var(--orange), 0 8px 32px rgba(0,0,0,.12)' : 'none';
        e.currentTarget.style.borderColor = service.featured ? 'var(--orange)' : 'var(--gray-200)';
      }}>

      {/* Top accent line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 3,
        background: service.featured ? 'var(--orange)' : 'var(--gray-200)',
        borderRadius: '20px 20px 0 0',
        transition: 'background .25s',
      }} />

      {service.featured && (
        <span style={{
          position: 'absolute', top: 18, right: 18,
          background: 'var(--orange)', color: '#fff',
          fontSize: '.68rem', fontWeight: 700, letterSpacing: '.06em',
          textTransform: 'uppercase', padding: '4px 12px', borderRadius: 100,
        }}>Najpopularnije</span>
      )}

      <div style={{ marginBottom: 20, marginTop: 8 }}>{service.icon}</div>
      <h3 style={{ fontSize: '1.08rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 10 }}>
        {service.title}
      </h3>
      <p style={{ color: 'var(--text-light)', fontSize: '.93rem', lineHeight: 1.7, marginBottom: 20, flexGrow: 1 }}>
        {service.desc}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {service.tags.map(t => (
          <span key={t} style={{
            background: 'rgba(242,101,34,.08)', color: 'var(--orange)',
            fontSize: '.7rem', fontWeight: 600, padding: '4px 10px', borderRadius: 100,
          }}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export default function Services() {
  return (
    <section className="section" id="usluge">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Što nudimo</span>
          <h2 className="section-title">Naše usluge</h2>
          <p className="section-desc">
            Pružamo kompletna logistička rješenja prilagođena vašim potrebama – od malih pošiljki do kompleksnih industrijskih transporta
          </p>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 24,
        }}>
          {services.map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
        </div>
      </div>
    </section>
  );
}

import { Truck, Thermometer, Package, Construction } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const vehicles = [
  {
    emoji: '🚛',
    icon: <Truck size={28} color="var(--orange)" />,
    name: 'Šleper s ceradom',
    capacity: 'Nosivost do 24 t',
    volume: 'Do 100 m³',
    specs: ['Euro 6', 'GPS praćenje', 'ADR oprema', 'Klizna cerrada'],
    color: '#FF8C42',
  },
  {
    emoji: '❄️',
    icon: <Thermometer size={28} color="#38BDF8" />,
    name: 'Hladnjačarsko vozilo',
    capacity: 'Nosivost do 22 t',
    volume: '-25°C do +25°C',
    specs: ['Dual-temp zona', 'GPS praćenje', 'HACCP certif.', 'Non-stop nadzor'],
    color: '#38BDF8',
  },
  {
    emoji: '📦',
    icon: <Package size={28} color="var(--orange)" />,
    name: 'Kamion s kutijom',
    capacity: 'Nosivost do 12 t',
    volume: 'Hidraulični lift',
    specs: ['Euro 6', 'GPS praćenje', 'Hidraulični lift', 'Zatvoreni prostor'],
    color: '#F59E0B',
  },
  {
    emoji: '🏗️',
    icon: <Construction size={28} color="#A78BFA" />,
    name: 'Tegljač + niska platf.',
    capacity: 'Nosivost do 60 t',
    volume: 'Nestandardni tereti',
    specs: ['Posebne dozvole', 'Eskort usluga', 'Pilot praćenje', 'Po mjeri'],
    color: '#A78BFA',
  },
];

function FleetCard({ vehicle, index }) {
  const ref = useScrollReveal(index * 100);
  return (
    <div ref={ref} style={{
      background: '#fff',
      border: '1.5px solid var(--gray-200)',
      borderRadius: 20, padding: 28,
      transition: 'all .25s ease',
      position: 'relative', overflow: 'hidden',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,.12)';
        e.currentTarget.style.borderColor = vehicle.color;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = 'var(--gray-200)';
      }}>

      {/* Accent corner */}
      <div style={{
        position: 'absolute', top: 0, right: 0,
        width: 80, height: 80,
        background: `${vehicle.color}0D`,
        borderBottomLeftRadius: '100%',
      }} />

      {/* Emoji */}
      <div style={{ fontSize: '3rem', marginBottom: 16, lineHeight: 1 }}>{vehicle.emoji}</div>

      <h3 style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--navy)', marginBottom: 4 }}>
        {vehicle.name}
      </h3>
      <p style={{ color: vehicle.color, fontWeight: 600, fontSize: '.875rem', marginBottom: 4 }}>
        {vehicle.capacity}
      </p>
      <p style={{ color: 'var(--text-light)', fontSize: '.82rem', marginBottom: 16 }}>
        {vehicle.volume}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {vehicle.specs.map(s => (
          <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '.82rem', color: 'var(--gray-800)' }}>
            <div style={{ width: 5, height: 5, borderRadius: '50%', background: vehicle.color, flexShrink: 0 }} />
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Fleet() {
  return (
    <section className="section section-gray" id="flota">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Naši kamioni</span>
          <h2 className="section-title">Moderna flota vozila</h2>
          <p className="section-desc">
            Svako vozilo redovito se servisira i opremljeno je najsuvremenijom tehnologijom za siguran prijevoz
          </p>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: 20,
        }}>
          {vehicles.map((v, i) => <FleetCard key={v.name} vehicle={v} index={i} />)}
        </div>

        {/* Bottom banner */}
        <div style={{
          marginTop: 48, padding: '32px 40px',
          background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-mid) 100%)',
          borderRadius: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 20,
        }}>
          <div>
            <h3 style={{ color: '#fff', fontWeight: 700, fontSize: '1.15rem', marginBottom: 4 }}>
              Trebate specijalno vozilo?
            </h3>
            <p style={{ color: 'rgba(255,255,255,.65)', fontSize: '.9rem' }}>
              Kontaktirajte nas i zajedno ćemo pronaći optimalno rješenje za vaš teret.
            </p>
          </div>
          <button className="btn btn-primary"
            onClick={() => document.querySelector('#kontakt')?.scrollIntoView({ behavior: 'smooth' })}>
            Upit za prijevoz
          </button>
        </div>
      </div>
    </section>
  );
}

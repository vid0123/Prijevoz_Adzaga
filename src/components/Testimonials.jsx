import { Star, Quote } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const testimonials = [
  {
    stars: 5,
    text: 'Surađujemo s Prijevozom Adžaga već 5 godina. Uvijek točni, uvijek profesionalni. Dostavili su nam hitnu pošiljku u nedjelju u 3 ujutro bez ijedne pritužbe. Pravi poslovni partner!',
    name: 'Marko Kovačević',
    role: 'Direktor, Kovačević d.o.o.',
    initials: 'MK',
    color: '#F26522',
  },
  {
    stars: 5,
    text: 'Hitni prijevoz u roku 2 sata! Spasili su nam produkcijsku liniju. Odlična komunikacija, GPS praćenje u realnom vremenu i profesionalni vozači. Preporučujem svima.',
    name: 'Ana Horvat',
    role: 'Voditeljica logistike, TehnoTrans d.d.',
    initials: 'AH',
    color: '#38BDF8',
  },
  {
    stars: 5,
    text: 'Hladnjačarski transport farmaceutike zahtijeva savršenu preciznost. Adžaga to isporučuje svaki put – temperatura konstantna, dokumentacija besprijekorna.',
    name: 'Dr. Ivan Babić',
    role: 'Menadžer opskrbnog lanca, PharmaLogis',
    initials: 'IB',
    color: '#A78BFA',
  },
  {
    stars: 5,
    text: 'Prenijeli su naše CNC strojeve vrijedne nekoliko milijuna kuna bez ijedne ogrebotine. Profesionalnost na najvišoj razini, transparentne cijene i izvrsna komunikacija.',
    name: 'Tomislav Šimić',
    role: 'Vlasnik, Šimić Metali',
    initials: 'TŠ',
    color: '#34D399',
  },
];

function TestimonialCard({ testimonial, index }) {
  const ref = useScrollReveal(index * 90);
  return (
    <div ref={ref} style={{
      background: '#fff',
      border: '1.5px solid var(--gray-200)',
      borderRadius: 20, padding: 32,
      transition: 'all .25s ease',
      display: 'flex', flexDirection: 'column',
      position: 'relative',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-5px)';
        e.currentTarget.style.boxShadow = '0 20px 60px rgba(0,0,0,.1)';
        e.currentTarget.style.borderColor = testimonial.color;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'none';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = 'var(--gray-200)';
      }}>

      {/* Quote icon */}
      <div style={{ marginBottom: 16 }}>
        <Quote size={28} color={testimonial.color} style={{ opacity: .7 }} />
      </div>

      {/* Stars */}
      <div style={{ display: 'flex', gap: 3, marginBottom: 14 }}>
        {[...Array(testimonial.stars)].map((_, i) => (
          <Star key={i} size={15} fill="#F59E0B" color="#F59E0B" />
        ))}
      </div>

      <p style={{ color: 'var(--text-light)', fontSize: '.93rem', lineHeight: 1.72, marginBottom: 24, flexGrow: 1 }}>
        "{testimonial.text}"
      </p>

      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{
          width: 44, height: 44, borderRadius: '50%',
          background: `linear-gradient(135deg, ${testimonial.color}, ${testimonial.color}cc)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: '#fff', fontWeight: 700, fontSize: '.82rem', flexShrink: 0,
        }}>{testimonial.initials}</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: '.92rem', color: 'var(--navy)' }}>{testimonial.name}</div>
          <div style={{ fontSize: '.78rem', color: 'var(--gray-600)' }}>{testimonial.role}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="section" id="recenzije">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Recenzije klijenata</span>
          <h2 className="section-title">Što kažu naši partneri</h2>
          <p className="section-desc">Povjerenje gradimo jednim transportom, a čuvamo ga godinama suradnje</p>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 22,
        }}>
          {testimonials.map((t, i) => <TestimonialCard key={t.name} testimonial={t} index={i} />)}
        </div>
      </div>
    </section>
  );
}

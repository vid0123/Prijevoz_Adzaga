import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

const contactItems = [
  {
    icon: <Phone size={20} color="var(--orange)" />,
    label: 'Telefon',
    value: '+385 91 234 5678',
    href: 'tel:+385912345678',
  },
  {
    icon: <Mail size={20} color="var(--orange)" />,
    label: 'Email',
    value: 'info@prijevoz-adzaga.hr',
    href: 'mailto:info@prijevoz-adzaga.hr',
  },
  {
    icon: <MapPin size={20} color="var(--orange)" />,
    label: 'Sjedište',
    value: 'Hrvatska',
  },
  {
    icon: <Clock size={20} color="var(--orange)" />,
    label: 'Radno vrijeme',
    value: 'Pon–Pet 07:00–19:00 · Hitno 24/7',
  },
];

const serviceOptions = [
  'Cjeloviti utovar (FTL)',
  'Grupni prijevoz (LTL)',
  'Međunarodni transport',
  'Hladnjačarski prijevoz',
  'Industrijski transport',
  'Hitni prijevoz',
];

const inputStyle = {
  padding: '12px 16px', borderRadius: 8,
  border: '1.5px solid var(--gray-200)',
  fontFamily: 'inherit', fontSize: '.94rem', color: 'var(--text)',
  outline: 'none', width: '100%', background: '#fff',
  transition: 'border-color .2s, box-shadow .2s',
};

function Field({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <label style={{ fontSize: '.78rem', fontWeight: 700, color: 'var(--gray-800)', textTransform: 'uppercase', letterSpacing: '.04em' }}>
        {label}
      </label>
      {children}
    </div>
  );
}

export default function Contact() {
  const leftRef = useScrollReveal(0);
  const rightRef = useScrollReveal(150);
  const [status, setStatus] = useState('idle'); // idle | sending | done
  const [form, setForm] = useState({ ime: '', tvrtka: '', email: '', telefon: '', usluga: '', poruka: '' });

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const handleFocus = e => { e.target.style.borderColor = 'var(--orange)'; e.target.style.boxShadow = '0 0 0 3px rgba(242,101,34,.12)'; };
  const handleBlur = e => { e.target.style.borderColor = 'var(--gray-200)'; e.target.style.boxShadow = 'none'; };

  const handleSubmit = e => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => { setStatus('done'); setForm({ ime: '', tvrtka: '', email: '', telefon: '', usluga: '', poruka: '' }); }, 1400);
    setTimeout(() => setStatus('idle'), 7000);
  };

  return (
    <section className="section section-dark" id="kontakt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag section-tag-light">Kontaktirajte nas</span>
          <h2 className="section-title section-title-light">Zatražite ponudu</h2>
          <p className="section-desc section-desc-light">
            Javite nam se – odgovaramo unutar 2 sata radnim danom
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 1.7fr', gap: 56, alignItems: 'start',
        }}>
          {/* Info */}
          <div ref={leftRef} style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {contactItems.map(item => (
              <div key={item.label} style={{
                display: 'flex', gap: 16, alignItems: 'flex-start',
                padding: '20px 0', borderBottom: '1px solid rgba(255,255,255,.07)',
              }}>
                <div style={{
                  width: 46, height: 46, borderRadius: 10,
                  background: 'rgba(242,101,34,.14)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>{item.icon}</div>
                <div>
                  <div style={{ fontSize: '.75rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--gray-400)', marginBottom: 4 }}>
                    {item.label}
                  </div>
                  {item.href
                    ? <a href={item.href} style={{ color: '#fff', fontWeight: 500, fontSize: '.95rem', transition: 'color .2s' }}
                        onMouseEnter={e => e.target.style.color = 'var(--orange-light)'}
                        onMouseLeave={e => e.target.style.color = '#fff'}>
                        {item.value}
                      </a>
                    : <span style={{ color: 'rgba(255,255,255,.8)', fontSize: '.95rem' }}>{item.value}</span>
                  }
                </div>
              </div>
            ))}

            {/* CTA box */}
            <div style={{
              marginTop: 28, background: 'rgba(242,101,34,.12)',
              border: '1px solid rgba(242,101,34,.28)',
              borderRadius: 14, padding: 24, textAlign: 'center',
            }}>
              <p style={{ color: 'rgba(255,255,255,.8)', fontSize: '.9rem', marginBottom: 14 }}>
                Trebate hitan prijevoz?<br />
                <strong style={{ color: '#fff' }}>Nazovite odmah!</strong>
              </p>
              <a href="tel:+385912345678" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                <Phone size={16} />
                +385 91 234 5678
              </a>
            </div>
          </div>

          {/* Form */}
          <div ref={rightRef} style={{
            background: '#fff', borderRadius: 20, padding: '40px',
            boxShadow: '0 20px 60px rgba(0,0,0,.2)',
          }}>
            {status === 'done' ? (
              <div style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                justifyContent: 'center', gap: 16, padding: '60px 0', textAlign: 'center',
              }}>
                <div style={{
                  width: 72, height: 72, borderRadius: '50%',
                  background: '#D1FAE5', display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <CheckCircle2 size={36} color="#059669" />
                </div>
                <h3 style={{ fontWeight: 700, fontSize: '1.2rem', color: 'var(--navy)' }}>
                  Hvala na upitu!
                </h3>
                <p style={{ color: 'var(--text-light)', fontSize: '.95rem' }}>
                  Vaša poruka je primljena. Javit ćemo vam se unutar 2 sata radnim danom.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <Field label="Ime i prezime *">
                    <input style={inputStyle} name="ime" value={form.ime} required
                      placeholder="Ivan Horvat" onChange={handleChange}
                      onFocus={handleFocus} onBlur={handleBlur} />
                  </Field>
                  <Field label="Tvrtka">
                    <input style={inputStyle} name="tvrtka" value={form.tvrtka}
                      placeholder="Vaša tvrtka d.o.o." onChange={handleChange}
                      onFocus={handleFocus} onBlur={handleBlur} />
                  </Field>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <Field label="Email *">
                    <input style={inputStyle} type="email" name="email" value={form.email} required
                      placeholder="ivan@tvrtka.hr" onChange={handleChange}
                      onFocus={handleFocus} onBlur={handleBlur} />
                  </Field>
                  <Field label="Telefon">
                    <input style={inputStyle} type="tel" name="telefon" value={form.telefon}
                      placeholder="+385 91 ..." onChange={handleChange}
                      onFocus={handleFocus} onBlur={handleBlur} />
                  </Field>
                </div>
                <Field label="Vrsta usluge">
                  <select style={inputStyle} name="usluga" value={form.usluga}
                    onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur}>
                    <option value="">Odaberite uslugu...</option>
                    {serviceOptions.map(o => <option key={o}>{o}</option>)}
                  </select>
                </Field>
                <Field label="Poruka *">
                  <textarea style={{ ...inputStyle, resize: 'vertical', minHeight: 120 }}
                    name="poruka" value={form.poruka} required
                    placeholder="Opišite vaše potrebe – polazište, odredište, vrsta i količina tereta..."
                    onChange={handleChange} onFocus={handleFocus} onBlur={handleBlur} />
                </Field>
                <button type="submit" className="btn btn-primary"
                  disabled={status === 'sending'}
                  style={{ width: '100%', gap: 10, opacity: status === 'sending' ? .7 : 1 }}>
                  {status === 'sending'
                    ? <><span style={{ display: 'inline-block', width: 16, height: 16, border: '2px solid rgba(255,255,255,.4)', borderTopColor: '#fff', borderRadius: '50%', animation: 'spin .8s linear infinite' }} /> Šalje se...</>
                    : <><Send size={16} /> Pošaljite upit</>}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:860px){
          #kontakt .container > div { grid-template-columns:1fr !important; }
        }
        @media(max-width:500px){
          #kontakt form > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns:1fr !important; }
        }
      `}</style>
    </section>
  );
}

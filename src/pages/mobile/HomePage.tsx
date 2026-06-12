import { DrinkCarousel } from '../../components/Home/DrinkCarousel';

export default function HomePage() {
  return (
    <div style={{ background: '#3C3A37', minHeight: '100%' }}>
      {/* Brand header */}
      <div className="px-6 pt-6 pb-2">
        <p style={{ fontFamily: "'Montserrat', sans-serif", fontSize: '10px', letterSpacing: '0.5em', color: '#7A6A5E', textTransform: 'uppercase', textAlign: 'center', marginBottom: '10px' }}>
          Curated Collection
        </p>
        <div style={{ borderTop: '1px solid rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.07)', margin: '0 0 10px' }} />
        <p style={{ fontFamily: "'Cinzel', serif", fontSize: '12px', letterSpacing: '0.35em', color: '#B89070', textTransform: 'uppercase', textAlign: 'center', textShadow: '0 1px 2px rgba(0,0,0,0.4)', marginBottom: '10px' }}>
          TODAY'S PICK
        </p>
        <div style={{ borderTop: '1px solid rgba(0,0,0,0.4)', borderBottom: '1px solid rgba(255,255,255,0.07)' }} />
      </div>

      {/* Carousel */}
      <DrinkCarousel />
    </div>
  );
}

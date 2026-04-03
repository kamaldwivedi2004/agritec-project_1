import React from 'react';

const PARTNERS = [
  'Clandestine', 'Command+R', 'Foresight', 'BuildingBlocks',
  'Biosynthesia', 'EcoGrow Ltd', 'AgriTech', 'GreenHarvest',
  'TerraFarm', 'AgroVision', 'CropSmart', 'NatureCore',
];

// Brush-stroke clip path shared by top and bottom edge dividers
const BRUSH_TOP =
  'polygon(0 60%,2% 10%,5% 55%,8% 15%,12% 60%,16% 20%,20% 65%,24% 15%,28% 60%,32% 20%,36% 65%,40% 15%,44% 55%,48% 10%,52% 60%,56% 18%,60% 65%,64% 22%,68% 60%,72% 18%,76% 65%,80% 18%,84% 60%,88% 22%,92% 60%,96% 22%,100% 62%,100% 0,0 0)';

const BRUSH_BTM =
  'polygon(0 40%,2% 85%,5% 48%,8% 82%,12% 44%,16% 78%,20% 42%,24% 80%,28% 46%,32% 78%,36% 42%,40% 82%,44% 48%,48% 88%,52% 46%,56% 82%,60% 42%,64% 78%,68% 46%,72% 82%,76% 42%,80% 80%,84% 46%,88% 78%,92% 44%,96% 78%,100% 42%,100% 100%,0 100%)';

export default function Partners() {
  return (
    <section className="relative overflow-hidden" style={{ background: '#fff' }}>

      {/* ── White brush stroke — TOP edge (covers the seam above) ── */}
      <div
        className="absolute top-0 left-0 right-0 z-10 pointer-events-none"
        style={{ height: 56, background: '#fff', clipPath: BRUSH_TOP }}
      />

      {/* ── Full-bleed background image at ~35% opacity ─────────── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'url(https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1600&q=80&auto=format)',
          backgroundSize: 'cover',
          backgroundPosition: 'center 60%',
          opacity: 0.35,
        }}
      />

      {/* ── Very-light green tint over image ─────────────────────── */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(240,250,243,0.55)' }}
      />

      {/* ── Content ───────────────────────────────────────────────── */}
      <div className="relative z-10 py-14">

        {/* Heading */}
        <p className="text-center font-medium text-sm tracking-wide mb-8" style={{ color: '#1a5c2e' }}>
          Trusted by{' '}
          <strong style={{ color: '#0d3b1e', fontWeight: 800 }}>9,840</strong>{' '}
          agriculture companies around the globe!
        </p>

        {/* Infinite marquee — logos scroll left */}
        <div className="overflow-hidden">
          <div className="marquee-track">
            {[...PARTNERS, ...PARTNERS].map((name, i) => (
              <div
                key={i}
                className="flex items-center flex-shrink-0"
                style={{ padding: '0 3rem' }}
              >
                <span
                  className="whitespace-nowrap select-none cursor-pointer transition-all duration-300"
                  style={{
                    fontFamily: '"DM Sans", sans-serif',
                    fontWeight: 700,
                    fontSize: '1.15rem',
                    color: 'rgba(13,59,30,0.55)',
                    letterSpacing: '-0.01em',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.color = '#0d3b1e';
                    e.currentTarget.style.transform = 'scale(1.06)';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.color = 'rgba(13,59,30,0.55)';
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                >
                  {name}
                </span>

                {/* Decorative separator dot */}
                <span
                  style={{
                    display: 'inline-block',
                    width: 5,
                    height: 5,
                    borderRadius: '50%',
                    background: '#e8b800',
                    marginLeft: '3rem',
                    opacity: 0.7,
                    flexShrink: 0,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── White brush stroke — BOTTOM edge ─────────────────────── */}
      <div
        className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none"
        style={{ height: 56, background: '#fff', clipPath: BRUSH_BTM }}
      />
    </section>
  );
}

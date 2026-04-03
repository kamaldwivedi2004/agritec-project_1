import React from 'react';
import IMGS from '../constants/images';
import { LeafIcon, ArrowRight } from './Icons';

const features = [
  {
    emoji: '👨‍🌾',
    title: 'Always support farmers',
    desc: 'Farmers strengthen their soil health while increasing crop yields & profitability.',
  },
  {
    emoji: '♻️',
    title: 'Power of regeneration',
    desc: 'Shifting agriculture from being a carbon emitter to a powerful carbon sink.',
  },
];

export default function About() {
  return (
    <section className="bg-white" id="about">
      {/*
        ── Layout trick ────────────────────────────────────────────────────
        The outer wrapper is a flex row.
        Left col  → position: sticky, top: navbar height (~72px).
                    It stays pinned while the right col scrolls past it.
        Right col → normal flow, taller than the left → drives the scroll.
        On mobile (<lg) we stack them normally (no sticky).
        ────────────────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-14 lg:gap-20">

          {/* ── STICKY IMAGE COLUMN ─────────────────────────────────── */}
          <div className="lg:w-1/2 flex-shrink-0">
            {/* The sticky wrapper sits inside the column so it only sticks
                while the section's content is in view */}
            <div
              className="reveal-left lg:sticky"
              style={{ top: '88px' /* below navbar */ }}
            >
              {/* Give the sticky block the same visual height as the viewport
                  minus the navbar so the image fills nicely */}
              <div
                className="relative rounded-2xl overflow-hidden shadow-2xl"
                style={{ height: 'calc(100vh - 140px)', maxHeight: 680 }}
              >
                <img
                  src={IMGS.farmerTablet}
                  alt="Farmer using precision agriculture tablet in field"
                  className="w-full h-full object-cover"
                />

                {/* Dark gradient at bottom */}
                <div
                  className="absolute inset-0 flex items-end p-6"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(13,59,30,.75) 0%, transparent 55%)',
                  }}
                >
                  <span className="script-overlay" style={{ fontSize: '2.4rem' }}>
                    Quality Crops
                  </span>
                </div>

                {/* Floating badge — top-right corner */}
                <div className="absolute top-5 right-5 bg-white rounded-xl p-3.5 shadow-xl flex items-center gap-3 max-w-[230px]">
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: '#f0faf3' }}
                  >
                    <svg width="24" height="24" viewBox="0 0 52 52" fill="none">
                      <path
                        d="M20 40 Q23 26 26 18 Q29 26 32 40"
                        stroke="#0d3b1e"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M22 34 Q26 22 30 29"
                        stroke="#e8b800"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <p className="text-xs font-bold text-forest-700 leading-tight">
                    Agriculture &amp; Foods
                  </p>
                  <button
                    className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: '#e8b800', color: '#0d3b1e' }}
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <polygon points="5 3 19 12 5 21 5 3" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── SCROLLING TEXT COLUMN ───────────────────────────────── */}
          <div className="reveal-right lg:w-1/2 py-20 md:py-28 flex flex-col justify-center">

            <div className="sec-tag mb-4">
              <LeafIcon /> Delivering sustainable and innovative agriculture solutions.
            </div>

            <h2
              style={{
                fontFamily: '"Playfair Display",serif',
                fontWeight: 800,
                fontSize: 'clamp(1.9rem,3.5vw,2.9rem)',
                color: '#0d3b1e',
                lineHeight: 1.15,
              }}
              className="mb-7"
            >
              Our commitment is to produce quality crops and empower the future
              of food production!
            </h2>

            <p className="text-gray-600 leading-relaxed mb-5">
              We help farmers and consumers have the technologies they need to
              protect the crops and the ecosystems from the threat of pests, weeds
              and diseases in an environmentally sound, safe, and sustainable way.
            </p>

            <p className="text-gray-600 leading-relaxed mb-10">
              With 65 years of experience, we utilise deep industry knowledge,
              insights and innovation expertise to create solutions for tomorrow.
            </p>

            {/* Feature cards */}
            <div className="space-y-4 mb-10">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="flex gap-4 p-5 rounded-2xl border border-gray-100 hover:border-forest-200 hover:bg-parchment transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  <div
                    className="text-2xl flex items-center justify-center rounded-xl flex-shrink-0"
                    style={{
                      background: '#f0faf3',
                      width: 52,
                      height: 52,
                      minWidth: 52,
                    }}
                  >
                    {f.emoji}
                  </div>
                  <div>
                    <h4 className="font-bold text-forest-700 mb-1">{f.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {f.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              Sitting at the heart of the global supply chain, we join farmers,
              ranchers, manufacturers, and retailers in sourcing, making and
              delivering products vital for living.
            </p>

            <div className="flex flex-wrap gap-3">
              <button className="btn-green">
                More About Us <ArrowRight />
              </button>
              <button className="btn-outline-dark">Contact Us</button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

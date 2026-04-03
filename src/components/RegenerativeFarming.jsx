import React from 'react';
import IMGS from '../constants/images';
import { LeafIcon, ArrowRight } from './Icons';
import { useProgressReveal } from '../hooks';

const BARS = [
  { label: 'Irrigation and fertilisation', val: 80 },
  { label: 'Agriculture and seed supply',  val: 80 },
  { label: 'Pest and disease control',     val: 60 },
];

export default function RegenerativeFarming() {
  const [visible, ref] = useProgressReveal();

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

        {/* Text + progress */}
        <div className="reveal-left">
          <div className="sec-tag mb-3"><LeafIcon /> Unlocking nature to enrich people's lives.</div>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, fontSize: 'clamp(1.75rem,3.5vw,2.6rem)', color: '#0d3b1e', lineHeight: 1.2 }}
            className="mb-5">
            Improve your land quality, productivity and profitability with regenerative farming!
          </h2>
          <p className="text-gray-700 font-medium leading-relaxed mb-4">
            Together, we aim to promote environmental protection and natural resource management through organic farming ideas and practices around all different countries.
          </p>
          <p className="text-gray-500 leading-relaxed mb-9">
            We are dedicated to being a trusted partner for farmers and a positive force in fostering a more productive and sustainable food system through long-term investment in cutting-edge technology and biosecurity.
          </p>

          <div ref={ref} className="space-y-6">
            {BARS.map(b => (
              <div key={b.label}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold text-forest-700">{b.label}</span>
                  <span className="text-sm font-bold text-forest-700">{b.val}%</span>
                </div>
                <div className="prog-track">
                  <div className="prog-fill" style={{ width: visible ? `${b.val}%` : '0%' }}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="reveal-right relative">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img src={IMGS.cornField} alt="Regenerative farming"
              className="w-full object-cover" style={{ height: 440 }}/>
          </div>

          {/* Script overlay */}
          <div className="absolute -bottom-5 left-5">
            <span className="script-overlay">Enrich Lives.</span>
          </div>

          {/* Badge */}
          <div className="absolute top-6 left-6 bg-white rounded-xl p-4 shadow-2xl flex items-center gap-3 max-w-[240px]">
            <div className="w-13 h-13 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: '#e8b800', width: 52, height: 52 }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
            </div>
            <p className="text-xs font-bold text-forest-700 leading-snug">
              Leading provider of seeds and plants for all greenhouses.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import IMGS from '../constants/images';
import { LeafIcon, ArrowRight } from './Icons';

const SERVICES = [
  {
    img: IMGS.combineHarvest,
    icon: '📊',
    title: 'Detailed Field Reports',
    desc: 'Our agronomists generate a detailed field report for each client. Every report contains weed, insect and chemical recommendations.',
  },
  {
    img: IMGS.cropField,
    icon: '🔄',
    title: 'Crop Rotation Planning',
    desc: 'We help our clients plan crop rotation patterns taking into account herbicide use, crop prices, weed problems and other variables that count.',
  },
  {
    img: IMGS.soilSample,
    icon: '🗺️',
    title: 'Soil Texture Mapping',
    desc: 'Soil texture does not change; which is why soil mapping is typically a one-time operation. Good or bad, we can expect to farm the same soil.',
  },
];

export default function Services() {
  return (
    <section className="py-20 md:py-28" style={{ background: 'var(--parchment)' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="text-center mb-14 reveal">
          <div className="sec-tag justify-center mb-3">
            <LeafIcon/> Let's start your farming journey together!
          </div>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, fontSize: 'clamp(1.9rem,4vw,3rem)', color: '#0d3b1e' }}>
            Innovative solutions for agriculture optimal<br className="hidden sm:block"/> crops growth &amp; soil health.
          </h2>
          <div className="flex justify-center gap-2 mt-3">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2d7a3a" strokeWidth="1.8"><path d="M2 22c1.25-1.25 2.5-2.5 3.75-2.5C12 22 22 12 22 2c-10 0-20 10-20 17.25Z"/></svg>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2d7a3a" strokeWidth="1.8"><path d="M2 22c1.25-1.25 2.5-2.5 3.75-2.5C12 22 22 12 22 2c-10 0-20 10-20 17.25Z"/></svg>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {SERVICES.map((s, i) => (
            <div key={s.title} className={`reveal card-lift bg-white rounded-2xl overflow-hidden shadow-sm delay-${(i+1)}`}>

              {/* Image */}
              <div className="relative h-56 overflow-hidden group">
                <img src={s.img} alt={s.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"/>
                <div className="absolute top-4 right-4 w-13 h-13 rounded-xl flex items-center justify-center text-2xl"
                  style={{ background: '#0d3b1e', width: 52, height: 52 }}>
                  {s.icon}
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.2rem', fontWeight: 700, color: '#0d3b1e' }}
                  className="mb-3">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">{s.desc}</p>
                <button className="btn-green text-sm py-3 px-5">Explore More <ArrowRight size={15}/></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

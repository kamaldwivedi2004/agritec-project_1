import React, { useState } from 'react';
import IMGS from '../constants/images';
import { LeafIcon, StarIcon } from './Icons';

const TESTIMONIALS = [
  {
    text: 'My field was treated with the crop technology and produced a 26% overall yield increase of blueberries compared to the control field. This resulted in a true higher percentage of exportable blueberries.',
    name: 'Brayn Smith',
    company: 'Allianz Inc',
    img: IMGS.avatar1,
  },
  {
    text: 'The cluster size is larger than I\'ve ever seen before in this block, and the crop load is more than I\'ve ever had per vine. The five-gallon bucket came from feet of cordon — basically one vine.',
    name: 'Mandy Andaloro',
    company: 'Trashco Inc',
    img: IMGS.avatar2,
  },
  {
    text: 'After 6 weeks, my trees were already larger than 2-year-old trees! The leaves were bigger and greener — clear signs of healthier growth — thanks to excellent juice content above the normal market price.',
    name: 'Jeffrey Cooper',
    company: 'Energia Inc',
    img: IMGS.avatar3,
  },
];

function TestimonialCard({ t }) {
  return (
    <div className="card-lift bg-white rounded-2xl p-7 shadow-sm flex flex-col h-full">
      <div className="flex gap-1 mb-5">
        {[1,2,3,4,5].map(i => <StarIcon key={i} size={16}/>)}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed flex-1 mb-6">"{t.text}"</p>
      <div className="flex items-center gap-3">
        <div className="relative">
          <img src={t.img} alt={t.name} className="w-12 h-12 rounded-full object-cover"/>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-white text-[10px] font-bold"
            style={{ background: '#0d3b1e' }}>❝</div>
        </div>
        <div>
          <p className="font-bold text-sm text-forest-700">{t.name}</p>
          <p className="text-xs text-gray-400">{t.company}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [dot, setDot] = useState(0);

  return (
    <section className="py-20 md:py-28" style={{ background: 'var(--parchment)' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="text-center mb-14 reveal">
          <div className="sec-tag justify-center mb-3">
            <LeafIcon /> What our customers feel about our services!
          </div>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, fontSize: 'clamp(1.9rem,4vw,3rem)', color: '#0d3b1e' }}>
            Devoting time and effort to provide<br className="hidden sm:block"/> quality services to our customers.
          </h2>
          <div className="flex justify-center gap-2 mt-3">
            {[0,1].map(i => (
              <svg key={i} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2d7a3a" strokeWidth="1.8">
                <path d="M2 22c1.25-1.25 2.5-2.5 3.75-2.5C12 22 22 12 22 2c-10 0-20 10-20 17.25Z"/>
              </svg>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.name} className={`reveal delay-${i+1}`}>
              <TestimonialCard t={t}/>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {[0,1,2].map(i => (
            <button key={i} onClick={() => setDot(i)}
              style={{ width: i === dot ? 36 : 11, height: 6, borderRadius: 3, background: i === dot ? '#0d3b1e' : '#c5d3c8', border: 'none', cursor: 'pointer', transition: 'all .35s' }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import IMGS from '../constants/images';
import { LeafIcon, CheckIcon } from './Icons';

const STEPS = [
  {
    title: 'Preparation of soil',
    desc: 'Soil preparation is crucial in the modern farming ecosystem. This process involves testing soil for nutrient and pH levels to ensure optimal growing conditions.',
  },
  {
    title: 'Irrigation & fertilisation',
    desc: 'Proper irrigation and fertilisation ensure crops receive optimal nutrients and water at every growth stage, maximising yield quality and quantity.',
  },
  {
    title: 'Pest and disease control',
    desc: 'Advanced integrated pest management protects crops from harmful insects, weeds, and diseases in an environmentally sound and sustainable way.',
  },
  {
    title: 'Harvesting & storage',
    desc: 'Precision harvesting techniques and proper storage protocols ensure maximum yield quality, extended shelf life and reduced post-harvest losses.',
  },
];

const BULLETS = ['100% Organic Products', 'The Best Ingredients', 'Cow Meat & Milk'];

export default function HowItWorks() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-20 md:py-28 relative overflow-hidden" style={{ background: '#0d3b1e' }}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Header */}
        <div className="reveal mb-14">
          <div className="sec-tag text-green-400 mb-3"><LeafIcon /> Modern Farming Ecosystem</div>
          <div className="grid lg:grid-cols-2 gap-8 items-end">
            <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, fontSize: 'clamp(1.9rem,4vw,3rem)', color: '#fff', lineHeight: 1.15 }}>
              Empowering agriculture and eco farming with sustainable practices and innovations!
            </h2>
            <p className="text-gray-300 leading-relaxed">
              The Modern Farming Ecosystem has transformed the traditional approach to agriculture, introducing a series of sophisticated steps in the lifecycle of a crop. This journey from seed to harvest encompasses various stages that are integral to successful crop production.
            </p>
          </div>
        </div>

        {/* Three-column layout */}
        <div className="grid lg:grid-cols-3 gap-7 items-start">

          {/* Step list */}
          <div className="reveal-left space-y-2">
            {STEPS.map((step, i) => (
              <button key={step.title} onClick={() => setActive(i)}
                className="w-full text-left px-5 py-4 rounded-xl transition-all"
                style={{
                  background: i === active ? 'rgba(255,255,255,.13)' : 'transparent',
                  color: i === active ? '#fff' : 'rgba(255,255,255,.45)',
                  borderLeft: `3px solid ${i === active ? '#e8b800' : 'transparent'}`,
                }}>
                <span className="font-semibold text-[.95rem]">{step.title}</span>
              </button>
            ))}
          </div>

          {/* Image */}
          <div className="relative reveal rounded-2xl overflow-hidden shadow-2xl">
            <img src={IMGS.combineHarvest} alt={STEPS[active].title}
              className="w-full object-cover transition-all duration-500" style={{ height: 320 }}/>
            <div className="absolute top-4 left-4 font-bold text-sm"
              style={{ color: '#e8b800', fontFamily: '"Playfair Display",serif' }}>
              0{active + 1}/<span className="text-gray-300">04</span>
            </div>
          </div>

          {/* Detail card */}
          <div className="reveal-right bg-white rounded-2xl p-7 shadow-xl">
            <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.45rem', fontWeight: 800, color: '#0d3b1e' }}
              className="mb-3">
              {STEPS[active].title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6">{STEPS[active].desc}</p>
            {BULLETS.map(b => (
              <div key={b} className="flex items-center gap-2.5 mb-3">
                <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-white"
                  style={{ background: '#0d3b1e' }}>
                  <CheckIcon size={11}/>
                </span>
                <span className="text-sm font-medium text-forest-700">{b}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Brush bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-14"
        style={{
          background: 'var(--parchment)',
          clipPath: 'polygon(0 60%,2% 10%,5% 55%,8% 15%,12% 60%,16% 20%,20% 65%,24% 15%,28% 60%,32% 20%,36% 65%,40% 15%,44% 55%,48% 10%,52% 60%,56% 18%,60% 65%,64% 22%,68% 60%,72% 18%,76% 65%,80% 18%,84% 60%,88% 22%,92% 60%,96% 22%,100% 62%,100% 100%,0 100%)',
        }}
      />
    </section>
  );
}

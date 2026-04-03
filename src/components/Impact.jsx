import React from 'react';
import { LeafIcon, CheckIcon } from './Icons';

const IMPACTS = [
  'Highest quality seeds & plants',
  'Cutting edge biosecurity methods',
  'Pest management planning',
  'Improving energy efficiency',
  'Filtering, and recycling rainwater',
  'Solutions tailored to your needs',
];

export default function Impact() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <div className="text-center mb-10 reveal">
          <div className="sec-tag justify-center mb-3"><LeafIcon /> Our Impact</div>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, fontSize: 'clamp(1.6rem,3vw,2.2rem)', color: '#0d3b1e' }}>
            Delivering impact with purpose and partnership!
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8 reveal">
          {IMPACTS.map(item => (
            <div key={item} className="flex items-center gap-3 px-5 py-4 rounded-xl card-lift"
              style={{ background: '#f0faf3' }}>
              <span className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white"
                style={{ background: '#0d3b1e' }}>
                <CheckIcon size={12}/>
              </span>
              <span className="text-sm font-semibold text-forest-700">{item}</span>
            </div>
          ))}
        </div>

        <p className="text-center text-gray-500 text-sm reveal">
          We join farmers, manufacturers, and retailers in sourcing, making and delivering products that are vital for living.{' '}
          <a href="#contact" className="font-bold underline underline-offset-2" style={{ color: '#2d7a3a' }}>
            Get Started Now!
          </a>
        </p>
      </div>
    </section>
  );
}

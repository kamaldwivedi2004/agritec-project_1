import React from 'react';
import { useCounter } from '../hooks';
import { ArrowRight, PhoneIcon } from './Icons';

function StatCard({ target, suffix, label, icon, delay = 0 }) {
  const [value, ref] = useCounter(target);
  return (
    <div ref={ref} className={`reveal delay-${delay} rounded-2xl p-7 flex flex-col gap-3`}
      style={{ background: '#0d3b1e', color: '#fff' }}>
      <div className="text-3xl">{icon}</div>
      <div className="stat-num">{value}{suffix}</div>
      <p className="text-gray-300 text-sm leading-relaxed">{label}</p>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        {/* Top bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12 reveal">
          <p className="text-gray-600 leading-relaxed max-w-xl">
            Providing the highest quality of service to our customers with our business solutions over the years.
            Our approach allows us to meld latest technology with our knowledge to maximise the efficiency of operations.{' '}
            <a href="#contact" className="font-semibold underline underline-offset-2" style={{ color: '#2d7a3a' }}>
              Contact Us Now!
            </a>
          </p>
          <div className="flex flex-wrap gap-4 items-center flex-shrink-0">
            <button className="btn-green">Explore Our Services <ArrowRight /></button>
            <div className="flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-full flex items-center justify-center"
                style={{ background: '#f0faf3' }}>
                <PhoneIcon size={18}/>
              </div>
              <div>
                <p className="font-bold text-sm text-forest-700">+2 011 6114 5741</p>
                <p className="text-xs text-gray-400">Sales team</p>
              </div>
            </div>
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Mission card */}
          <div className="reveal rounded-2xl p-7 flex flex-col justify-between" style={{ background: '#e8b800', color: '#0d3b1e' }}>
            <div>
              <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.3rem', fontWeight: 800 }} className="mb-4">
                Our Mission
              </h3>
              <p className="text-sm leading-relaxed mb-6">
                Our mission is to empower our customers by delivering highest quality plants and innovative solutions tailored to their specific needs.
              </p>
            </div>
            <div className="flex gap-2">
              {['←','→'].map(a => (
                <button key={a} className="w-10 h-10 rounded-lg border-2 border-current text-base flex items-center justify-center hover:bg-forest-700 hover:text-white hover:border-forest-700 transition-all font-bold">
                  {a}
                </button>
              ))}
            </div>
          </div>

          <StatCard target={196} suffix="K" icon="👨‍🌾" label="Expert farmers worldwide work with us today!" delay={2}/>
          <StatCard target={58}  suffix="M" icon="🌾" label="Products and seeds delivered annually by us!" delay={3}/>
          <StatCard target={98}  suffix="K" icon="🌍" label="Acres of growing space we plant worldwide!" delay={4}/>
        </div>
      </div>
    </section>
  );
}

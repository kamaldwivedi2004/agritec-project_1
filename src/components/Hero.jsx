import React, { useState, useEffect } from 'react';
import IMGS from '../constants/images';
import { ArrowRight, ChevronLeft, ChevronRight, CheckIcon, StarIcon, MailIcon, MapPinIcon } from './Icons';

const SLIDES = [
  { img: IMGS.hero1, headline: 'Shaping A Future For Eco Farming & New Agriculture!', sub: 'Our Agriculture businesses deliver agronomic advice, services, and inputs to livestock, fruit, and vegetables. We also supply smart chain solutions to all businesses in all the primary food production fields.' },
  { img: IMGS.hero2, headline: 'Delivering Sustainable Agriculture Solutions Worldwide!', sub: 'We help farmers and consumers have the technologies they need to protect crops and ecosystems from pests and weeds in an environmentally sound and sustainable way.' },
  { img: IMGS.hero3, headline: 'Empowering the Next Generation of Eco-Farmers!', sub: 'With 65 years of experience, we utilize deep industry knowledge, insights and innovation expertise to create breakthrough solutions for tomorrow.' },
];

export default function Hero() {
  const [cur, setCur] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCur(c => (c + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  const prev = () => setCur(c => (c - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setCur(c => (c + 1) % SLIDES.length);

  return (
    <section className="relative overflow-hidden" style={{ minHeight: 'calc(100vh - 110px)' }}>
      {/* Background slides */}
      {SLIDES.map((s, i) => (
        <div key={i} className={`hero-img ${i === cur ? 'active' : 'inactive'}`}
          style={{ backgroundImage: `url(${s.img})` }}
        />
      ))}

      {/* Dark overlay */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(100deg, rgba(13,59,30,.9) 0%, rgba(13,59,30,.55) 55%, rgba(0,0,0,.15) 100%)' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 flex items-center"
        style={{ minHeight: 'calc(100vh - 110px)', paddingTop: '4rem', paddingBottom: '4rem' }}>
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">

          {/* Left text */}
          <div className="text-white">
            <div className="sec-tag text-green-300 mb-4">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2"><path d="M2 22c1.25-1.25 2.5-2.5 3.75-2.5C12 22 22 12 22 2c-10 0-20 10-20 17.25Z"/></svg>
              Premium Eco Farming Solutions
            </div>
            <h1 key={cur} style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, lineHeight: 1.1, fontSize: 'clamp(2.2rem,5vw,3.8rem)' }}
              className="mb-5 animate-fade-up">
              {SLIDES[cur].headline}
            </h1>
            <p className="text-gray-200 text-base leading-relaxed mb-8 max-w-lg animate-fade-up" style={{animationDelay:'.15s'}}>
              {SLIDES[cur].sub}
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-up" style={{animationDelay:'.3s'}}>
              <button className="btn-yellow">Explore Our Services <ArrowRight /></button>
              <button className="btn-outline-white">About Us</button>
            </div>
          </div>

          {/* Right floating card */}
          <div className="hidden lg:flex justify-end">
            <div className="animate-float max-w-sm w-full rounded-2xl p-7 text-white shadow-2xl"
              style={{ background: 'rgba(13,59,30,0.85)', backdropFilter: 'blur(18px)', border: '1px solid rgba(255,255,255,.12)' }}>
              <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-5">
                <svg width="36" height="36" viewBox="0 0 52 52" fill="none">
                  <path d="M20 40 Q23 26 26 18 Q29 26 32 40" stroke="#e8b800" strokeWidth="3.5" strokeLinecap="round"/>
                  <path d="M22 34 Q26 22 30 29" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                  <path d="M21 40 Q26 36 31 40" stroke="#e8b800" strokeWidth="2.5" strokeLinecap="round"/>
                </svg>
              </div>
              <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.35rem', fontWeight: 700 }} className="mb-2">
                Delivering Sustainable Agriculture Solutions!
              </h3>
              <p className="text-gray-300 text-sm leading-relaxed mb-5">
                Techniques that prioritize health of our land and customers within the regional agricultural market.
              </p>
              {['100% Organic Products', 'The Best Ingredients', 'Cow Meat & Milk'].map(item => (
                <div key={item} className="flex items-center gap-2.5 mb-2.5">
                  <span className="w-5 h-5 rounded-full bg-forest-500 flex items-center justify-center flex-shrink-0 text-white">
                    <CheckIcon size={11}/>
                  </span>
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Slide dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2.5 z-20">
        {SLIDES.map((_, i) => (
          <button key={i} onClick={() => setCur(i)}
            style={{ width: i === cur ? 38 : 11, height: 11, borderRadius: 6, background: i === cur ? '#e8b800' : 'rgba(255,255,255,.45)', border: 'none', cursor: 'pointer', transition: 'all .35s' }}
          />
        ))}
      </div>

      {/* Arrows */}
      {[
        { fn: prev, side: 'left-4',  Icon: ChevronLeft  },
        { fn: next, side: 'right-4', Icon: ChevronRight },
      ].map(({ fn, side, Icon }) => (
        <button key={side} onClick={fn}
          className={`absolute ${side} top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full flex items-center justify-center text-white transition-all hover:scale-110`}
          style={{ background: 'rgba(255,255,255,.18)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,.25)' }}>
          <Icon />
        </button>
      ))}
    </section>
  );
}

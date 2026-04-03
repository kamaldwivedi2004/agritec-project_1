import React from 'react';
import IMGS from '../constants/images';
import { ArrowRight } from './Icons';

const POSTS = [
  {
    img: IMGS.blog1,
    date: 'September 4, 2025',
    author: 'Nikolas Gibbons',
    title: 'How to optimize all your farm inputs for great efficiency during low commodity prices times!',
    tags: ['Agriculture', 'Farm'],
    featured: true,
  },
  {
    img: IMGS.blog2,
    date: 'September 4, 2025',
    author: 'Nikolas Gibbons',
    title: 'Tax deductions available for residual fertility on purchased land with beneficial ownership.',
  },
  {
    img: IMGS.blog3,
    date: 'September 4, 2025',
    author: 'Nikolas Gibbons',
    title: 'Can urban agriculture feed our cities sustainably? Insights from experts around the world!!',
  },
  {
    img: IMGS.blog4,
    date: 'September 4, 2025',
    author: 'Nikolas Gibbons',
    title: 'Strawberries in the sun: How can solar panels boost berries and cut land bills for farmers?',
  },
];

export default function Blog() {
  const featured = POSTS[0];
  const rest     = POSTS.slice(1);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">

        <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, fontSize: 'clamp(1.9rem,4vw,2.8rem)', color: '#0d3b1e' }}
          className="mb-12 reveal">
          Latest ideas &amp; insights!
        </h2>

        <div className="grid lg:grid-cols-2 gap-8 reveal">

          {/* Featured large card */}
          <div className="relative overflow-hidden rounded-2xl group cursor-pointer" style={{ height: 420 }}>
            <img src={featured.img} alt={featured.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"/>
            <div className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,.82) 0%, transparent 55%)' }}/>
            <div className="absolute top-5 left-5 flex gap-2">
              {featured.tags.map(t => (
                <span key={t} className="px-3 py-1 rounded text-xs font-bold"
                  style={{ background: '#e8b800', color: '#0d3b1e' }}>{t}</span>
              ))}
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
              <p className="text-xs text-gray-300 mb-2">
                {featured.date} &mdash;{' '}
                <span style={{ color: '#e8b800' }}>{featured.author}</span>
              </p>
              <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: '1.2rem', fontWeight: 700, lineHeight: 1.35 }}>
                {featured.title}
              </h3>
            </div>
          </div>

          {/* Side list */}
          <div className="flex flex-col gap-5">
            {rest.map(p => (
              <div key={p.title}
                className="flex gap-4 items-start p-3 rounded-xl hover:bg-parchment transition-colors cursor-pointer group">
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={p.img} alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">
                    {p.date} &mdash;{' '}
                    <span style={{ color: '#2d7a3a' }}>{p.author}</span>
                  </p>
                  <h4 className="font-semibold text-sm leading-snug text-forest-700 group-hover:text-forest-500 transition-colors">
                    {p.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Newsletter */}
        <div className="mt-16 reveal rounded-2xl overflow-hidden shadow-sm border border-gray-100">
          <div className="relative">
            <div className="absolute inset-0"
              style={{ backgroundImage: `url(${IMGS.newsletterBg})`, backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.08 }}/>
            <div className="relative grid md:grid-cols-2 gap-8 items-center p-8 md:p-10">
              <div>
                <h3 className="font-bold text-xl mb-1" style={{ color: '#0d3b1e' }}>Stay Updated</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  Our newsletter is a mix of tips and trends. Sign up for alerts, deals, news and insights from us.
                </p>
              </div>
              <div>
                <div className="flex gap-3">
                  <input className="field flex-1" placeholder="Your Email Address" type="email"/>
                  <button className="btn-green flex-shrink-0">Subscribe <ArrowRight size={16}/></button>
                </div>
                <p className="text-xs text-gray-400 mt-2">
                  By subscribing, you accept the{' '}
                  <a href="#" className="underline" style={{ color: '#2d7a3a' }}>Privacy Policy</a>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import IMGS from '../constants/images';
import { LeafIcon, PlusIcon, MinusIcon } from './Icons';

const FAQS = [
  {
    q: 'Do farmers use more land compared to the past?',
    a: 'The total amount of farmland globally has remained relatively stable. However, agricultural productivity per acre has increased dramatically due to modern farming techniques, better seeds, and improved irrigation systems.',
  },
  {
    q: 'Can farmers save and replant GMO seeds?',
    a: "GMO seeds, like any others, can be saved & replanted. This misconception is a result of so-called 'terminator genes' that were researched in the 1900s to make seeds sterile, but they never made it into production.",
  },
  {
    q: 'Are animals consuming grain that could feed humans?',
    a: 'While some grain is used for animal feed, much of this grain is not suitable for human consumption. Additionally, livestock can graze on land unsuitable for crop production, converting grass into valuable protein.',
  },
  {
    q: 'Do agricultural exports help the economy?',
    a: 'Agricultural exports significantly contribute to national economies by generating foreign exchange, creating rural employment, and supporting related industries like food processing and transportation.',
  },
];

function AccordionItem({ faq, open, onToggle }) {
  return (
    <div className="faq-body-wrapper border-b border-gray-200">
      <button onClick={onToggle}
        className="w-full flex justify-between items-center py-5 text-left gap-4 hover:text-forest-500 transition-colors">
        <span className="font-semibold text-[.95rem] text-forest-700">{faq.q}</span>
        <span className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-white transition-all"
          style={{ background: open ? '#1a5c2e' : '#0d3b1e', minWidth: 36 }}>
          {open ? <MinusIcon size={16}/> : <PlusIcon size={16}/>}
        </span>
      </button>
      <div className="faq-body" style={{ maxHeight: open ? '200px' : '0' }}>
        <p className="text-gray-500 text-sm leading-relaxed pb-5">{faq.a}</p>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState(1);

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

        {/* Left – text + accordion */}
        <div className="reveal-left">
          <div className="sec-tag mb-3"><LeafIcon /> Expert Knowledge</div>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, fontSize: 'clamp(1.75rem,3.5vw,2.6rem)', color: '#0d3b1e', lineHeight: 1.2 }}
            className="mb-5">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-600 leading-relaxed mb-3">
            Our expert team works closely with each client to offer tailored solutions that work perfectly with their unique needs in trust and innovation. Whether we're addressing urgent challenges or new opportunities, we will make sure to support our customers' success.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            We are committed to building long-lasting partnerships with our clients founded on trust and collaboration. We help foster sustainable growth for our clients to contribute to the industry's advancement.
          </p>

          <div>
            {FAQS.map((faq, i) => (
              <AccordionItem key={i} faq={faq} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)}/>
            ))}
          </div>
        </div>

        {/* Right – image with badge */}
        <div className="reveal-right relative mt-8 lg:mt-0">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img src={IMGS.seedlingHands} alt="75 Years of farming"
              className="w-full object-cover" style={{ height: 480 }}/>
          </div>
          {/* Yellow badge */}
          <div className="absolute top-8 left-8 rounded-2xl p-6 shadow-2xl max-w-[200px]"
            style={{ background: '#e8b800' }}>
            <div style={{ fontFamily: '"Playfair Display",serif', fontSize: '4.5rem', fontWeight: 900, color: '#0d3b1e', lineHeight: 1 }}>
              75
            </div>
            <p className="font-bold text-sm mt-2" style={{ color: '#0d3b1e' }}>
              Years of farming with decades of work heritage!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

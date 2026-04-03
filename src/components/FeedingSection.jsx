import React from 'react';
import IMGS from '../constants/images';
import { LeafIcon, ArrowRight, CheckIcon } from './Icons';

export default function FeedingSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

        {/* Image */}
        <div className="reveal-left relative order-2 lg:order-1">
          <div className="rounded-2xl overflow-hidden shadow-xl">
            <img src={IMGS.orangeOrchard} alt="Orange orchard"
              className="w-full h-80 sm:h-96 object-cover"/>
          </div>
          <div className="absolute -bottom-4 left-6">
            <span className="script-overlay">Growing Excellence</span>
          </div>
        </div>

        {/* Text */}
        <div className="reveal-right order-1 lg:order-2">
          <div className="sec-tag mb-3">
            <LeafIcon /> We conduct our business with integrity.
          </div>
          <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 800, fontSize: 'clamp(1.75rem,3.5vw,2.6rem)', color: '#0d3b1e', lineHeight: 1.2 }}
            className="mb-5">
            Feeding the world with consistency, responsible, and sustainable way!
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            We put people's physical safety above all else by helping colleagues and those we interact with reach their full potential by respecting everyone, being inclusive and valuing differences.
          </p>
          <p className="text-gray-600 leading-relaxed mb-8">
            Our approach goes beyond organic — it is always social because people are at the heart of everything we do, from the fields of agriculture and forestry work together with partners from processing to trade.
          </p>
          <div className="flex flex-wrap gap-3">
            <button className="btn-green">How It Works <ArrowRight /></button>
            <button className="btn-outline-dark">Meet Our Team</button>
          </div>
        </div>
      </div>
    </section>
  );
}

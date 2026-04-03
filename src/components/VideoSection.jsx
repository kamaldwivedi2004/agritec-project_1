import React, { useState } from 'react';
import IMGS from '../constants/images';

export default function VideoSection() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative overflow-hidden" style={{ minHeight: 460 }}>
      {/* Background */}
      <div className="absolute inset-0"
        style={{ backgroundImage: `url(${IMGS.harvestVideo})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(13,59,30,.65)' }}/>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-white text-center px-5"
        style={{ minHeight: 460, paddingTop: 60, paddingBottom: 80 }}>
        <p className="sec-tag text-green-300 mb-4 justify-center">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#4ade80" strokeWidth="2"><path d="M2 22c1.25-1.25 2.5-2.5 3.75-2.5C12 22 22 12 22 2c-10 0-20 10-20 17.25Z"/></svg>
          Watch Our Story
        </p>
        <h2 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 900, fontSize: 'clamp(1.8rem,5vw,3.4rem)', maxWidth: 680, lineHeight: 1.15 }}
          className="mb-4">
          Helping farmers in their transition to Eco agriculture!!
        </h2>
        <p className="text-gray-200 mb-10 text-base max-w-md">
          Delivering agronomic advice, and services to livestock.
        </p>

        {/* Play button */}
        <button onClick={() => setPlaying(true)}
          className="animate-pulse-ring w-20 h-20 rounded-full flex items-center justify-center transition-transform hover:scale-110"
          style={{ background: 'rgba(255,255,255,.2)', backdropFilter: 'blur(10px)', border: '3px solid rgba(255,255,255,.7)' }}>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="white"><polygon points="5 3 19 12 5 21 5 3"/></svg>
        </button>
      </div>

      {/* Brush-stroke white divider at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-14 bg-white"
        style={{ clipPath: 'polygon(0 60%,2% 10%,5% 55%,8% 15%,12% 60%,16% 20%,20% 65%,24% 15%,28% 60%,32% 20%,36% 65%,40% 15%,44% 55%,48% 10%,52% 60%,56% 18%,60% 65%,64% 22%,68% 60%,72% 18%,76% 65%,80% 18%,84% 60%,88% 22%,92% 60%,96% 22%,100% 62%,100% 100%,0 100%)' }}
      />

      {/* Lightbox */}
      {playing && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setPlaying(false)}>
          <div className="text-white text-lg">▶ Video would play here. Click anywhere to close.</div>
        </div>
      )}
    </section>
  );
}

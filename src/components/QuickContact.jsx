import React from 'react';
import { MailIcon, MapPinIcon, StarIcon } from './Icons';

export default function QuickContact() {
  return (
    <div className="bg-white border-b border-gray-100 py-6">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 flex flex-wrap justify-between items-center gap-6">

        {/* Email */}
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: '#e8b800' }}>
            <MailIcon size={17}/>
          </div>
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">Quick Contact</p>
            <a href="mailto:Agritec@7oroof.com"
              className="font-semibold text-forest-500 hover:text-forest-700 transition-colors text-sm">
              Agritec@7oroof.com
            </a>
            <p className="text-xs text-gray-500">+2 011 6114 5741</p>
          </div>
        </div>

        <div className="hidden md:block w-px h-10 bg-gray-200" />

        {/* Location */}
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: '#e8b800' }}>
            <MapPinIcon size={17}/>
          </div>
          <div>
            <p className="text-xs text-gray-400 font-semibold uppercase tracking-widest">Our Location</p>
            <p className="font-semibold text-forest-700 text-sm">2307 Brooklyn, New York 11226</p>
          </div>
        </div>

        <div className="hidden md:block w-px h-10 bg-gray-200" />

        {/* Rating */}
        <div className="flex items-center gap-3">
          <div className="flex -space-x-3">
            {[14, 16, 18].map(n => (
              <div key={n} className="w-9 h-9 rounded-full border-2 border-white overflow-hidden"
                style={{ background: '#e0e7e3' }}>
                <img src={`https://i.pravatar.cc/40?img=${n}`} alt="" className="w-full h-full object-cover"/>
              </div>
            ))}
            <div className="w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold"
              style={{ background: '#0d3b1e' }}>+</div>
          </div>
          <div>
            <div className="flex gap-0.5 mb-0.5">
              {[1,2,3,4,5].map(i => <StarIcon key={i} size={14}/>)}
            </div>
            <p className="text-xs font-semibold text-gray-600">Rated 4.9 stars</p>
          </div>
        </div>

      </div>
    </div>
  );
}

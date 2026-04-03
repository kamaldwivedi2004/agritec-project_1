import React from 'react';
import { AgritecLogo, FacebookIcon, TwitterXIcon, LinkedInIcon, ArrowRight } from './Icons';

const LINKS = {
  About: ['About Us', 'Our Farmers', 'Our Products', 'Contact Us', 'Careers'],
  Services: ['Seed Distribution', 'Soil Management', 'Irrigation Management', 'Detailed Field Reports', 'Crop Rotation Planning', 'Soil Texture Mapping'],
  Resources: ['News & Media', 'How It Works', 'Pricing Plans', 'Help & FAQs', 'Awards'],
};

export default function Footer() {
  return (
    <footer>
      {/* Main footer */}
      <div style={{ background: '#0d3b1e' }} className="pt-16 pb-4">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">

            {/* Brand column */}
            <div className="lg:col-span-2">
              <AgritecLogo light />
              <p className="text-gray-400 text-sm leading-relaxed mt-5 mb-6 max-w-xs">
                Our commitment is to help farmers have the technologies they need to protect the crops and empower the future of food production!
              </p>
              <div className="flex gap-2.5">
                {[
                  { Icon: FacebookIcon, label: 'Facebook' },
                  { Icon: TwitterXIcon, label: 'Twitter X' },
                  { Icon: LinkedInIcon, label: 'LinkedIn' },
                ].map(({ Icon, label }) => (
                  <a key={label} href="#" aria-label={label}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-gray-300 hover:text-white hover:-translate-y-1 transition-all"
                    style={{ background: 'rgba(255,255,255,.08)' }}>
                    <Icon size={15}/>
                  </a>
                ))}
              </div>
            </div>

            {/* Link columns */}
            {Object.entries(LINKS).map(([title, items]) => (
              <div key={title}>
                <h4 className="text-white font-bold mb-5 text-[.92rem] tracking-wide">{title}</h4>
                <ul className="space-y-2.5">
                  {items.map(item => (
                    <li key={item}>
                      <a href="#" className="text-gray-400 text-sm hover:text-amber-400 transition-colors">{item}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Contact column */}
            <div>
              <h4 className="text-white font-bold mb-5 text-[.92rem] tracking-wide">Quick Contact</h4>
              <p className="text-gray-400 text-sm leading-relaxed mb-3">2307 Beverley Rd<br/>Brooklyn, New York,<br/>United States.</p>
              <a href="mailto:Agritec@7oroof.com" className="block text-sm mb-1.5 hover:text-amber-300 transition-colors" style={{ color: '#e8b800' }}>
                Agritec@7oroof.com
              </a>
              <p className="text-white text-sm font-semibold">+2 011 6114 5741</p>
            </div>
          </div>
        </div>

        {/* Brush border */}
        <div className="relative h-12">
          <div className="absolute bottom-0 left-0 right-0 h-12 bg-white"
            style={{ clipPath: 'polygon(0 45%,2% 90%,5% 52%,8% 84%,12% 46%,16% 80%,20% 44%,24% 82%,28% 46%,32% 80%,36% 44%,40% 84%,44% 50%,48% 90%,52% 48%,56% 84%,60% 44%,64% 80%,68% 48%,72% 84%,76% 44%,80% 82%,84% 48%,88% 80%,92% 46%,96% 80%,100% 44%,100% 100%,0 100%)' }}
          />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-white border-t border-gray-100 py-5">
        <div className="max-w-7xl mx-auto px-5 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-400">
          <p>©2025 Agritec. All Rights Reserved. With Love by{' '}
            <a href="#" className="underline hover:text-forest-600">7oroof.com</a>
          </p>
          <div className="flex gap-4">
            {['Terms & Conditions', 'Privacy Policy', 'Sitemap'].map((l, i, arr) => (
              <React.Fragment key={l}>
                <a href="#" className="hover:text-forest-600 transition-colors">{l}</a>
                {i < arr.length - 1 && <span>–</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

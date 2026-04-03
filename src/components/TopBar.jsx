import React from 'react';
import { MailIcon, PhoneIcon, MapPinIcon, FacebookIcon, TwitterXIcon, LinkedInIcon } from './Icons';

export default function TopBar() {
  return (
    <div className="hidden md:block bg-forest-700 text-white text-sm">
      <div className="max-w-7xl mx-auto px-6 py-2.5 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <a href="mailto:Agritec@7oroof.com"
            className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
            <MailIcon size={14}/> Agritec@7oroof.com
          </a>
          <a href="tel:+20116114574"
            className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
            <PhoneIcon size={14}/> +2 011 6114 5741
          </a>
          <span className="flex items-center gap-1.5 text-gray-300">
            <MapPinIcon size={14}/> 2307 Brooklyn, New York 11226
          </span>
        </div>

        <div className="flex items-center gap-5">
          {['Pricing', 'Careers', 'FAQs'].map((l, i, arr) => (
            <React.Fragment key={l}>
              <a href="#" className="hover:text-amber-400 transition-colors">{l}</a>
              {i < arr.length - 1 && <span className="text-gray-600">|</span>}
            </React.Fragment>
          ))}
          <div className="flex gap-2 ml-2">
            {[
              { Icon: FacebookIcon,  label: 'Facebook' },
              { Icon: TwitterXIcon,  label: 'X / Twitter' },
              { Icon: LinkedInIcon,  label: 'LinkedIn' },
            ].map(({ Icon, label }) => (
              <a key={label} href="#" aria-label={label}
                className="w-7 h-7 rounded-full border border-gray-600 flex items-center justify-center hover:border-amber-400 hover:text-amber-400 transition-all">
                <Icon size={13}/>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

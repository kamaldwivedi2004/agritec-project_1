import React, { useState } from 'react';
import { useNavScroll } from '../hooks';
import { AgritecLogo, ChevronDown, SearchIcon, CartIcon, MenuIcon, XIcon } from './Icons';

const NAV_ITEMS = [
  { label: 'Home' },
  { label: 'Pages',    hasDropdown: true },
  { label: 'Services', hasDropdown: true },
  { label: 'Projects', hasDropdown: true },
  { label: 'Insights', hasDropdown: true },
  { label: 'Shop',     hasDropdown: true },
];

export default function Navbar() {
  const scrolled = useNavScroll(60);
  const [open, setOpen] = useState(false);

  return (
    <header className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? 'shadow-md' : ''}`}>
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-4 flex items-center justify-between gap-4">
        {/* Logo */}
        <a href="#"><AgritecLogo /></a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map(({ label, hasDropdown }) => (
            <a key={label} href="#"
              className="nav-link flex items-center gap-1 font-medium text-forest-700 hover:text-forest-500 transition-colors text-[.94rem]">
              {label}
              {hasDropdown && <ChevronDown />}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <a href="#contact"
            className="btn-green hidden lg:inline-flex text-sm py-3 px-5">
            Get In Touch
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
          <button aria-label="Search" className="p-2 text-gray-500 hover:text-forest-700 transition-colors">
            <SearchIcon />
          </button>
          <button aria-label="Cart" className="relative p-2 text-gray-500 hover:text-forest-700 transition-colors">
            <CartIcon />
            <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 text-[10px] font-bold bg-forest-600 text-white rounded-full flex items-center justify-center" style={{width:18,height:18}}>0</span>
          </button>
          <button className="lg:hidden p-2 text-gray-700" onClick={() => setOpen(o => !o)}>
            {open ? <XIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? 'max-h-screen' : 'max-h-0'}`}>
        <div className="bg-white border-t border-gray-100 px-6 pb-6 pt-4 space-y-1">
          {NAV_ITEMS.map(({ label }) => (
            <a key={label} href="#"
              className="block py-2.5 font-medium text-forest-700 border-b border-gray-100 hover:text-forest-500">
              {label}
            </a>
          ))}
          <a href="#contact" className="btn-green mt-4 w-full justify-center">Get In Touch</a>
        </div>
      </div>
    </header>
  );
}

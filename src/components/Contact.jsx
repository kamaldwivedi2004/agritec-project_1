import React, { useState } from 'react';
import IMGS from '../constants/images';
import { MailIcon, MapPinIcon, ClockIcon, ArrowRight } from './Icons';

const INITIAL = { name: '', email: '', company: '', phone: '', size: '', service: '', message: '' };

export default function Contact() {
  const [form, setForm] = useState(INITIAL);
  const [sent, setSent] = useState(false);

  const update = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm(INITIAL);
  };

  return (
    <section id="contact" className="relative overflow-hidden">
      {/* Full-bleed background */}
      <div className="absolute inset-0"
        style={{ backgroundImage: `url(${IMGS.contactBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}/>
      <div className="absolute inset-0" style={{ background: 'rgba(13,59,30,.6)' }}/>

      <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 py-20 md:py-28">

        <div className="grid md:grid-cols-5 gap-8 items-start">

          {/* Info panel */}
          <div className="md:col-span-2 reveal-left">
            <div className="rounded-2xl p-7 md:p-9" style={{ background: '#e8b800' }}>
              <h3 style={{ fontFamily: '"Playfair Display",serif', fontSize: 'clamp(1.4rem,2.5vw,1.9rem)', fontWeight: 800, color: '#0d3b1e', lineHeight: 1.3 }}
                className="mb-6">
                If you have any questions or you'd like to find out more about our services, please get in touch!
              </h3>

              <div className="rounded-xl p-6 space-y-5" style={{ background: '#0d3b1e' }}>
                {[
                  { Icon: MailIcon,    label: 'Quick Contact',  lines: ['Agritec@7oroof.com', '+2 011 6114 5741'] },
                  { Icon: MapPinIcon,  label: 'Our Location',   lines: ['Great Kings 2307 Beverley Road,', 'Brooklyn, NY 145784'] },
                  { Icon: ClockIcon,   label: 'Working Hours',  lines: ['Mon – Fri: 8.00am – 18.00pm', 'Sat: 9.00am – 17.00pm'] },
                ].map(({ Icon, label, lines }, i, arr) => (
                  <div key={label}>
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: '#1a5c2e' }}>
                        <Icon size={17}/>
                      </div>
                      <div className="text-white">
                        <p className="font-bold text-sm mb-1">{label}</p>
                        {lines.map(l => (
                          <p key={l} className="text-gray-300 text-xs leading-relaxed">{l}</p>
                        ))}
                      </div>
                    </div>
                    {i < arr.length - 1 && <div className="mt-5 border-t border-forest-600"/>}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3 reveal-right bg-white rounded-2xl p-7 md:p-9 shadow-2xl">
            {sent
              ? (
                <div className="flex flex-col items-center justify-center h-full py-12 text-center gap-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-3xl"
                    style={{ background: '#0d3b1e' }}>✓</div>
                  <h4 style={{ fontFamily: '"Playfair Display",serif', fontWeight: 700, color: '#0d3b1e', fontSize: '1.3rem' }}>
                    Message Sent!
                  </h4>
                  <p className="text-gray-500 text-sm">Our experts will get in touch with you shortly.</p>
                </div>
              ) : (
                <>
                  <p className="font-semibold text-gray-700 mb-6 leading-relaxed">
                    Just fill out the form and our global experts will be in touch right away with the right methods and price to help you!
                  </p>
                  <form onSubmit={handleSubmit}>
                    <div className="grid sm:grid-cols-2 gap-4 mb-4">
                      <input className="field" placeholder="Your Name"     value={form.name}    onChange={update('name')}/>
                      <input className="field" placeholder="Email Address" value={form.email}   onChange={update('email')} type="email"/>
                      <input className="field" placeholder="Company Name"  value={form.company} onChange={update('company')}/>
                      <input className="field" placeholder="Phone Number"  value={form.phone}   onChange={update('phone')} type="tel"/>
                      <select className="field" value={form.size} onChange={update('size')}>
                        <option value="">Property size (hectares)</option>
                        <option>{'< 10 hectares'}</option>
                        <option>10 – 50 hectares</option>
                        <option>50 – 200 hectares</option>
                        <option>{'> 200 hectares'}</option>
                      </select>
                      <select className="field" value={form.service} onChange={update('service')}>
                        <option value="">AI Integration solutions</option>
                        <option>Crop Monitoring</option>
                        <option>Soil Analysis</option>
                        <option>Pest Detection</option>
                        <option>Yield Prediction</option>
                      </select>
                    </div>
                    <textarea className="field mb-5" rows="4" placeholder="Kindly provide enough information about your farm business…" value={form.message} onChange={update('message')} style={{ resize: 'vertical' }}/>
                    <button type="submit" className="btn-green w-full justify-center py-4">
                      Submit Request <ArrowRight />
                    </button>
                  </form>
                </>
              )
            }
          </div>
        </div>
      </div>
    </section>
  );
}

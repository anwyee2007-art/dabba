import React, { useState } from 'react';
import { useDabba } from '../context/DabbaContext';

export function Footer() {
  const { navigate } = useDabba();
  const [legalDoc, setLegalDoc] = useState<'terms' | 'privacy' | null>(null);

  return (
    <footer className="bg-[#1F1A16] text-[#FAF6EE] border-t border-[#FAF6EE]/10">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <div className="inline-flex items-center gap-2.5">
            <span className="font-display text-2xl font-bold tracking-tight text-[#FAF6EE]">
              DABBA
            </span>
          </div>
          <p className="mt-4 text-sm text-[#D6CBBE] leading-relaxed max-w-sm">
            Freshly cooked Indian homemade meals packed in reusable stainless-steel tiffins—crafted every morning for students, professionals, and anyone missing ghar ka khana.
          </p>
          <p className="mt-4 text-xs text-[#A39688]">
            dabba.in · Lunch &amp; Dinner Tiffin Delivery
          </p>
        </div>

        <div className="md:col-span-3 space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E09F1F]">
            Explore
          </h3>
          <ul className="space-y-2 text-sm text-[#D6CBBE]">
            <li>
              <button onClick={() => navigate('story')} className="hover:text-white cursor-pointer">
                About Us
              </button>
            </li>
            <li>
              <button onClick={() => navigate('menu')} className="hover:text-white cursor-pointer">
                Menu
              </button>
            </li>
            <li>
              <button onClick={() => navigate('plans')} className="hover:text-white cursor-pointer">
                Subscription Plans
              </button>
            </li>
            <li>
              <button onClick={() => navigate('contact')} className="hover:text-white cursor-pointer">
                FAQs
              </button>
            </li>
            <li>
              <button onClick={() => navigate('contact')} className="hover:text-white cursor-pointer">
                Contact
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E09F1F]">
            Connect &amp; Care
          </h3>
          <ul className="space-y-2 text-sm text-[#D6CBBE]">
            <li>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href="https://wa.me/919820012345"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white"
              >
                WhatsApp Support
              </a>
            </li>
            <li>
              <a href="mailto:hello@dabba.in" className="hover:text-white">
                hello@dabba.in
              </a>
            </li>
            <li>
              <button
                onClick={() => setLegalDoc('terms')}
                className="hover:text-white cursor-pointer"
              >
                Terms and Conditions
              </button>
            </li>
            <li>
              <button
                onClick={() => setLegalDoc('privacy')}
                className="hover:text-white cursor-pointer"
              >
                Privacy Policy
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#FAF6EE]/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#A39688]">
          <span>DABBA Homemade Indian Tiffins · dabba.in</span>
          <span>Mumbai · Pune · Bengaluru · Ahmedabad</span>
        </div>
      </div>

      {legalDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="bg-[#FAF6EE] text-[#1F1A16] max-w-lg w-full rounded-2xl p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-xl font-bold">
              {legalDoc === 'terms' ? 'Terms and Conditions' : 'Privacy Policy'}
            </h3>
            <p className="mt-3 text-sm text-[#5C5147] leading-relaxed">
              {legalDoc === 'terms'
                ? 'DABBA stainless-steel tiffins remain reusable kitchen property and are rotated cleanly at your next delivery. Meal skips or plan pauses are honoured when requested at least 3 hours prior to your scheduled slot.'
                : 'We only collect your delivery address, phone number, and dietary preferences to prepare and deliver your daily meals accurately. Your personal data is never sold or shared with third-party marketers.'}
            </p>
            <div className="mt-5 flex justify-end">
              <button
                onClick={() => setLegalDoc(null)}
                className="px-4 py-2 rounded-xl bg-[#1F1A16] text-[#FAF6EE] text-sm font-medium cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}

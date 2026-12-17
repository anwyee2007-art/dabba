import React, { useState } from 'react';
import { ChevronDown, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useDabba } from '../context/DabbaContext';
import { DELIVERY_ZONES, FAQS } from '../data/dabbaData';

export function ContactPage() {
  const { showToast } = useDabba();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const [pincode, setPincode] = useState('');
  const [zoneResult, setZoneResult] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    showToast('Message received! Our kitchen coordinator will reply shortly.');
  };

  const checkPincode = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pincode.trim();
    const match = DELIVERY_ZONES.find((z) => z.pincodes.includes(cleaned));
    if (match) {
      setZoneResult(
        `Great news! We deliver hot tiffins to ${cleaned} (${match.city} · ${match.areas}).`,
      );
    } else if (/^\d{6}$/.test(cleaned)) {
      setZoneResult(
        `We are expanding rapidly near ${cleaned}. Message us on WhatsApp for corporate or group tiffin drops!`,
      );
    } else {
      setZoneResult('Please enter a valid 6-digit pincode (e.g. 411038, 400053, 560038).');
    }
  };

  return (
    <div className="bg-[#FAF6EE] min-h-screen py-14 px-6 animate-page-enter">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl pb-8 border-b border-[#1F1A16]/10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A62B21]">
            Support &amp; Delivery Zones
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#1F1A16]">
            Contact &amp; Support
          </h1>
          <p className="mt-2 text-base text-[#5C5147]">
            Have a dietary request, bulk office tiffin enquiry, or delivery question? Talk directly with our kitchen desk.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#1F1A16]/10 p-6 sm:p-8">
            <h2 className="font-display text-2xl font-bold text-[#1F1A16]">
              Send us a message
            </h2>

            {submitted ? (
              <div className="mt-6 p-6 rounded-2xl bg-[#F1EADF] border border-[#2D5A36]/25 space-y-2">
                <p className="font-display text-xl font-bold text-[#2D5A36]">
                  Thank you, {name}!
                </p>
                <p className="text-sm text-[#1F1A16]">
                  We have received your note and will reach out to <span className="font-semibold">{email}</span> within 2 business hours.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-3 px-4 py-2 rounded-xl bg-[#1F1A16] text-[#FAF6EE] text-xs font-semibold cursor-pointer"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#5C5147] mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan Deshmukh"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#5C5147] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="rohan@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#5C5147] mb-1">
                    How can we help?
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your meal plan question, delivery address, or custom tiffin needs..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#A62B21] text-[#FAF6EE] text-sm font-semibold hover:bg-[#8D231A] transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          {/* Direct Contact + Delivery Checker */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#F1EADF] rounded-2xl border border-[#1F1A16]/10 p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#1F1A16]">
                Direct Kitchen Desk
              </h2>
              <div className="space-y-3 text-sm text-[#1F1A16]">
                <a
                  href="https://wa.me/919820012345"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#2D5A36] text-[#FAF6EE] font-semibold hover:bg-[#23472A] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp Support
                </a>
                <div className="flex items-center gap-2.5 pt-2">
                  <Phone className="w-4 h-4 text-[#A62B21]" />
                  <span className="font-mono tabular-nums">+91 98200 12345</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#A62B21]" />
                  <span>hello@dabba.in</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-[#1F1A16]/10 p-6">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#A62B21]" />
                <h2 className="font-display text-xl font-bold text-[#1F1A16]">
                  Delivery Location Checker
                </h2>
              </div>
              <form onSubmit={checkPincode} className="mt-4 flex gap-2">
                <input
                  type="text"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="Enter pincode (e.g. 411038)"
                  className="flex-1 px-3.5 py-2 rounded-xl bg-[#FAF6EE] border border-[#1F1A16]/15 text-sm font-mono focus:outline-none focus:border-[#A62B21]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1F1A16] text-[#FAF6EE] text-xs font-semibold cursor-pointer"
                >
                  Check
                </button>
              </form>
              {zoneResult && (
                <p className="mt-3 text-xs text-[#2D5A36] font-medium leading-relaxed">
                  {zoneResult}
                </p>
              )}

              <div className="mt-5 pt-4 border-t border-[#1F1A16]/10 space-y-2.5">
                {DELIVERY_ZONES.map((z) => (
                  <div key={z.city} className="text-xs">
                    <span className="font-bold text-[#1F1A16]">{z.city}: </span>
                    <span className="text-[#5C5147]">{z.areas}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <section className="mt-16 max-w-4xl">
          <h2 className="font-display text-3xl font-bold text-[#1F1A16]">
            Frequently Asked Questions
          </h2>
          <div className="mt-6 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white rounded-2xl border border-[#1F1A16]/10 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#1F1A16]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5C5147] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#5C5147] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

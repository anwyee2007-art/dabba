import React, { useState } from 'react';
import { X } from 'lucide-react';
import { useDabba } from '../context/DabbaContext';

export function LoginModal() {
  const { user, loginModalOpen, setLoginModalOpen, loginUser, logoutUser } = useDabba();
  const [name, setName] = useState(user?.name || 'Ananya Sharma');
  const [email, setEmail] = useState(user?.email || 'ananya@example.com');
  const [phone, setPhone] = useState(user?.phone || '+91 98201 44510');
  const [address, setAddress] = useState(
    user?.savedAddress || 'Flat 402, Gulmohar Residency, Kothrud, Pune 411038',
  );

  if (!loginModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    loginUser({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      savedAddress: address.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onClick={() => setLoginModalOpen(false)}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="bg-[#FAF6EE] text-[#1F1A16] max-w-md w-full rounded-2xl p-6 shadow-2xl border border-[#1F1A16]/12 animate-page-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-bold">
            {user ? 'Your DABBA Account' : 'Sign in to DABBA'}
          </h3>
          <button
            onClick={() => setLoginModalOpen(false)}
            aria-label="Close account modal"
            className="p-1.5 rounded-lg text-[#5C5147] hover:bg-[#EFE7D8] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="mt-1 text-sm text-[#5C5147]">
          Save your delivery address and manage daily tiffin preferences.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
          <div>
            <label className="block text-xs font-medium text-[#5C5147] mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#5C5147] mb-1">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#5C5147] mb-1">Phone Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#5C5147] mb-1">
              Default Delivery Address
            </label>
            <textarea
              rows={2}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
            />
          </div>

          <div className="pt-2 flex items-center justify-between gap-3">
            {user && (
              <button
                type="button"
                onClick={() => {
                  logoutUser();
                  setLoginModalOpen(false);
                }}
                className="px-4 py-2.5 rounded-xl border border-[#1F1A16]/20 text-sm font-medium text-[#5C5147] hover:text-[#1F1A16] cursor-pointer"
              >
                Sign Out
              </button>
            )}
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#A62B21] text-[#FAF6EE] text-sm font-semibold hover:bg-[#8D231A] transition-colors cursor-pointer"
            >
              {user ? 'Save Preferences' : 'Continue to DABBA'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

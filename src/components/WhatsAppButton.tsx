import React, { useState } from 'react';
import { MessageCircle, Send, X } from 'lucide-react';
import { useDabba } from '../context/DabbaContext';

export function WhatsAppButton() {
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState('');
  const { showToast } = useDabba();

  const encodedMsg = encodeURIComponent(
    note.trim() || 'Hi DABBA kitchen team! I would like to know about today’s tiffin delivery.',
  );

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 bg-[#FAF6EE] border border-[#1F1A16]/15 rounded-2xl p-4 shadow-xl animate-page-enter">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display text-base font-bold text-[#1F1A16]">
                Kitchen WhatsApp Desk
              </p>
              <p className="text-xs text-[#5C5147]">Replies within 10 mins · 7 AM – 9 PM</p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close support chat"
              className="p-1 rounded-lg text-[#5C5147] hover:bg-[#EFE7D8] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <textarea
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Ask about spice level, pincodes, or today's dal..."
            className="mt-3 w-full px-3 py-2 rounded-xl bg-white border border-[#1F1A16]/15 text-xs focus:outline-none focus:border-[#2D5A36]"
          />

          <div className="mt-2.5 flex items-center gap-2">
            <a
              href={`https://wa.me/919820012345?text=${encodedMsg}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setOpen(false);
                showToast('Opening WhatsApp kitchen support');
              }}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#2D5A36] text-[#FAF6EE] text-xs font-semibold hover:bg-[#23472A] transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}

      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="WhatsApp Support"
        className="w-12 h-12 rounded-full bg-[#2D5A36] text-[#FAF6EE] shadow-lg flex items-center justify-center hover:bg-[#23472A] transition-transform duration-200 hover:scale-105 cursor-pointer"
      >
        <MessageCircle className="w-5 h-5" />
      </button>
    </div>
  );
}

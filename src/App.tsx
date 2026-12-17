/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { DishDetailModal } from './components/DishDetailModal';
import { Footer } from './components/Footer';
import { LoginModal } from './components/LoginModal';
import { Navbar } from './components/Navbar';
import { TiffinLoader } from './components/TiffinLoader';
import { WhatsAppButton } from './components/WhatsAppButton';
import { DabbaProvider, useDabba } from './context/DabbaContext';
import { CartPage } from './pages/CartPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { PlansPage } from './pages/PlansPage';
import { StoryPage } from './pages/StoryPage';

function DabbaShell() {
  const { route, toastMessage } = useDabba();
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6EE] text-[#1F1A16]">
      {!loaded && <TiffinLoader onComplete={() => setLoaded(true)} />}

      <Navbar />

      <main className="flex-1">
        {route === 'home' && <HomePage />}
        {route === 'menu' && <MenuPage />}
        {route === 'plans' && <PlansPage />}
        {route === 'story' && <StoryPage />}
        {route === 'contact' && <ContactPage />}
        {route === 'cart' && <CartPage />}
      </main>

      <Footer />

      <DishDetailModal />
      <LoginModal />
      <WhatsAppButton />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1F1A16] text-[#FAF6EE] text-xs font-medium shadow-lg animate-page-enter"
        >
          <Check className="w-4 h-4 text-[#E09F1F] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <DabbaProvider>
      <DabbaShell />
    </DabbaProvider>
  );
}

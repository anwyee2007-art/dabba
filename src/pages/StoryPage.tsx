import React from 'react';
import { useDabba } from '../context/DabbaContext';
import { KITCHEN_HERO_IMAGE } from '../data/dabbaData';

export function StoryPage() {
  const { navigate } = useDabba();

  return (
    <div className="bg-[#FAF6EE] min-h-screen py-14 px-6 animate-page-enter">
      <div className="max-w-6xl mx-auto">
        {/* Editorial Opening */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A62B21]">
            Our Story
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-bold text-[#1F1A16] leading-[1.1] text-balance">
            Because everyone deserves a ghar ka khana.
          </h1>
          <p className="mt-5 text-lg text-[#5C5147] leading-relaxed">
            DABBA began with a simple memory: the unmistakable sound of steel clasps unlocking at 1:00 PM in a shared PG room, followed by the warm aroma of cumin-tempered dal and freshly rolled phulkas.
          </p>
        </div>

        {/* Hero Kitchen Documentary Image */}
        <div className="mt-10 relative rounded-3xl overflow-hidden aspect-[16/9] bg-[#1F1A16] shadow-md">
          <img
            src={KITCHEN_HERO_IMAGE}
            alt="DABBA home-style kitchen preparing fresh dal tadka and packing steel tiffins"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6 text-[#FAF6EE] max-w-xl">
            <p className="font-display text-xl sm:text-2xl font-bold">
              6:00 AM · Our kitchen lights switch on before the city wakes up.
            </p>
            <p className="mt-1 text-sm text-[#EAE1D4]">
              Small-batch cooking led by home chefs who season every dish the way they cook for their own family.
            </p>
          </div>
        </div>

        {/* Culinary Commitments */}
        <div className="mt-12 py-8 border-y border-[#1F1A16]/12 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="font-display text-2xl font-bold text-[#A62B21]">Fresh Daily</p>
            <p className="mt-1 text-xs text-[#5C5147]">Cooked right before dispatch</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-[#1F1A16]">Pure Steel</p>
            <p className="mt-1 text-xs text-[#5C5147]">Food-grade stainless-steel tiers</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-[#2D5A36]">Zero Soda</p>
            <p className="mt-1 text-xs text-[#5C5147]">No preservatives or food colour</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-[#C85A17]">Four Cities</p>
            <p className="mt-1 text-xs text-[#5C5147]">Local neighbourhood kitchens</p>
          </div>
        </div>

        {/* Narrative Chapters */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A62B21]">Living Away From Home</span>
            <h2 className="font-display text-3xl font-bold text-[#1F1A16]">
              Restaurant food gets tiring by Wednesday.
            </h2>
            <p className="text-base text-[#5C5147] leading-relaxed">
              When students, doctors, and young professionals move to a new city, food quickly turns into either heavy, oily restaurant deliveries or skipped dinners over late-night laptops.
            </p>
            <p className="text-base text-[#5C5147] leading-relaxed">
              We built DABBA to bridge that gap: light, honest, everyday regional Indian food that never feels heavy—cooked in cold-pressed groundnut oil and pure cow ghee, with rotating menus across North, South, Gujarati, and Maharashtrian kitchens.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden aspect-[4/3] shadow-sm border border-[#1F1A16]/10">
            <img
              src="/src/assets/images/dish_dal_tadka_rice_1797479339701.jpg"
              alt="Homestyle Dal Tadka and Jeera Rice"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1 rounded-2xl overflow-hidden aspect-[4/3] shadow-sm border border-[#1F1A16]/10">
            <img
              src="/src/assets/images/dish_south_indian_meal_1797479341559.jpg"
              alt="Fresh South Indian Comfort Meal on banana leaf"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="order-1 md:order-2 space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#A62B21]">Zero Plastic, Pure Steel</span>
            <h2 className="font-display text-3xl font-bold text-[#1F1A16]">
              Hot food belongs in steel, not plastic tubs.
            </h2>
            <p className="text-base text-[#5C5147] leading-relaxed">
              Hot dal and freshly steamed rice should never sit inside flimsy single-use plastic containers. Every DABBA meal travels in sanitised, hospital-grade stainless-steel compartments tucked inside quilted thermal totes.
            </p>
            <p className="text-base text-[#5C5147] leading-relaxed">
              You enjoy a hot, leak-free lunch, rinse the steel tiers, and leave them out for the next day&apos;s exchange—zero landfill waste, 100% familiar warmth.
            </p>
          </div>
        </div>

        {/* Closing Story CTA */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-[#F1EADF] border border-[#1F1A16]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1F1A16]">
              Taste today&apos;s home-cooked menu.
            </h3>
            <p className="mt-1 text-sm text-[#5C5147]">
              Try a single Daily Tiffin first, or switch to a Weekly or Monthly plan anytime.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => navigate('menu')}
              className="px-5 py-3 rounded-xl bg-[#A62B21] text-[#FAF6EE] text-sm font-semibold hover:bg-[#8D231A] cursor-pointer"
            >
              Explore Today&apos;s Menu
            </button>
            <button
              onClick={() => navigate('plans')}
              className="px-5 py-3 rounded-xl bg-white border border-[#1F1A16]/15 text-[#1F1A16] text-sm font-semibold hover:bg-[#FAF6EE] cursor-pointer"
            >
              View Plans
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

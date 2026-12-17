import React, { useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Sprout,
  Utensils,
} from 'lucide-react';
import { DishCard } from '../components/DishCard';
import { MotionReveal, SpiceMotifFloat } from '../components/MotionReveal';
import { TiffinHero3D } from '../components/TiffinHero3D';
import { useDabba } from '../context/DabbaContext';
import { FAQS, FOOD_CATEGORIES, KITCHEN_HERO_IMAGE, TESTIMONIALS } from '../data/dabbaData';
import type { FoodCategory } from '../types/dabba';

const CRAFT_STAGES = [
  {
    id: 'veg',
    title: 'Freshly Chopped Vegetables',
    caption: 'Sourced from local markets each morning—washed, hand-peeled, and chopped fresh for every batch.',
    detail: 'Zero frozen mixes or pre-cut stock.',
    image: KITCHEN_HERO_IMAGE,
  },
  {
    id: 'spices',
    title: 'Whole Spices Roasted & Ground',
    caption: 'Cumin, coriander seeds, Kashmiri chillies, and cardamom roasted slow in small batches.',
    detail: 'Stone-ground aromatic masalas without artificial colours.',
    image: '/src/assets/images/dish_pithla_bhakri_1797479342585.jpg',
  },
  {
    id: 'tadka',
    title: 'Dal Tempered with Desi Ghee',
    caption: 'Slow-simmered lentils finished with a sizzling tadka of cow ghee, mustard seeds, and curry leaves.',
    detail: 'Cooked fresh right before lunch and dinner dispatch.',
    image: '/src/assets/images/dish_dal_tadka_rice_1797479339701.jpg',
  },
  {
    id: 'chapati',
    title: 'Fresh Phulkas Off the Tawa',
    caption: 'Hand-rolled whole wheat rotis puffed directly over flame and brushed lightly with warm ghee.',
    detail: 'Wrapped in breathable cotton cloth inside steel tiers.',
    image: '/src/assets/images/dish_punjabi_chole_thali_1797479340828.jpg',
  },
  {
    id: 'packing',
    title: 'Packed in Stainless-Steel Dabbas',
    caption: 'Layered into gleaming food-grade steel compartments inside insulated totes so every bite stays warm.',
    detail: 'Zero single-use plastic touching hot food.',
    image: '/src/assets/images/dish_gujarati_thali_1797479342462.jpg',
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    label: 'Step One',
    title: 'Choose Your Meal',
    desc: 'Explore our daily menu and select your favourite regional dishes.',
    icon: 'menu',
  },
  {
    label: 'Step Two',
    title: 'Pick Your Plan',
    desc: 'Choose a single meal, weekly plan or monthly subscription.',
    icon: 'plan',
  },
  {
    label: 'Step Three',
    title: 'We Cook Fresh',
    desc: 'Our home-style kitchen prepares your food fresh for the day.',
    icon: 'cook',
  },
  {
    label: 'Step Four',
    title: 'Delivered to You',
    desc: 'Your warm steel tiffin arrives at your doorstep, ready to enjoy.',
    icon: 'deliver',
  },
];

export function HomePage() {
  const { dishes, plans, navigate, addDishToCart, setActiveDishModal } = useDabba();
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory>('All');
  const [craftIdx, setCraftIdx] = useState(0);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const galleryRef = useRef<HTMLDivElement>(null);

  const visibleDishes =
    selectedCategory === 'All'
      ? dishes.filter((d) => d.featuredOnHome)
      : dishes.filter((d) => d.category === selectedCategory);

  const scrollGallery = (dir: -1 | 1) => {
    if (!galleryRef.current) return;
    galleryRef.current.scrollBy({ left: dir * 360, behavior: 'smooth' });
  };

  const activeTestimonial = TESTIMONIALS[testimonialIdx];

  return (
    <div className="bg-[#FAF6EE]">
      {/* SECTION 1A: SCROLL-DRIVEN 3D STAINLESS-STEEL TIFFIN ANIMATION */}
      <TiffinHero3D />

      {/* SECTION 1B: EDITORIAL HERO TEXT & CTAs DIRECTLY UNDER THE ANIMATION */}
      <section className="relative overflow-hidden py-16 sm:py-20 px-6 border-t border-[#1F1A16]/10 bg-[#FAF6EE]">
        <SpiceMotifFloat
          variant="leaf"
          className="hidden md:block absolute top-10 left-[8%] w-12 h-12"
        />
        <SpiceMotifFloat
          variant="anise"
          className="hidden md:block absolute bottom-10 right-[10%] w-14 h-14"
        />

        <MotionReveal className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#A62B21]">
            Fresh Homemade Tiffins · Steel Packed Daily
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.3rem,4.6vw,3.9rem)] font-bold leading-[1.08] tracking-tight text-[#1F1A16] text-balance">
            Not just a meal. A little taste of home.
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#5C5147] max-w-2xl mx-auto">
            Freshly cooked Indian meals, packed with love and delivered straight to your doorstep.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => navigate('menu')}
              className="px-7 py-3.5 rounded-xl bg-[#A62B21] text-[#FAF6EE] text-sm font-semibold hover:bg-[#8D231A] transition-all duration-200 hover:-translate-y-0.5 shadow-sm cursor-pointer whitespace-nowrap"
            >
              Explore Today&apos;s Menu
            </button>
            <button
              onClick={() => navigate('plans')}
              className="px-7 py-3.5 rounded-xl bg-white text-[#1F1A16] border border-[#1F1A16]/18 text-sm font-semibold hover:bg-[#F1EADF] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
            >
              Get Your Tiffin
            </button>
          </div>
        </MotionReveal>
      </section>

      {/* SECTION 2: THE FOOD REVEAL */}
      <section className="py-20 sm:py-24 px-6 border-t border-[#1F1A16]/10">
        <div className="max-w-7xl mx-auto">
          <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A62B21]">
                Daily Kitchen Roster
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1F1A16] text-balance">
                What&apos;s cooking today?
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => scrollGallery(-1)}
                aria-label="Scroll dishes left"
                className="p-2.5 rounded-xl border border-[#1F1A16]/15 bg-white text-[#1F1A16] hover:bg-[#F1EADF] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scrollGallery(1)}
                aria-label="Scroll dishes right"
                className="p-2.5 rounded-xl border border-[#1F1A16]/15 bg-white text-[#1F1A16] hover:bg-[#F1EADF] transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('menu')}
                className="ml-2 px-4 py-2.5 rounded-xl bg-[#1F1A16] text-[#FAF6EE] text-xs font-semibold hover:bg-[#332B24] transition-colors cursor-pointer whitespace-nowrap"
              >
                Full Menu
              </button>
            </div>
          </MotionReveal>

          {/* Interactive Category Filter Bar */}
          <div className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 dabba-scrollbar">
            {FOOD_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#A62B21] text-[#FAF6EE]'
                    : 'bg-[#F1EADF] text-[#5C5147] hover:text-[#1F1A16]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Horizontal Interactive Food Gallery */}
          <div
            ref={galleryRef}
            className="mt-8 flex gap-6 overflow-x-auto pb-5 snap-x snap-mandatory dabba-scrollbar"
          >
            {visibleDishes.map((dish, idx) => (
              <MotionReveal
                key={dish.id}
                delayMs={Math.min(idx * 60, 240)}
                className="min-w-[290px] sm:min-w-[330px] max-w-[340px] shrink-0 snap-start flex"
              >
                <DishCard
                  dish={dish}
                  onAdd={(item) => addDishToCart(item, 1)}
                  onInspect={(item) => setActiveDishModal(item)}
                  className="w-full"
                />
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: THE HOMEMADE FEEL */}
      <section className="relative overflow-hidden py-20 sm:py-24 px-6 bg-[#F1EADF]/65 border-t border-[#1F1A16]/10">
        <SpiceMotifFloat
          variant="cardamom"
          className="hidden lg:block absolute top-14 right-14 w-12 h-12"
        />

        <div className="max-w-7xl mx-auto">
          <MotionReveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A62B21]">
              From Morning Prep to Your Table
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1F1A16] text-balance">
              Made like home. Delivered with love.
            </h2>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Cinematic Photograph Frame with Rising Steam */}
            <MotionReveal className="lg:col-span-7 relative rounded-2xl overflow-hidden bg-[#1F1A16] min-h-[340px] lg:min-h-[460px] shadow-md">
              <img
                src={CRAFT_STAGES[craftIdx].image}
                alt={CRAFT_STAGES[craftIdx].title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

              <div aria-hidden="true" className="absolute top-1/3 left-1/3 flex gap-4 pointer-events-none">
                <span className="w-6 h-20 rounded-full bg-white/25 blur-md animate-steam-1" />
                <span className="w-8 h-24 rounded-full bg-white/20 blur-lg animate-steam-2" />
                <span className="w-5 h-16 rounded-full bg-white/25 blur-md animate-steam-3" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-[#FAF6EE]">
                <p className="text-xs font-medium text-[#E09F1F]">
                  {CRAFT_STAGES[craftIdx].detail}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold">
                  {CRAFT_STAGES[craftIdx].title}
                </h3>
                <p className="mt-2 text-sm text-[#EAE1D4] max-w-xl leading-relaxed">
                  {CRAFT_STAGES[craftIdx].caption}
                </p>
              </div>
            </MotionReveal>

            {/* Interactive Kitchen Steps Selector */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
              {CRAFT_STAGES.map((stage, idx) => (
                <button
                  key={stage.id}
                  onClick={() => setCraftIdx(idx)}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    craftIdx === idx
                      ? 'bg-[#FAF6EE] border-[#A62B21]/40 shadow-sm translate-x-1'
                      : 'bg-transparent border-[#1F1A16]/10 hover:bg-[#FAF6EE]/60'
                  }`}
                >
                  <span
                    className={`font-display text-base font-bold ${
                      craftIdx === idx ? 'text-[#A62B21]' : 'text-[#1F1A16]'
                    }`}
                  >
                    {stage.title}
                  </span>
                  <p className="mt-1 text-xs text-[#5C5147] leading-relaxed">
                    {stage.caption}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Three Brand Promises */}
          <div className="mt-14 pt-12 border-t border-[#1F1A16]/10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <MotionReveal delayMs={0} className="space-y-2">
              <Sprout className="w-5 h-5 text-[#2D5A36]" />
              <h3 className="font-display text-xl font-bold text-[#1F1A16]">
                Fresh Every Day
              </h3>
              <p className="text-sm text-[#5C5147] leading-relaxed">
                Meals prepared fresh using carefully selected seasonal vegetables, whole spices, and cold-pressed oils.
              </p>
            </MotionReveal>
            <MotionReveal delayMs={90} className="space-y-2">
              <ShieldCheck className="w-5 h-5 text-[#A62B21]" />
              <h3 className="font-display text-xl font-bold text-[#1F1A16]">
                Hygiene First
              </h3>
              <p className="text-sm text-[#5C5147] leading-relaxed">
                Clean preparation, sanitised stainless steel tiffins, careful handling, and tamper-evident packing.
              </p>
            </MotionReveal>
            <MotionReveal delayMs={180} className="space-y-2">
              <Utensils className="w-5 h-5 text-[#C85A17]" />
              <h3 className="font-display text-xl font-bold text-[#1F1A16]">
                Balanced Meals
              </h3>
              <p className="text-sm text-[#5C5147] leading-relaxed">
                Everyday food crafted with a thoughtful combination of seasonal sabzi, protein-rich dal, and wholesome grains.
              </p>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: HOW IT WORKS */}
      <section id="how-it-works" className="py-20 sm:py-24 px-6 border-t border-[#1F1A16]/10">
        <div className="max-w-7xl mx-auto">
          <MotionReveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A62B21]">
              Simple Daily Ritual
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1F1A16] text-balance">
              Your everyday meal, made effortless.
            </h2>
          </MotionReveal>

          {/* 4-Step Horizontal Interactive Timeline with animated connector */}
          <div className="relative mt-12">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-[1px] bg-[#1F1A16]/12"
            >
              <div
                className="h-full bg-[#A62B21] transition-all duration-500 ease-out"
                style={{ width: `${(activeStepIdx / (HOW_IT_WORKS_STEPS.length - 1)) * 100}%` }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {HOW_IT_WORKS_STEPS.map((item, idx) => {
                const isActive = activeStepIdx === idx;
                return (
                  <MotionReveal key={item.label} delayMs={idx * 70}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveStepIdx(idx)}
                      onClick={() => setActiveStepIdx(idx)}
                      className={`w-full h-full text-left p-6 rounded-2xl border transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'bg-white border-[#A62B21]/40 shadow-md -translate-y-1'
                          : 'bg-[#FAF6EE] border-[#1F1A16]/10 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#A62B21]">
                          {item.label}
                        </span>
                        <span
                          className={`w-2 h-2 rounded-full transition-transform duration-300 ${
                            isActive ? 'bg-[#A62B21] scale-125' : 'bg-[#CBBBA5]'
                          }`}
                        />
                      </div>

                      <div className="my-5 h-24 flex items-center justify-center">
                        <HowItWorksIllustration type={item.icon} active={isActive} />
                      </div>

                      <h3 className="font-display text-xl font-bold text-[#1F1A16]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#5C5147] leading-relaxed">
                        {item.desc}
                      </p>
                    </button>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: SUBSCRIPTION PLANS */}
      <section className="py-20 sm:py-24 px-6 bg-[#F1EADF]/65 border-t border-[#1F1A16]/10">
        <div className="max-w-7xl mx-auto">
          <MotionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A62B21]">
                Flexible Tiffin Plans
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1F1A16] text-balance">
                Make good food a daily habit.
              </h2>
            </div>
            <button
              onClick={() => navigate('plans')}
              className="text-sm font-semibold text-[#A62B21] hover:underline cursor-pointer self-start md:self-auto"
            >
              Customise schedule &amp; dietary options &rarr;
            </button>
          </MotionReveal>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-7">
            {plans.map((plan, idx) => {
              const isHighlighted = plan.id === 'monthly';
              return (
                <MotionReveal key={plan.id} delayMs={idx * 80} className="flex">
                  <article
                    className={`w-full flex flex-col justify-between p-7 rounded-2xl border transition-all duration-200 hover:-translate-y-1 ${
                      isHighlighted
                        ? 'bg-[#1F1A16] text-[#FAF6EE] border-[#1F1A16] shadow-lg'
                        : 'bg-white text-[#1F1A16] border-[#1F1A16]/10 hover:shadow-md'
                    }`}
                  >
                    <div>
                      <p
                        className={`text-xs font-medium ${
                          isHighlighted ? 'text-[#E09F1F]' : 'text-[#A62B21]'
                        }`}
                      >
                        {plan.badgeNote}
                      </p>
                      <h3 className="mt-2 font-display text-2xl font-bold">
                        {plan.title}
                      </h3>
                      <p
                        className={`mt-1.5 text-sm ${
                          isHighlighted ? 'text-[#D6CBBE]' : 'text-[#5C5147]'
                        }`}
                      >
                        {plan.tagline}
                      </p>

                      <div className="mt-6 pb-6 border-b border-current/12 flex items-baseline gap-1.5">
                        <span className="font-mono tabular-nums text-3xl font-bold">
                          &#8377;{plan.basePricePerMeal}
                        </span>
                        <span
                          className={`text-xs ${
                            isHighlighted ? 'text-[#D6CBBE]' : 'text-[#5C5147]'
                          }`}
                        >
                          / meal · starting at &#8377;{plan.basePricePerMeal * plan.defaultDays}
                        </span>
                      </div>

                      <ul className="mt-6 space-y-3">
                        {plan.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm">
                            <Check
                              className={`w-4 h-4 mt-0.5 shrink-0 ${
                                isHighlighted ? 'text-[#E09F1F]' : 'text-[#2D5A36]'
                              }`}
                            />
                            <span
                              className={
                                isHighlighted ? 'text-[#EAE1D4]' : 'text-[#5C5147]'
                              }
                            >
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => navigate('plans', { selectedPlanId: plan.id })}
                      className={`mt-8 w-full py-3 px-4 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                        isHighlighted
                          ? 'bg-[#E09F1F] text-[#1F1A16] hover:bg-[#D19116]'
                          : 'bg-[#A62B21] text-[#FAF6EE] hover:bg-[#8D231A]'
                      }`}
                    >
                      Choose This Plan
                    </button>
                  </article>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: CUSTOMER TESTIMONIALS */}
      <section className="py-20 sm:py-24 px-6 border-t border-[#1F1A16]/10">
        <div className="max-w-5xl mx-auto">
          <MotionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A62B21]">
                From Our Dabba Community
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1F1A16] text-balance">
                A little happiness in every dabba.
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() =>
                  setTestimonialIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                aria-label="Previous customer review"
                className="p-2.5 rounded-xl border border-[#1F1A16]/15 bg-white text-[#1F1A16] hover:bg-[#F1EADF] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length)}
                aria-label="Next customer review"
                className="p-2.5 rounded-xl border border-[#1F1A16]/15 bg-white text-[#1F1A16] hover:bg-[#F1EADF] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </MotionReveal>

          <MotionReveal delayMs={80} className="mt-10 bg-white border border-[#1F1A16]/10 rounded-2xl p-8 sm:p-10 shadow-sm">
            <blockquote className="font-display text-xl sm:text-2xl leading-snug text-[#1F1A16]">
              &ldquo;{activeTestimonial.quote}&rdquo;
            </blockquote>

            <div className="mt-8 pt-6 border-t border-[#1F1A16]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-[#FAF6EE] shrink-0"
                  style={{ backgroundColor: activeTestimonial.accentColor }}
                >
                  {activeTestimonial.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1F1A16]">
                    {activeTestimonial.name}
                  </p>
                  <p className="text-xs text-[#5C5147]">
                    {activeTestimonial.role} · {activeTestimonial.location}
                  </p>
                </div>
              </div>

              <p className="text-xs text-[#5C5147]">
                Favourite Tiffin:{' '}
                <span className="font-semibold text-[#A62B21]">{activeTestimonial.favoriteDish}</span>
              </p>
            </div>

            <div className="mt-6 flex items-center gap-2">
              {TESTIMONIALS.map((t, i) => (
                <button
                  key={t.id}
                  onClick={() => setTestimonialIdx(i)}
                  aria-label={`View review by ${t.name}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    i === testimonialIdx ? 'w-8 bg-[#A62B21]' : 'w-2 bg-[#1F1A16]/20'
                  }`}
                />
              ))}
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* SEO-OPTIMISED HOMEPAGE FAQ SECTION */}
      <section
        aria-labelledby="home-faq-heading"
        className="py-20 sm:py-24 px-6 bg-[#FAF6EE] border-t border-[#1F1A16]/10"
      >
        <div className="max-w-4xl mx-auto">
          <MotionReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A62B21]">
              Common Questions
            </p>
            <h2
              id="home-faq-heading"
              className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1F1A16] text-balance"
            >
              Frequently asked questions about our Indian tiffin service.
            </h2>
          </MotionReveal>

          <div className="mt-10 space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <article
                  key={item.q}
                  className="bg-white rounded-2xl border border-[#1F1A16]/10 overflow-hidden transition-shadow duration-200 hover:shadow-sm"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <h3 className="font-display text-base sm:text-lg font-bold text-[#1F1A16]">
                      {item.q}
                    </h3>
                    <ChevronDown
                      className={`w-4 h-4 text-[#5C5147] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#5C5147] leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7: FINAL CTA */}
      <section className="py-20 sm:py-24 px-6 bg-[#F1EADF] border-t border-[#1F1A16]/10">
        <MotionReveal className="max-w-6xl mx-auto rounded-3xl bg-[#FAF6EE] border border-[#1F1A16]/10 p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-sm">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A62B21]">
              Ready for Lunch or Dinner?
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#1F1A16] text-balance">
              Your next favourite meal is just a click away.
            </h2>
            <p className="mt-3 text-base text-[#5C5147] leading-relaxed max-w-lg">
              Skip the cooking stress. Let us take care of your everyday meals with fresh homestyle recipes packed warm in steel dabbas.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => navigate('menu')}
                className="px-6 py-3 rounded-xl bg-[#A62B21] text-[#FAF6EE] text-sm font-semibold hover:bg-[#8D231A] transition-colors cursor-pointer"
              >
                Order Your First Tiffin
              </button>
              <button
                onClick={() => navigate('plans')}
                className="px-6 py-3 rounded-xl bg-[#F1EADF] text-[#1F1A16] text-sm font-semibold hover:bg-[#E5DAC8] transition-colors cursor-pointer"
              >
                Compare Monthly Plans
              </button>
            </div>
          </div>

          {/* Open Tiffin Box Illustration with Rising Steam */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            <div aria-hidden="true" className="absolute -top-4 flex gap-3 pointer-events-none">
              <span className="w-3 h-12 rounded-full bg-[#C85A17]/20 blur-[3px] animate-steam-1" />
              <span className="w-4 h-14 rounded-full bg-[#E09F1F]/20 blur-[3px] animate-steam-2" />
              <span className="w-3 h-10 rounded-full bg-[#C85A17]/20 blur-[3px] animate-steam-3" />
            </div>
            <svg viewBox="0 0 320 220" className="w-full max-w-xs">
              <ellipse cx="160" cy="186" rx="118" ry="18" fill="#1F1A16" opacity="0.08" />
              <g>
                <rect x="46" y="102" width="102" height="58" rx="12" fill="#D5DBE0" stroke="#7A828A" strokeWidth="2" />
                <ellipse cx="97" cy="102" rx="51" ry="13" fill="#E5E9ED" stroke="#7A828A" strokeWidth="2" />
                <ellipse cx="97" cy="102" rx="44" ry="9" fill="#E09F1F" />
                <path d="M84 102 Q97 97 110 103" stroke="#A62B21" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                <circle cx="96" cy="100" r="2.5" fill="#2D5A36" />
              </g>
              <g>
                <rect x="172" y="102" width="102" height="58" rx="12" fill="#D5DBE0" stroke="#7A828A" strokeWidth="2" />
                <ellipse cx="223" cy="102" rx="51" ry="13" fill="#E5E9ED" stroke="#7A828A" strokeWidth="2" />
                <ellipse cx="223" cy="102" rx="44" ry="9" fill="#F6F2E7" />
                <circle cx="212" cy="101" r="1.8" fill="#634124" />
                <circle cx="229" cy="103" r="1.8" fill="#634124" />
                <circle cx="220" cy="99" r="2.5" fill="#2D5A36" />
              </g>
              <g className="animate-float-gentle">
                <path d="M108 66 C108 46, 212 46, 212 66 Z" fill="#CFD5DC" stroke="#7A828A" strokeWidth="2" />
                <rect x="150" y="42" width="20" height="7" rx="3" fill="#C85A17" />
              </g>
            </svg>
          </div>
        </MotionReveal>
      </section>
    </div>
  );
}

function HowItWorksIllustration({ type, active }: { type: string; active: boolean }) {
  const stroke = active ? '#A62B21' : '#5C5147';
  if (type === 'menu') {
    return (
      <svg viewBox="0 0 120 90" className="w-24 h-20">
        <rect x="24" y="14" width="72" height="62" rx="10" fill="#F1EADF" stroke={stroke} strokeWidth="2" />
        <circle cx="48" cy="36" r="10" fill="#E09F1F" className={active ? 'animate-float-gentle' : ''} />
        <line x1="65" y1="33" x2="84" y2="33" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
        <line x1="65" y1="41" x2="78" y2="41" stroke={stroke} strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <circle cx="48" cy="58" r="7" fill="#2D5A36" />
        <line x1="65" y1="58" x2="84" y2="58" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === 'plan') {
    return (
      <svg viewBox="0 0 120 90" className="w-24 h-20">
        <rect x="20" y="20" width="80" height="54" rx="10" fill="#F1EADF" stroke={stroke} strokeWidth="2" />
        <line x1="20" y1="35" x2="100" y2="35" stroke={stroke} strokeWidth="2" />
        <circle cx="40" cy="52" r="7" fill={active ? '#A62B21' : '#C85A17'} />
        <circle cx="60" cy="52" r="7" fill="#E09F1F" />
        <circle cx="80" cy="52" r="7" fill="#2D5A36" />
      </svg>
    );
  }
  if (type === 'cook') {
    return (
      <svg viewBox="0 0 120 90" className="w-24 h-20">
        <path
          d="M36 28 Q39 18 35 12"
          stroke="#E09F1F"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          className={active ? 'animate-steam-1' : ''}
        />
        <path
          d="M60 26 Q64 15 59 9"
          stroke="#C85A17"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          className={active ? 'animate-steam-2' : ''}
        />
        <path
          d="M84 28 Q87 18 83 12"
          stroke="#E09F1F"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
          className={active ? 'animate-steam-3' : ''}
        />
        <path d="M26 42 L94 42 C94 68, 80 76, 60 76 C40 76, 26 68, 26 42 Z" fill="#E09F1F" stroke={stroke} strokeWidth="2" />
        <line x1="16" y1="45" x2="26" y2="45" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
        <line x1="94" y1="45" x2="104" y2="45" stroke={stroke} strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 90" className="w-24 h-20">
      <g className={active ? 'animate-float-gentle' : ''}>
        <path d="M46 22 C46 14, 74 14, 74 22" stroke={stroke} strokeWidth="2.2" fill="none" />
        <rect x="40" y="22" width="40" height="16" rx="4" fill="#D5DBE0" stroke={stroke} strokeWidth="2" />
        <rect x="40" y="38" width="40" height="16" rx="4" fill="#E5E9ED" stroke={stroke} strokeWidth="2" />
        <rect x="40" y="54" width="40" height="16" rx="4" fill="#D5DBE0" stroke={stroke} strokeWidth="2" />
        <line x1="35" y1="26" x2="35" y2="66" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
        <line x1="85" y1="26" x2="85" y2="66" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

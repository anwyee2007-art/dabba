import React, { useEffect, useState } from 'react';
import { Calendar, Check, Edit3, MapPin } from 'lucide-react';
import { useDabba } from '../context/DabbaContext';

const DIETARY_OPTIONS = [
  'Standard Home-Style',
  'Light Oil & Mild Spice',
  'Jain (No Onion, No Garlic)',
  'High-Protein (Extra Dal & Paneer)',
];

export function PlansPage() {
  const {
    plans,
    updatePlan,
    preselectedPlanId,
    addSubscriptionToCart,
    navigate,
    user,
  } = useDabba();

  const [selectedPlanId, setSelectedPlanId] = useState<'daily' | 'weekly' | 'monthly'>(
    preselectedPlanId,
  );
  const activePlan = plans.find((p) => p.id === selectedPlanId) || plans[1];

  const [days, setDays] = useState<number>(activePlan.defaultDays);
  const [mealSlot, setMealSlot] = useState<'Lunch' | 'Dinner' | 'Both'>('Lunch');
  const [dietary, setDietary] = useState<string>(DIETARY_OPTIONS[0]);
  const [startDate, setStartDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [address, setAddress] = useState<string>(
    user?.savedAddress || 'Flat 402, Gulmohar Residency, Kothrud, Pune 411038',
  );
  const [editPricing, setEditPricing] = useState(false);

  useEffect(() => {
    setSelectedPlanId(preselectedPlanId);
  }, [preselectedPlanId]);

  useEffect(() => {
    setDays(activePlan.defaultDays);
  }, [activePlan.id, activePlan.defaultDays]);

  const mealsPerDay = mealSlot === 'Both' ? 2 : 1;
  const totalMeals = days * mealsPerDay;
  const bothDiscount = mealSlot === 'Both' ? 0.94 : 1;
  const totalPrice = Math.round(totalMeals * activePlan.basePricePerMeal * bothDiscount);

  const handleCheckoutSubscription = (e: React.FormEvent) => {
    e.preventDefault();
    addSubscriptionToCart({
      id: `sub-${activePlan.id}-${days}-${mealSlot}`,
      type: 'subscription',
      name: `${activePlan.title} (${days} ${days === 1 ? 'Day' : 'Days'})`,
      subtitle: `${mealSlot} · ${dietary} · Starts ${startDate}`,
      unitPrice: totalPrice,
      quantity: 1,
      illustrationVariant: 'combo',
      meta: {
        planId: activePlan.id,
        days,
        mealTime: mealSlot,
        dietary,
        startDate,
        address,
      },
    });
    navigate('cart');
  };

  return (
    <div className="bg-[#FAF6EE] min-h-screen py-14 px-6 animate-page-enter">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1F1A16]/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A62B21]">
              Personalised Tiffin Schedules
            </p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#1F1A16]">
              Subscription Plans
            </h1>
            <p className="mt-2 text-base text-[#5C5147] max-w-xl">
              Customise your meal frequency, lunch or dinner preference, and dietary style before checkout.
            </p>
          </div>

          <button
            onClick={() => setEditPricing((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1F1A16]/15 bg-white text-xs font-semibold text-[#1F1A16] hover:bg-[#F1EADF] cursor-pointer self-start md:self-auto"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#A62B21]" />
            {editPricing ? 'Done Editing Rates' : 'Edit Plan Rates'}
          </button>
        </div>

        {/* Plan Selector Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => {
            const selected = plan.id === selectedPlanId;
            return (
              <div
                key={plan.id}
                onClick={() => setSelectedPlanId(plan.id)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer ${
                  selected
                    ? 'bg-[#1F1A16] text-[#FAF6EE] border-[#1F1A16] shadow-lg'
                    : 'bg-white text-[#1F1A16] border-[#1F1A16]/10 hover:border-[#A62B21]/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-xs font-medium ${
                      selected ? 'text-[#E09F1F]' : 'text-[#A62B21]'
                    }`}
                  >
                    {plan.badgeNote}
                  </span>
                  {selected && (
                    <span className="text-xs font-semibold text-[#E09F1F]">Selected</span>
                  )}
                </div>

                <h2 className="mt-2 font-display text-2xl font-bold">{plan.title}</h2>
                <p
                  className={`mt-1 text-sm ${
                    selected ? 'text-[#D6CBBE]' : 'text-[#5C5147]'
                  }`}
                >
                  {plan.tagline}
                </p>

                <div className="mt-4 pt-4 border-t border-current/12 flex items-baseline gap-2">
                  {editPricing ? (
                    <div
                      className="flex items-center gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <span className="text-xs">&#8377;</span>
                      <input
                        type="number"
                        min={50}
                        value={plan.basePricePerMeal}
                        onChange={(e) =>
                          updatePlan(plan.id, {
                            basePricePerMeal: Math.max(1, Number(e.target.value) || 0),
                          })
                        }
                        className="w-24 px-2 py-1 rounded-lg bg-[#FAF6EE] text-[#1F1A16] font-mono text-sm"
                      />
                      <span className="text-xs opacity-75">/ meal</span>
                    </div>
                  ) : (
                    <>
                      <span className="font-mono tabular-nums text-2xl font-bold">
                        &#8377;{plan.basePricePerMeal}
                      </span>
                      <span className="text-xs opacity-75">/ meal</span>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Customiser & Live Summary */}
        <form
          onSubmit={handleCheckoutSubscription}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
        >
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#1F1A16]/10 p-6 sm:p-8 space-y-7">
            {/* Day Duration */}
            <div>
              <label className="block text-sm font-bold text-[#1F1A16]">
                1. Meal Frequency Duration
              </label>
              <div className="mt-3 flex flex-wrap gap-3">
                {activePlan.dayOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDays(opt)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
                      days === opt
                        ? 'bg-[#A62B21] text-[#FAF6EE] border-[#A62B21]'
                        : 'bg-[#FAF6EE] text-[#1F1A16] border-[#1F1A16]/15 hover:bg-[#F1EADF]'
                    }`}
                  >
                    {opt} {opt === 1 ? 'Day Trial' : 'Days'}
                  </button>
                ))}
              </div>
            </div>

            {/* Lunch or Dinner */}
            <div>
              <label className="block text-sm font-bold text-[#1F1A16]">
                2. Lunch or Dinner Preference
              </label>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: 'Lunch', note: '12:00 – 1:15 PM' },
                  { id: 'Dinner', note: '7:30 – 8:45 PM' },
                  { id: 'Both', note: 'Lunch + Dinner (6% off)' },
                ].map((slot) => (
                  <button
                    key={slot.id}
                    type="button"
                    onClick={() => setMealSlot(slot.id as typeof mealSlot)}
                    className={`p-3.5 rounded-xl text-left border transition-colors cursor-pointer ${
                      mealSlot === slot.id
                        ? 'bg-[#1F1A16] text-[#FAF6EE] border-[#1F1A16]'
                        : 'bg-[#FAF6EE] text-[#1F1A16] border-[#1F1A16]/15 hover:bg-[#F1EADF]'
                    }`}
                  >
                    <p className="text-sm font-bold">{slot.id}</p>
                    <p
                      className={`text-xs mt-0.5 ${
                        mealSlot === slot.id ? 'text-[#D6CBBE]' : 'text-[#5C5147]'
                      }`}
                    >
                      {slot.note}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Dietary Preference */}
            <div>
              <label className="block text-sm font-bold text-[#1F1A16]">
                3. Dietary &amp; Spice Preference
              </label>
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DIETARY_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDietary(opt)}
                    className={`px-4 py-3 rounded-xl text-left text-sm font-medium border flex items-center justify-between transition-colors cursor-pointer ${
                      dietary === opt
                        ? 'bg-[#2D5A36] text-[#FAF6EE] border-[#2D5A36]'
                        : 'bg-[#FAF6EE] text-[#1F1A16] border-[#1F1A16]/15 hover:bg-[#F1EADF]'
                    }`}
                  >
                    <span>{opt}</span>
                    {dietary === opt && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Start Date & Address */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-1.5 text-sm font-bold text-[#1F1A16] mb-2">
                  <Calendar className="w-4 h-4 text-[#A62B21]" />
                  Start Date
                </label>
                <input
                  type="date"
                  required
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-sm font-bold text-[#1F1A16] mb-2">
                  <MapPin className="w-4 h-4 text-[#A62B21]" />
                  Delivery Address
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House/Flat, Building, Area, Pincode"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
                />
              </div>
            </div>
          </div>

          {/* Sticky Live Subscription Summary */}
          <aside className="lg:col-span-5 bg-[#F1EADF] rounded-2xl border border-[#1F1A16]/12 p-6 sm:p-8 lg:sticky lg:top-24">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#A62B21]">
              Subscription Summary
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold text-[#1F1A16]">
              {activePlan.title}
            </h3>

            <dl className="mt-6 space-y-3 text-sm border-b border-[#1F1A16]/12 pb-6">
              <div className="flex justify-between">
                <dt className="text-[#5C5147]">Duration</dt>
                <dd className="font-semibold text-[#1F1A16]">
                  {days} {days === 1 ? 'Day' : 'Days'}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C5147]">Schedule</dt>
                <dd className="font-semibold text-[#1F1A16]">{mealSlot}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C5147]">Total Meals Included</dt>
                <dd className="font-mono tabular-nums font-semibold text-[#1F1A16]">
                  {totalMeals} dabbas
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C5147]">Dietary Style</dt>
                <dd className="font-semibold text-[#1F1A16] text-right">{dietary}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C5147]">Starts On</dt>
                <dd className="font-mono tabular-nums font-semibold text-[#1F1A16]">{startDate}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-[#5C5147]">Steel Dabba Delivery</dt>
                <dd className="font-semibold text-[#2D5A36]">Free</dd>
              </div>
            </dl>

            <div className="mt-6 flex items-baseline justify-between">
              <span className="text-sm font-semibold text-[#1F1A16]">Total Subscription</span>
              <span className="font-mono tabular-nums text-3xl font-bold text-[#1F1A16]">
                &#8377;{totalPrice}
              </span>
            </div>

            <button
              type="submit"
              className="mt-6 w-full py-3.5 px-5 rounded-xl bg-[#A62B21] text-[#FAF6EE] text-sm font-semibold hover:bg-[#8D231A] transition-colors cursor-pointer"
            >
              Proceed to Checkout
            </button>

            <p className="mt-3 text-xs text-center text-[#5C5147]">
              Pause or skip any meal anytime · 100% refundable steel deposit free
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
}

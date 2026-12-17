import React, { useState } from 'react';
import { Edit3, RotateCcw, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { DishCard } from '../components/DishCard';
import { useDabba } from '../context/DabbaContext';
import { FOOD_CATEGORIES } from '../data/dabbaData';
import type { FoodCategory } from '../types/dabba';

export function MenuPage() {
  const {
    dishes,
    updateDish,
    resetCatalog,
    addDishToCart,
    setActiveDishModal,
    showToast,
  } = useDabba();

  const [category, setCategory] = useState<FoodCategory>('All');
  const [search, setSearch] = useState('');
  const [dietFilter, setDietFilter] = useState<'all' | 'specials' | 'jain' | 'protein'>('all');
  const [editorOpen, setEditorOpen] = useState(false);

  const dailySpecials = dishes.filter((d) => d.isDailySpecial);

  const filtered = dishes.filter((d) => {
    const matchesCat = category === 'All' || d.category === category;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      d.name.toLowerCase().includes(q) ||
      d.description.toLowerCase().includes(q) ||
      d.ingredients.some((i) => i.toLowerCase().includes(q));
    const matchesDiet =
      dietFilter === 'all'
        ? true
        : dietFilter === 'specials'
          ? Boolean(d.isDailySpecial)
          : dietFilter === 'jain'
            ? Boolean(d.isJainAvailable)
            : Boolean(d.isHighProtein);
    return matchesCat && matchesSearch && matchesDiet;
  });

  return (
    <div className="bg-[#FAF6EE] min-h-screen py-14 px-6 animate-page-enter">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#1F1A16]/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A62B21]">
              Freshly Prepared Daily
            </p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#1F1A16]">
              Our Tiffin Menu
            </h1>
            <p className="mt-2 text-base text-[#5C5147] max-w-xl">
              Click any dish to explore ingredients and tiffin portions, or add directly to your basket.
            </p>
          </div>

          <button
            onClick={() => setEditorOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#1F1A16]/15 bg-white text-xs font-semibold text-[#1F1A16] hover:bg-[#F1EADF] transition-colors cursor-pointer self-start md:self-auto"
          >
            <Edit3 className="w-3.5 h-3.5 text-[#A62B21]" />
            {editorOpen ? 'Close Menu Editor' : 'Customize Menu & Prices'}
          </button>
        </div>

        {/* Editable Menu Panel */}
        {editorOpen && (
          <div className="mt-6 p-6 rounded-2xl bg-[#F1EADF] border border-[#1F1A16]/12">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#1F1A16]/10">
              <div>
                <h2 className="font-display text-lg font-bold text-[#1F1A16]">
                  Live Menu Customiser
                </h2>
                <p className="text-xs text-[#5C5147]">
                  Edit any dish name, price, or description below. Changes apply immediately across the site.
                </p>
              </div>
              <button
                onClick={resetCatalog}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#1F1A16]/15 text-xs font-medium text-[#1F1A16] hover:bg-[#FAF6EE] cursor-pointer self-start"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Defaults
              </button>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dishes.map((d) => (
                <div key={d.id} className="bg-white rounded-xl p-4 border border-[#1F1A16]/10 space-y-2.5">
                  <input
                    type="text"
                    value={d.name}
                    onChange={(e) => updateDish(d.id, { name: e.target.value })}
                    aria-label={`Dish name for ${d.name}`}
                    className="w-full text-sm font-bold text-[#1F1A16] border-b border-[#1F1A16]/10 pb-1 focus:outline-none focus:border-[#A62B21]"
                  />
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#5C5147]">Price (&#8377;):</span>
                    <input
                      type="number"
                      min={50}
                      value={d.price}
                      onChange={(e) =>
                        updateDish(d.id, { price: Math.max(1, Number(e.target.value) || 0) })
                      }
                      aria-label={`Price for ${d.name}`}
                      className="w-24 px-2 py-1 rounded-lg bg-[#FAF6EE] border border-[#1F1A16]/15 font-mono text-xs tabular-nums"
                    />
                    <label className="ml-auto inline-flex items-center gap-1.5 text-xs text-[#5C5147] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={Boolean(d.isDailySpecial)}
                        onChange={(e) => {
                          updateDish(d.id, { isDailySpecial: e.target.checked });
                          showToast(`Updated ${d.name}`);
                        }}
                        className="accent-[#A62B21]"
                      />
                      Special
                    </label>
                  </div>
                  <textarea
                    rows={2}
                    value={d.description}
                    onChange={(e) => updateDish(d.id, { description: e.target.value })}
                    aria-label={`Description for ${d.name}`}
                    className="w-full text-xs text-[#5C5147] bg-[#FAF6EE] rounded-lg p-2 border border-[#1F1A16]/10 focus:outline-none focus:border-[#A62B21]"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Daily Specials Strip */}
        <div className="mt-10">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#A62B21]">
            <Sparkles className="w-4 h-4 text-[#E09F1F]" />
            <span>Today&apos;s Kitchen Specials</span>
          </div>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {dailySpecials.slice(0, 4).map((sp) => (
              <button
                key={sp.id}
                onClick={() => setActiveDishModal(sp)}
                className="text-left p-4 rounded-2xl bg-white border border-[#1F1A16]/10 hover:border-[#A62B21]/40 transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-[#A62B21] font-medium truncate">{sp.category}</p>
                  <p className="font-display text-base font-bold text-[#1F1A16] truncate">
                    {sp.name}
                  </p>
                </div>
                <span className="font-mono tabular-nums text-sm font-semibold text-[#1F1A16] shrink-0">
                  &#8377;{sp.price}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-[#5C5147] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search dal, chole, pithla, ingredients..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#5C5147] mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filter:
            </span>
            {[
              { id: 'all', label: 'All Veg Meals' },
              { id: 'specials', label: 'Daily Specials' },
              { id: 'jain', label: 'Jain Option' },
              { id: 'protein', label: 'High Protein' },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setDietFilter(f.id as typeof dietFilter)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  dietFilter === f.id
                    ? 'bg-[#1F1A16] text-[#FAF6EE]'
                    : 'bg-[#F1EADF] text-[#5C5147] hover:text-[#1F1A16]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Category Pills / Segmented Tabs */}
        <div className="mt-5 flex items-center gap-2 overflow-x-auto pb-2 dabba-scrollbar">
          {FOOD_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-[#A62B21] text-[#FAF6EE]'
                  : 'bg-white border border-[#1F1A16]/10 text-[#5C5147] hover:text-[#1F1A16]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dish Grid */}
        {filtered.length === 0 ? (
          <div className="mt-12 p-12 text-center rounded-2xl bg-white border border-[#1F1A16]/10">
            <p className="font-display text-xl font-bold text-[#1F1A16]">
              No matching tiffin dishes found
            </p>
            <p className="mt-1 text-sm text-[#5C5147]">
              Try clearing your search or selecting All categories.
            </p>
            <button
              onClick={() => {
                setCategory('All');
                setSearch('');
                setDietFilter('all');
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-[#A62B21] text-[#FAF6EE] text-xs font-semibold cursor-pointer"
            >
              Show Full Menu
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onAdd={(item) => addDishToCart(item, 1)}
                onInspect={(item) => setActiveDishModal(item)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

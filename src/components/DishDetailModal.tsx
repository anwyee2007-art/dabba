import React, { useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { useDabba } from '../context/DabbaContext';
import { DishVisual } from './DishVisual';

export function DishDetailModal() {
  const { activeDishModal, setActiveDishModal, addDishToCart } = useDabba();
  const [qty, setQty] = useState(1);

  if (!activeDishModal) return null;

  const dish = activeDishModal;

  const handleClose = () => {
    setQty(1);
    setActiveDishModal(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
    >
      <div
        className="bg-[#FAF6EE] text-[#1F1A16] max-w-2xl w-full rounded-2xl overflow-hidden shadow-2xl border border-[#1F1A16]/12 animate-page-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative aspect-[4/3] md:aspect-auto md:h-full bg-[#F1EADF]">
            <DishVisual
              name={dish.name}
              image={dish.image}
              illustrationVariant={dish.illustrationVariant}
              className="w-full h-full"
            />
          </div>

          <div className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-[#5C5147]">
                  <span>{dish.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#2D5A36] font-medium">
                    {dish.isVeg ? 'Pure Veg' : 'Non-Veg'}
                  </span>
                </div>
                <button
                  onClick={handleClose}
                  aria-label="Close dish details"
                  className="p-1.5 rounded-lg text-[#5C5147] hover:bg-[#EFE7D8] hover:text-[#1F1A16] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h3 id="dish-modal-title" className="mt-2 font-display text-2xl font-bold text-[#1F1A16]">
                {dish.name}
              </h3>

              <p className="mt-2 text-sm text-[#5C5147] leading-relaxed">{dish.description}</p>

              <div className="mt-4 pt-4 border-t border-[#1F1A16]/10 space-y-3">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#A62B21]">
                    Tiffin Portions
                  </span>
                  <p className="mt-1 text-xs text-[#1F1A16] font-medium">{dish.portionInfo}</p>
                  <p className="mt-0.5 text-xs text-[#5C5147] font-mono tabular-nums">
                    Approx. {dish.calories}
                    {dish.isJainAvailable ? ' · Jain option available' : ''}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#A62B21]">
                    Key Homestyle Ingredients
                  </span>
                  <p className="mt-1 text-xs text-[#5C5147] leading-relaxed">
                    {dish.ingredients.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#1F1A16]/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 bg-[#F1EADF] rounded-xl p-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2 rounded-lg hover:bg-white text-[#1F1A16] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-7 text-center font-mono tabular-nums text-sm font-semibold">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-2 rounded-lg hover:bg-white text-[#1F1A16] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={() => {
                  addDishToCart(dish, qty);
                  handleClose();
                }}
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#A62B21] text-[#FAF6EE] text-sm font-semibold hover:bg-[#8D231A] transition-colors cursor-pointer whitespace-nowrap"
              >
                Add · &#8377;{dish.price * qty}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

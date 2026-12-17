import React from 'react';
import { Plus } from 'lucide-react';
import type { DishItem } from '../types/dabba';
import { DishVisual } from './DishVisual';

interface DishCardProps {
  dish: DishItem;
  onAdd: (dish: DishItem) => void;
  onInspect: (dish: DishItem) => void;
  className?: string;
}

export function DishCard({ dish, onAdd, onInspect, className = '' }: DishCardProps) {
  return (
    <article
      className={`group flex flex-col bg-[#FFFFFF] rounded-2xl border border-[#1F1A16]/10 overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${className}`}
    >
      <button
        type="button"
        onClick={() => onInspect(dish)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1EADF] cursor-pointer text-left"
      >
        <DishVisual
          name={dish.name}
          image={dish.image}
          illustrationVariant={dish.illustrationVariant}
          className="w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex-1 p-5 flex flex-col justify-between gap-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#5C5147]">
            <span className="truncate">{dish.category}</span>
            {/* Authentic Indian Vegetarian / Non-Veg Square Mark */}
            <span
              className="inline-flex items-center gap-1.5 shrink-0 font-medium"
              title={dish.isVeg ? '100% Pure Vegetarian' : 'Non-Vegetarian'}
            >
              <span
                className={`w-3.5 h-3.5 border rounded-[2px] inline-flex items-center justify-center ${
                  dish.isVeg ? 'border-[#2D5A36]' : 'border-[#A62B21]'
                }`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    dish.isVeg ? 'bg-[#2D5A36]' : 'bg-[#A62B21]'
                  }`}
                />
              </span>
              <span className="text-[11px]">{dish.isVeg ? 'Veg' : 'Non-Veg'}</span>
            </span>
          </div>

          <button
            type="button"
            onClick={() => onInspect(dish)}
            className="mt-2 block text-left font-display text-lg font-bold text-[#1F1A16] group-hover:text-[#A62B21] transition-colors cursor-pointer"
          >
            {dish.name}
          </button>

          <p className="mt-1.5 text-sm text-[#5C5147] leading-relaxed line-clamp-2">
            {dish.description}
          </p>
        </div>

        <div className="pt-3 border-t border-[#1F1A16]/8 flex items-center justify-between gap-3">
          <div>
            <span className="font-mono tabular-nums text-base font-semibold text-[#1F1A16]">
              &#8377;{dish.price}
            </span>
            <span className="ml-1.5 text-xs text-[#5C5147]">/ dabba</span>
          </div>

          <button
            type="button"
            onClick={() => onAdd(dish)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#A62B21] text-[#FAF6EE] text-xs font-semibold hover:bg-[#8D231A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

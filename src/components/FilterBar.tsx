import { SlidersHorizontal } from 'lucide-react';
import { categories, collaborations } from '../data/products';
import type { SortOption } from '../types';

interface FilterBarProps {
  selectedCategory: string;
  onCategoryChange: (c: string) => void;
  selectedCollab: string;
  onCollabChange: (c: string) => void;
  sortBy: SortOption;
  onSortChange: (s: SortOption) => void;
  priceRange: [number, number];
  onPriceRangeChange: (r: [number, number]) => void;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
];

export default function FilterBar({
  selectedCategory,
  onCategoryChange,
  selectedCollab,
  onCollabChange,
  sortBy,
  onSortChange,
  priceRange,
  onPriceRangeChange,
}: FilterBarProps) {
  return (
    <div className="bg-white/3 border border-white/8 rounded-2xl p-5 space-y-6 sticky top-24">
      <div className="flex items-center gap-2 text-slate-300 font-semibold text-sm">
        <SlidersHorizontal className="w-4 h-4 text-violet-400" />
        Filters
      </div>

      {/* Category */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Category</p>
        <div className="space-y-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => onCategoryChange(cat)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                selectedCategory === cat
                  ? 'bg-violet-600/25 text-violet-300 border border-violet-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Sort By</p>
        <select
          value={sortBy}
          onChange={e => onSortChange(e.target.value as SortOption)}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-violet-500/50 transition-all"
        >
          {sortOptions.map(opt => (
            <option key={opt.value} value={opt.value} className="bg-[#1a1a2e]">
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {/* Price range */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
          Price Range
          <span className="ml-2 text-violet-400 normal-case font-medium">
            ${priceRange[0]} – ${priceRange[1]}
          </span>
        </p>
        <input
          type="range"
          min={0}
          max={200}
          value={priceRange[1]}
          onChange={e => onPriceRangeChange([priceRange[0], Number(e.target.value)])}
          className="w-full accent-violet-500"
        />
      </div>

      {/* Collaboration */}
      <div>
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Collaboration</p>
        <div className="space-y-1 max-h-52 overflow-y-auto">
          {collaborations.map(collab => (
            <button
              key={collab}
              onClick={() => onCollabChange(collab)}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-all ${
                selectedCollab === collab
                  ? 'bg-violet-600/25 text-violet-300 border border-violet-500/30'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
              }`}
            >
              {collab}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

import { Star, ShoppingBag } from 'lucide-react';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
  onAddToCart: (product: Product) => void;
}

const badgeColors: Record<string, string> = {
  'Best Seller': 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  'New Drop': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  'Limited': 'bg-rose-500/20 text-rose-300 border-rose-500/30',
  'Sale': 'bg-violet-500/20 text-violet-300 border-violet-500/30',
};

export default function ProductCard({ product, onClick, onAddToCart }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div
      className="group bg-white/3 border border-white/8 rounded-2xl overflow-hidden hover:border-violet-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-violet-900/20 cursor-pointer"
      onClick={onClick}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {product.badge && (
          <span className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full border ${badgeColors[product.badge] ?? 'bg-slate-500/20 text-slate-300 border-slate-500/30'}`}>
            {product.badge}
          </span>
        )}

        {!product.inStock && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-slate-300 font-semibold text-sm bg-black/60 px-3 py-1.5 rounded-full">
              Out of Stock
            </span>
          </div>
        )}

        {discount && (
          <span className="absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-full bg-rose-600 text-white">
            -{discount}%
          </span>
        )}

        {product.inStock && (
          <button
            onClick={e => { e.stopPropagation(); onAddToCart(product); }}
            className="absolute bottom-3 right-3 w-10 h-10 bg-violet-600 hover:bg-violet-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0 shadow-lg"
          >
            <ShoppingBag className="w-4 h-4 text-white" />
          </button>
        )}
      </div>

      {/* Info */}
      <div className="p-4">
        {product.collaboration && (
          <p className="text-xs text-violet-400 font-medium mb-1 truncate">{product.collaboration}</p>
        )}
        <h3 className="text-sm font-bold text-slate-100 truncate group-hover:text-white transition-colors">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mt-1.5 mb-3">
          <Star className="w-3.5 h-3.5 text-amber-400" fill="currentColor" />
          <span className="text-xs text-slate-400">
            {product.rating} ({product.reviews})
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-black text-white">${product.price}</span>
            {product.originalPrice && (
              <span className="text-xs text-slate-500 line-through">${product.originalPrice}</span>
            )}
          </div>

          {product.colors && product.colors.length > 0 && (
            <div className="flex gap-1">
              {product.colors.slice(0, 3).map((color, i) => (
                <div
                  key={i}
                  className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0"
                  style={{ backgroundColor: color }}
                />
              ))}
              {product.colors.length > 3 && (
                <span className="text-xs text-slate-500">+{product.colors.length - 3}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

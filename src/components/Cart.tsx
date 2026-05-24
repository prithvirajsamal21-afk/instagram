import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react';
import type { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  total: number;
  onClose: () => void;
  onRemove: (index: number) => void;
  onUpdateQuantity: (index: number, quantity: number) => void;
}

export default function Cart({ items, total, onClose, onRemove, onUpdateQuantity }: CartProps) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-[#12121c] border-l border-white/10 w-full max-w-md flex flex-col shadow-2xl shadow-black/60">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/8">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-violet-400" />
            <h2 className="text-lg font-bold text-white">Your Cart</h2>
            {items.length > 0 && (
              <span className="text-xs bg-violet-600/30 text-violet-300 px-2 py-0.5 rounded-full border border-violet-500/30">
                {items.reduce((s, i) => s + i.quantity, 0)}
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 bg-white/8 hover:bg-white/15 rounded-full flex items-center justify-center transition-colors"
          >
            <X className="w-4 h-4 text-slate-400" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-48 text-center">
              <ShoppingBag className="w-10 h-10 text-slate-700 mb-3" />
              <p className="text-slate-500 font-medium">Your cart is empty</p>
              <p className="text-slate-600 text-sm mt-1">Add some items to get started</p>
            </div>
          ) : (
            items.map((item, index) => (
              <div key={index} className="flex gap-4 bg-white/3 border border-white/8 rounded-xl p-3">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 object-cover rounded-lg shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-semibold text-slate-200 truncate">{item.product.name}</h4>
                  <div className="flex gap-2 mt-0.5 mb-2">
                    {item.selectedSize && (
                      <span className="text-xs text-slate-500">{item.selectedSize}</span>
                    )}
                    {item.selectedColor && (
                      <span
                        className="inline-block w-3 h-3 rounded-full border border-white/20 mt-0.5"
                        style={{ backgroundColor: item.selectedColor }}
                      />
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 bg-white/5 rounded-lg border border-white/8">
                      <button
                        onClick={() => onUpdateQuantity(index, item.quantity - 1)}
                        className="w-7 h-7 flex items-center justify-center hover:text-violet-400 transition-colors text-slate-400"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm text-slate-200 w-5 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(index, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center hover:text-violet-400 transition-colors text-slate-400"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-white">${item.product.price * item.quantity}</span>
                      <button
                        onClick={() => onRemove(index)}
                        className="text-slate-600 hover:text-rose-400 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-6 border-t border-white/8 space-y-4">
            <div className="flex items-center justify-between text-sm text-slate-400">
              <span>Subtotal</span>
              <span className="text-white font-bold text-base">${total.toFixed(2)}</span>
            </div>
            <p className="text-xs text-slate-600">Shipping & taxes calculated at checkout</p>
            <button className="w-full flex items-center justify-center gap-2 py-3.5 bg-violet-600 hover:bg-violet-500 rounded-xl font-semibold text-white transition-all shadow-lg shadow-violet-900/30">
              Checkout
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

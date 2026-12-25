import React, { useState } from 'react';
import {
ShoppingBag, X, Minus, Plus, Trash2, Heart, Tag
} from 'lucide-react';
import { formatINR, useApp } from './core';
import { TextileArtwork } from './ui';
export const CartDrawer = () => {
const { cartOpen, setCartOpen, cart, cartSummary, updateCartQty, removeFromCart, navigate } = useApp();
if (!cartOpen) return null;
return (
<div className="fixed inset-0 z-[80] flex justify-end">
<div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setCartOpen(false)} />
<div className="relative w-full max-w-md bg-[#FBF7F2] h-full shadow-2xl flex flex-col">
<div className="p-4 bg-[#420D17] text-[#FBF7F2] flex items-center justify-between">
<div className="flex items-center gap-2 font-serif text-xl font-bold">
<ShoppingBag className="w-5 h-5 text-[#C6A15B]" /> Your Shopping Bag
</div>
<button onClick={() => setCartOpen(false)} aria-label="Close bag"><X className="w-5 h-5" /></button>
</div>
<div className="flex-1 overflow-y-auto p-4 space-y-3">
{cart.length === 0 ? (
<div className="text-center py-16">
<ShoppingBag className="w-12 h-12 text-[#D8C5AD] mx-auto mb-3" />
<div className="font-serif text-xl text-[#420D17]">Your bag is empty</div>
<button onClick={() => { setCartOpen(false); navigate('catalog'); }} className="mt-4 px-6 py-2.5 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase">
Start Shopping
</button>
</div>
) : cart.map((item) => (
<div key={item.key} className="bg-white rounded-2xl border border-[#E8DCCB] p-3 flex gap-3">
<div className="w-16 h-20 rounded-xl overflow-hidden shrink-0">
<TextileArtwork color={item.color?.hex || '#5A1421'} viewIndex={0} label={item.sku} />
</div>
<div className="flex-1 min-w-0">
<div className="text-sm font-semibold text-[#261C1B] truncate">{item.name}</div>
<div className="text-[11px] text-[#7D6C63]">{item.color?.name} • {item.size}</div>
<div className="flex items-center justify-between mt-2">
<div className="flex items-center border border-[#D8C5AD] rounded-lg">
<button onClick={() => updateCartQty(item.key, item.qty - 1)} className="px-2 py-1" aria-label="Decrease quantity"><Minus className="w-3 h-3" /></button>
<span className="px-2 text-xs font-bold">{item.qty}</span>
<button onClick={() => updateCartQty(item.key, item.qty + 1)} className="px-2 py-1" aria-label="Increase quantity"><Plus className="w-3 h-3" /></button>
</div>
<div className="text-sm font-bold text-[#5A1421]">{formatINR(item.discountPrice * item.qty)}</div>
</div>
</div>
<button onClick={() => removeFromCart(item.key)} className="text-[#9C8B7D] hover:text-red-700 self-start" aria-label="Remove item">
<Trash2 className="w-4 h-4" />
</button>
</div>
))}
</div>
{cart.length > 0 && (
<div className="p-4 bg-white border-t border-[#E8DCCB] space-y-3">
<div className="flex justify-between text-sm">
<span className="text-[#7D6C63]">Subtotal</span>
<span className="font-bold text-[#420D17]">{formatINR(cartSummary.subtotal)}</span>
</div>
<div className="grid grid-cols-2 gap-2">
<button onClick={() => { setCartOpen(false); navigate('cart'); }} className="py-2.5 rounded-xl border border-[#5A1421] text-[#5A1421] text-xs font-bold uppercase">
View Bag
</button>
<button onClick={() => { setCartOpen(false); navigate('checkout'); }} className="py-2.5 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase">
Checkout
</button>
</div>
</div>
)}
</div>
</div>
);
};
export const CartPage = () => {
const { cart, cartSummary, updateCartQty, removeFromCart, appliedCoupon, applyCouponCode, removeCoupon, navigate, toggleWishlist } = useApp();
const [code, setCode] = useState('');
if (cart.length === 0) {
return (
<div className="max-w-3xl mx-auto px-4 py-20 text-center">
<ShoppingBag className="w-16 h-16 text-[#D8C5AD] mx-auto mb-4" />
<h1 className="font-serif text-3xl font-bold text-[#420D17]">Your Shopping Bag is Empty</h1>
<p className="text-sm text-[#7D6C63] mt-2 mb-6">Explore our handloom sarees and designer collections to add timeless pieces.</p>
<button onClick={() => navigate('catalog')} className="px-8 py-3 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase tracking-wider">
Explore Collections
</button>
</div>
);
}
return (
<div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
<h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#420D17] mb-6">Shopping Bag</h1>
<div className="grid lg:grid-cols-12 gap-8">
<div className="lg:col-span-8 space-y-4">
{cart.map((item) => (
<div key={item.key} className="bg-white rounded-2xl border border-[#E8DCCB] p-4 flex gap-4">
<div className="w-24 h-32 rounded-xl overflow-hidden shrink-0">
<TextileArtwork color={item.color?.hex || '#5A1421'} viewIndex={0} label={item.sku} />
</div>
<div className="flex-1">
<div className="flex justify-between gap-2">
<h3 className="font-serif text-lg font-bold text-[#420D17]">{item.name}</h3>
<button onClick={() => removeFromCart(item.key)} className="text-[#9C8B7D] hover:text-red-700" aria-label="Remove item"><Trash2 className="w-4 h-4" /></button>
</div>
<div className="text-xs text-[#7D6C63] mt-1">{item.color?.name} • {item.size}</div>
<div className="flex flex-wrap items-center justify-between gap-3 mt-4">
<div className="flex items-center border border-[#D8C5AD] rounded-xl">
<button onClick={() => updateCartQty(item.key, item.qty - 1)} className="px-3 py-1.5" aria-label="Decrease quantity"><Minus className="w-3.5 h-3.5" /></button>
<span className="px-3 text-xs font-bold">{item.qty}</span>
<button onClick={() => updateCartQty(item.key, item.qty + 1)} className="px-3 py-1.5" aria-label="Increase quantity"><Plus className="w-3.5 h-3.5" /></button>
</div>
<div className="flex items-baseline gap-2">
<span className="font-bold text-lg text-[#5A1421]">{formatINR(item.discountPrice * item.qty)}</span>
{item.price > item.discountPrice && (
<span className="text-xs text-[#7D6C63] line-through">{formatINR(item.price * item.qty)}</span>
)}
</div>
</div>
<button
onClick={() => { toggleWishlist(item.productId); removeFromCart(item.key); }}
className="text-[11px] font-semibold text-[#8C6A26] hover:underline mt-3 inline-flex items-center gap-1"
>
<Heart className="w-3 h-3" /> Save for Later
</button>
</div>
</div>
))}
</div>
<div className="lg:col-span-4 space-y-4">
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-5">
<h3 className="text-xs font-bold uppercase tracking-wider text-[#420D17] mb-3 flex items-center gap-1.5">
<Tag className="w-4 h-4 text-[#8C6A26]" /> Apply Coupon
</h3>
{appliedCoupon ? (
<div className="flex items-center justify-between bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs">
<span className="font-bold text-emerald-900">{appliedCoupon.code} applied!</span>
<button onClick={removeCoupon} className="text-red-700 font-semibold">Remove</button>
</div>
) : (
<div className="flex gap-2">
<input
value={code}
onChange={(e) => setCode(e.target.value.toUpperCase())}
placeholder="WELCOME10 / FESTIVE15"
className="flex-1 px-3 py-2 rounded-xl border border-[#D8C5AD] text-xs uppercase outline-none"
/>
<button onClick={() => { applyCouponCode(code); setCode(''); }} className="px-4 py-2 rounded-xl bg-[#420D17] text-white text-xs font-bold uppercase">
Apply
</button>
</div>
)}
</div>
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-5 space-y-3 text-sm">
<h3 className="font-serif text-xl font-bold text-[#420D17] pb-2 border-b border-[#F5EFE6]">Order Summary</h3>
<div className="flex justify-between"><span>Bag Total (MRP)</span><span>{formatINR(cartSummary.mrpTotal)}</span></div>
<div className="flex justify-between text-emerald-800"><span>Product Discount</span><span>-{formatINR(cartSummary.productDiscount)}</span></div>
{cartSummary.couponDiscount > 0 && (
<div className="flex justify-between text-emerald-800"><span>Coupon Discount</span><span>-{formatINR(cartSummary.couponDiscount)}</span></div>
)}
<div className="flex justify-between">
<span>Delivery Charges</span>
<span>{cartSummary.delivery === 0 ? <strong className="text-emerald-800">FREE</strong> : formatINR(cartSummary.delivery)}</span>
</div>
<div className="border-t border-[#E8DCCB] pt-3 flex justify-between text-base font-bold text-[#420D17]">
<span>Grand Total</span>
<span>{formatINR(cartSummary.grandTotal)}</span>
</div>
<button onClick={() => navigate('checkout')} className="w-full py-3.5 rounded-xl bg-[#5A1421] hover:bg-[#420D17] text-white text-xs font-bold uppercase tracking-wider mt-2">
Proceed to Checkout
</button>
</div>
</div>
</div>
</div>
);
};

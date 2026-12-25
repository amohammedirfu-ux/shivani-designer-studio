import React, { useState, useEffect } from 'react';
import {
ArrowLeft, CheckCircle2, Minus, Plus, ShoppingBag, Heart, MapPin, Star
} from 'lucide-react';
import { formatINR, useApp } from './core';
import { TextileArtwork, Stars } from './ui';
export const ProductDetailPage = () => {
const {
products, activeProductId, addToCart, toggleWishlist, wishlist,
navigate, user, userProfile, reviews, addReview, showToast
} = useApp();
const product = products.find((p) => p.id === activeProductId) || products[0];
const [viewIdx, setViewIdx] = useState(0);
const [selColor, setSelColor] = useState(product?.colors?.[0]);
const [selSize, setSelSize] = useState(product?.sizes?.[0]);
const [qty, setQty] = useState(1);
const [tab, setTab] = useState('specs');
const [pin, setPin] = useState('');
const [pinMsg, setPinMsg] = useState('');
const [revRating, setRevRating] = useState(5);
const [revText, setRevText] = useState('');
useEffect(() => {
if (product) {
setSelColor(product.colors?.[0]);
setSelSize(product.sizes?.[0]);
setViewIdx(0);
setQty(1);
}
}, [product?.id]);
if (!product) return null;
const isWished = wishlist.includes(product.id);
const discPct = product.price > product.discountPrice
? Math.round(((product.price - product.discountPrice) / product.price) * 100)
: 0;
const prodReviews = reviews.filter((r) => r.productId === product.id);
const viewLabels = ['Front Drape', 'Zari Border Detail', 'Pallu & Motif', 'Blouse Piece'];
const checkPin = (e) => {
e.preventDefault();
if (!/^[1-9][0-9]{5}$/.test(pin)) {
setPinMsg('Please enter a valid 6-digit Indian PIN code.');
return;
}
const metro = ['6', '5', '4', '1'].includes(pin[0]);
setPinMsg('Express insured delivery available to ' + pin + '! Estimated arrival: ' + (metro ? '3–4 business days' : '5–7 business days') + '. COD & UPI eligible.');
};
const submitReview = async (e) => {
e.preventDefault();
if (!revText.trim()) return showToast('Please write a short review first.', 'warning');
await addReview({
productId: product.id,
rating: revRating,
comment: revText.trim(),
author: userProfile?.name || user?.displayName || 'Verified Shopper'
});
setRevText('');
};
return (
<div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
<button onClick={() => navigate('catalog')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A1421] mb-6 hover:underline">
<ArrowLeft className="w-4 h-4" /> Back to Collections
</button>
<div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
<div className="lg:col-span-6 space-y-4">
<div className="aspect-[4/5] rounded-3xl overflow-hidden border border-[#E8DCCB] shadow-lg bg-[#F5EFE6]">
<TextileArtwork color={selColor?.hex || '#5A1421'} accent="#D9B66B" viewIndex={viewIdx} label={product.sku} />
</div>
<div className="grid grid-cols-4 gap-3">
{viewLabels.map((lbl, idx) => (
<button
key={lbl}
onClick={() => setViewIdx(idx)}
className={'rounded-xl overflow-hidden border-2 transition-all ' + (viewIdx === idx ? 'border-[#5A1421] ring-2 ring-[#C6A15B]/40' : 'border-[#E8DCCB] opacity-75 hover:opacity-100')}
>
<div className="aspect-[4/5]">
<TextileArtwork color={selColor?.hex || '#5A1421'} accent="#D9B66B" viewIndex={idx} label={product.sku} />
</div>
<div className="text-[10px] py-1 text-center bg-white font-medium truncate px-1">{lbl}</div>
</button>
))}
</div>
</div>
<div className="lg:col-span-6 space-y-5">
<div>
<div className="text-xs uppercase tracking-[0.2em] text-[#8C6A26] font-bold mb-1">
{product.category} • SKU: {product.sku}
</div>
<h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#420D17] leading-tight">
{product.name}
</h1>
<div className="flex items-center gap-3 mt-2.5">
<Stars rating={product.rating} size="w-4 h-4" />
<span className="text-sm font-semibold">{(product.rating || 4.8).toFixed(1)}</span>
<span className="text-xs text-[#7D6C63]">({(product.reviewCount || 0) + prodReviews.length} reviews)</span>
</div>
</div>
<div className="bg-[#F5EFE6] rounded-2xl p-4 border border-[#E8DCCB]">
<div className="flex items-baseline gap-3">
<span className="text-3xl font-bold text-[#5A1421]">{formatINR(product.discountPrice)}</span>
{product.price > product.discountPrice && (
<>
<span className="text-base text-[#7D6C63] line-through">{formatINR(product.price)}</span>
<span className="px-2.5 py-0.5 rounded-full bg-[#5A1421] text-white text-xs font-bold">{discPct}% OFF</span>
</>
)}
</div>
<div className="text-xs text-[#7D6C63] mt-1">Inclusive of all taxes • Complimentary silk storage cover</div>
</div>
<div>
<div className="text-xs font-bold uppercase tracking-wider text-[#420D17] mb-2">
Colour: <span className="text-[#8C6A26]">{selColor?.name}</span>
</div>
<div className="flex gap-2.5 flex-wrap">
{(product.colors || []).map((c) => (
<button
key={c.name}
onClick={() => setSelColor(c)}
className={'flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-medium ' + (selColor?.name === c.name ? 'border-[#5A1421] bg-[#F5EFE6]' : 'border-[#D8C5AD] bg-white')}
>
<span className="w-4 h-4 rounded-full border border-black/10" style={{ backgroundColor: c.hex }} />
{c.name}
</button>
))}
</div>
</div>
<div>
<div className="text-xs font-bold uppercase tracking-wider text-[#420D17] mb-2">Size / Drape</div>
<div className="flex flex-wrap gap-2">
{(product.sizes || []).map((s) => (
<button
key={s}
onClick={() => setSelSize(s)}
className={'px-3.5 py-2 rounded-xl border text-xs font-semibold ' + (selSize === s ? 'bg-[#5A1421] text-white border-[#5A1421]' : 'bg-white border-[#D8C5AD] text-[#261C1B]')}
>
{s}
</button>
))}
</div>
</div>
<div className="text-sm font-semibold">
{product.stock <= 0 ? (
<span className="text-red-700">Out of Stock</span>
) : product.stock <= 5 ? (
<span className="text-amber-700">Hurry! Only {product.stock} pieces left in atelier stock.</span>
) : (
<span className="text-emerald-800 flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4" /> In Stock ({product.stock} available)</span>
)}
</div>
<div className="flex flex-wrap gap-3 pt-2">
<div className="flex items-center border border-[#D8C5AD] rounded-xl bg-white overflow-hidden">
<button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3 py-3 hover:bg-[#F5EFE6]" aria-label="Decrease quantity"><Minus className="w-4 h-4" /></button>
<span className="px-4 font-bold text-sm">{qty}</span>
<button onClick={() => setQty(Math.min(product.stock || 1, qty + 1))} className="px-3 py-3 hover:bg-[#F5EFE6]" aria-label="Increase quantity"><Plus className="w-4 h-4" /></button>
</div>
<button
onClick={() => addToCart(product, qty, selColor, selSize)}
disabled={product.stock <= 0}
className="flex-1 min-w-[160px] py-3 px-6 rounded-xl bg-[#5A1421] hover:bg-[#420D17] text-white font-bold text-xs uppercase tracking-[0.14em] flex items-center justify-center gap-2 shadow-lg disabled:opacity-40"
>
<ShoppingBag className="w-4 h-4" /> Add to Bag
</button>
<button
onClick={() => {
if (product.stock > 0) {
addToCart(product, qty, selColor, selSize);
navigate('checkout');
}
}}
disabled={product.stock <= 0}
className="py-3 px-5 rounded-xl bg-[#C6A15B] hover:bg-[#B89146] text-[#261C1B] font-bold text-xs uppercase tracking-[0.14em] disabled:opacity-40"
>
Buy Now
</button>
<button
onClick={() => toggleWishlist(product.id)}
className="p-3 rounded-xl border border-[#D8C5AD] bg-white hover:bg-[#F5EFE6]"
aria-label="Wishlist"
>
<Heart className={'w-5 h-5 ' + (isWished ? 'fill-[#5A1421] text-[#5A1421]' : 'text-[#5A1421]')} />
</button>
</div>
<form onSubmit={checkPin} className="bg-white rounded-2xl border border-[#E8DCCB] p-4">
<div className="text-xs font-bold uppercase tracking-wider text-[#420D17] mb-2 flex items-center gap-1.5">
<MapPin className="w-4 h-4 text-[#8C6A26]" /> Check Delivery & PIN Code
</div>
<div className="flex gap-2">
<input
value={pin}
onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
placeholder="Enter 6-digit PIN (e.g. 600001)"
className="flex-1 px-3 py-2 rounded-xl border border-[#D8C5AD] text-sm outline-none"
/>
<button className="px-4 py-2 rounded-xl bg-[#420D17] text-white text-xs font-bold uppercase">Check</button>
</div>
{pinMsg && <p className="text-xs text-emerald-800 mt-2 font-medium">{pinMsg}</p>}
</form>
<div className="border-t border-[#E8DCCB] pt-4">
<div className="flex gap-5 border-b border-[#E8DCCB] text-xs font-bold uppercase tracking-wider overflow-x-auto">
{[
{ id: 'desc', label: 'Description' },
{ id: 'specs', label: 'Fabric & Specs' },
{ id: 'care', label: 'Care & Shipping' }
].map((t) => (
<button
key={t.id}
onClick={() => setTab(t.id)}
className={'pb-2.5 border-b-2 whitespace-nowrap ' + (tab === t.id ? 'border-[#5A1421] text-[#5A1421]' : 'border-transparent text-[#7D6C63]')}
>
{t.label}
</button>
))}
</div>
<div className="py-4 text-sm text-[#261C1B] leading-relaxed">
{tab === 'desc' && <p>{product.description}</p>}
{tab === 'specs' && (
<div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
{Object.entries(product.specs || {}).map(([k, v]) => (
<div key={k} className="bg-[#FBF7F2] rounded-xl p-2.5 border border-[#E8DCCB]">
<div className="text-[10px] uppercase tracking-wider text-[#8C6A26] font-bold">{k}</div>
<div className="text-xs font-semibold text-[#261C1B] mt-0.5">{v}</div>
</div>
))}
</div>
)}
{tab === 'care' && (
<ul className="space-y-2 text-xs text-[#261C1B] list-disc pl-5">
<li>Dry clean recommended for pure silk, pattu, organza, and zari pieces.</li>
<li>Store folded in breathable muslin away from direct sunlight.</li>
<li>Insured pan-India shipping. Free delivery above ₹1,999.</li>
<li>7-day easy return/exchange for unused pieces with tags intact.</li>
</ul>
)}
</div>
</div>
</div>
</div>
<section className="mt-14 pt-10 border-t border-[#E8DCCB] grid lg:grid-cols-12 gap-8">
<div className="lg:col-span-4 bg-white rounded-2xl border border-[#E8DCCB] p-6 h-fit">
<h2 className="font-serif text-2xl font-bold text-[#420D17] mb-3">Customer Ratings</h2>
<div className="flex items-baseline gap-3 mb-4">
<span className="text-4xl font-bold text-[#5A1421]">{(product.rating || 4.8).toFixed(1)}</span>
<Stars rating={product.rating} size="w-4 h-4" />
</div>
{[5, 4, 3, 2, 1].map((s) => (
<div key={s} className="flex items-center gap-2 text-xs mb-1.5">
<span className="w-6 font-semibold">{s}★</span>
<div className="flex-1 h-2 bg-[#F5EFE6] rounded-full overflow-hidden">
<div className="h-full bg-[#C6A15B] rounded-full" style={{ width: (s === 5 ? 78 : s === 4 ? 16 : s === 3 ? 4 : 1) + '%' }} />
</div>
<span className="w-8 text-right text-[#7D6C63]">{s === 5 ? '78%' : s === 4 ? '16%' : s === 3 ? '4%' : '1%'}</span>
</div>
))}
<form onSubmit={submitReview} className="mt-6 pt-5 border-t border-[#F5EFE6] space-y-3">
<h3 className="text-xs font-bold uppercase tracking-wider text-[#420D17]">Write a Review</h3>
<div className="flex gap-1">
{[1, 2, 3, 4, 5].map((s) => (
<button type="button" key={s} onClick={() => setRevRating(s)} aria-label={'Rate ' + s + ' stars'}>
<Star className={'w-5 h-5 ' + (s <= revRating ? 'fill-[#C6A15B] text-[#C6A15B]' : 'text-[#D8C5AD]')} />
</button>
))}
</div>
<textarea
value={revText}
onChange={(e) => setRevText(e.target.value)}
rows="3"
placeholder="Share your thoughts on weave, drape & zari quality..."
className="w-full p-2.5 rounded-xl border border-[#D8C5AD] text-xs outline-none"
/>
<button className="w-full py-2.5 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase tracking-wider">Submit Review</button>
</form>
</div>
<div className="lg:col-span-8 space-y-4">
<h3 className="font-serif text-2xl font-bold text-[#420D17]">Verified Reviews</h3>
{prodReviews.length === 0 ? (
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-6 text-sm text-[#7D6C63]">
Be the first to share a detailed review for this drape!
</div>
) : prodReviews.map((r) => (
<div key={r.id} className="bg-white rounded-2xl border border-[#E8DCCB] p-5">
<div className="flex items-center justify-between mb-2">
<div className="flex items-center gap-2">
<Stars rating={r.rating} />
<span className="text-sm font-bold text-[#420D17]">{r.author}</span>
</div>
<span className="text-[11px] text-[#7D6C63]">{r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-IN') : 'Recent'}</span>
</div>
<p className="text-sm text-[#261C1B]">{r.comment}</p>
</div>
))}
</div>
</section>
</div>
);
};

import React from 'react';
import {
Star, ShoppingBag, Heart, Plus, AlertCircle, CheckCircle2, X
} from 'lucide-react';
import { formatINR, useApp } from './core';
​export const SDSMonogram = ({ className = 'w-10 h-10', stroke = '#C6A15B', fill = '#5A1421' }) => (
<svg viewBox="0 0 80 80" className={className} aria-label="Shivani Designer Studio Monogram">
<rect x="3" y="3" width="74" height="74" rx="18" fill={fill} stroke={stroke} strokeWidth="2" />
<rect x="8" y="8" width="64" height="64" rx="14" fill="none" stroke={stroke} strokeWidth="0.75" strokeDasharray="3 2" opacity="0.7" />
<path d="M40 14 C35 20 33 24 40 27 C47 24 45 20 40 14 Z" fill="none" stroke={stroke} strokeWidth="1.2" />
<path d="M31 23 C33 20 36 21 38 26 M49 23 C47 20 44 21 42 26" fill="none" stroke={stroke} strokeWidth="1" opacity="0.85" />
<text x="40" y="49" textAnchor="middle" fill={stroke} fontFamily="'Cormorant Garamond', Georgia, serif" fontSize="24" fontWeight="700" letterSpacing="1.5">
SDS
</text>
<path d="M24 58 Q40 65 56 58" fill="none" stroke={stroke} strokeWidth="1.1" />
<circle cx="40" cy="61.5" r="2" fill={stroke} />
</svg>
);
​export const TextileArtwork = ({ color = '#5A1421', accent = '#D9B66B', viewIndex = 0, label = '', className = 'w-full h-full' }) => {
const uid = 'tex-' + color.replace('#', '') + '-' + viewIndex + '-' + label.replace(/[^a-z0-9]/gi, '').slice(0, 6);
if (viewIndex === 1) {
return (
<svg viewBox="0 0 400 500" className={className} preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id={uid + '-bg'} x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stopColor={color} />
<stop offset="100%" stopColor="#1E0B0E" />
</linearGradient>
<pattern id={uid + '-pat'} width="40" height="40" patternUnits="userSpaceOnUse">
<path d="M20 4 L36 20 L20 36 L4 20 Z" fill="none" stroke={accent} strokeWidth="1.1" opacity="0.55" />
<circle cx="20" cy="20" r="3" fill={accent} opacity="0.7" />
</pattern>
</defs>
<rect width="400" height="500" fill={'url(#' + uid + '-bg)'} />
<rect x="0" y="0" width="400" height="290" fill={'url(#' + uid + '-pat)'} opacity="0.65" />
<rect x="0" y="290" width="400" height="14" fill={accent} opacity="0.9" />
<rect x="0" y="308" width="400" height="140" fill={accent} opacity="0.22" />
{Array.from({ length: 10 }).map((, i) => (
<path key={i} d={'M' + (i * 40) + ' 308 L' + (i * 40 + 20) + ' 260 L' + (i * 40 + 40) + ' 308 Z'} fill={accent} opacity="0.88" />
))}
{Array.from({ length: 8 }).map((, i) => (
<circle key={i} cx={25 + i * 50} cy="378" r="14" fill="none" stroke={accent} strokeWidth="2" opacity="0.85" />
))}
{Array.from({ length: 8 }).map((, i) => (
<circle key={i} cx={25 + i * 50} cy="378" r="5" fill={accent} opacity="0.85" />
))}
<rect x="0" y="452" width="400" height="12" fill={accent} opacity="0.85" />
<rect x="0" y="464" width="400" height="36" fill={color} opacity="0.95" />
<text x="20" y="487" fill={accent} fontSize="11" letterSpacing="3" fontFamily="'Inter', sans-serif" opacity="0.9">ZARI BORDER DETAIL</text>
</svg>
);
}
if (viewIndex === 2) {
return (
<svg viewBox="0 0 400 500" className={className} preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id={uid + '-rad'} cx="50%" cy="46%" r="60%">
<stop offset="0%" stopColor={accent} stopOpacity="0.28" />
<stop offset="100%" stopColor={color} />
</radialGradient>
</defs>
<rect width="400" height="500" fill={color} />
<rect width="400" height="500" fill={'url(#' + uid + '-rad)'} />
<rect x="24" y="24" width="352" height="452" rx="8" fill="none" stroke={accent} strokeWidth="2" opacity="0.8" />
<rect x="36" y="36" width="328" height="428" rx="4" fill="none" stroke={accent} strokeWidth="0.9" strokeDasharray="6 4" opacity="0.6" />
<g transform="translate(200,235)">
<circle r="110" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.55" />
<circle r="84" fill="none" stroke={accent} strokeWidth="2" opacity="0.75" />
{Array.from({ length: 12 }).map((, i) => (
<ellipse key={i} rx="14" ry="44" transform={'rotate(' + (i * 30) + ') translate(0,-42)'} fill={accent} opacity="0.32" stroke={accent} strokeWidth="1" />
))}
<circle r="24" fill={accent} opacity="0.85" />
<circle r="12" fill={color} />
<circle r="5" fill={accent} />
</g>
<text x="200" y="425" textAnchor="middle" fill={accent} fontSize="12" letterSpacing="4" fontFamily="'Cormorant Garamond', serif" fontWeight="600">HERITAGE PALLU MEDALLION</text>
<text x="20" y="489" fill={accent} fontSize="10" letterSpacing="3" fontFamily="'Inter', sans-serif" opacity="0.85">PALLU & MOTIF CLOSE-UP</text>
</svg>
);
}
if (viewIndex === 3) {
return (
<svg viewBox="0 0 400 500" className={className} preserveAspectRatio="xMidYMid slice">
<defs>
<pattern id={uid + '-buti'} width="48" height="48" patternUnits="userSpaceOnUse">
<path d="M24 12 C28 18 32 22 24 32 C16 22 20 18 24 12 Z" fill={accent} opacity="0.55" />
</pattern>
</defs>
<rect width="400" height="500" fill="#F5EFE6" />
<rect x="44" y="54" width="312" height="360" rx="10" fill={color} opacity="0.95" />
<rect x="44" y="54" width="312" height="360" rx="10" fill={'url(#' + uid + '-buti)'} />
<rect x="44" y="348" width="312" height="22" fill={accent} opacity="0.85" />
<rect x="44" y="378" width="312" height="8" fill={accent} opacity="0.55" />
<rect x="64" y="74" width="272" height="250" rx="6" fill="none" stroke={accent} strokeWidth="0.8" opacity="0.5" />
<text x="200" y="452" textAnchor="middle" fill="#420D17" fontSize="16" fontFamily="'Cormorant Garamond', serif" fontWeight="700" letterSpacing="1">
Matched Blouse & Weave Swatch
</text>
<text x="200" y="472" textAnchor="middle" fill="#8C6A26" fontSize="10" fontFamily="'Inter', sans-serif" letterSpacing="2">
0.8M UNSTITCHED COMPLEMENT
</text>
</svg>
);
}
return (
<svg viewBox="0 0 400 500" className={className} preserveAspectRatio="xMidYMid slice">
<defs>
<linearGradient id={uid + '-base'} x1="0" y1="0" x2="1" y2="1">
<stop offset="0%" stopColor={color} />
<stop offset="70%" stopColor={color} stopOpacity="0.92" />
<stop offset="100%" stopColor="#1B0A0D" />
</linearGradient>
<linearGradient id={uid + '-sheen'} x1="0" y1="0" x2="1" y2="0">
<stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
<stop offset="45%" stopColor="#ffffff" stopOpacity="0.14" />
<stop offset="100%" stopColor="#000000" stopOpacity="0.22" />
</linearGradient>
<pattern id={uid + '-weave'} width="32" height="32" patternUnits="userSpaceOnUse">
<circle cx="16" cy="16" r="2.1" fill={accent} opacity="0.5" />
<path d="M16 7 L19 16 L16 25 L13 16 Z" fill={accent} opacity="0.18" />
</pattern>
</defs>
<rect width="400" height="500" fill={'url(#' + uid + '-base)'} />
<rect width="400" height="500" fill={'url(#' + uid + '-weave)'} />
<path d="M0 110 C120 75 210 155 400 95 L400 500 L0 500 Z" fill="rgba(0,0,0,0.14)" />
<path d="M0 175 C130 135 240 225 400 165 L400 500 L0 500 Z" fill={'url(#' + uid + '-sheen)'} />
<path d="M-20 260 C110 210 250 310 420 230 L420 500 L-20 500 Z" fill="rgba(255,255,255,0.06)" />
<path d="M0 320 C140 280 260 365 400 315 L400 500 L0 500 Z" fill="rgba(0,0,0,0.18)" />
<path d="M0 385 C150 350 260 410 400 370 L400 438 C260 478 150 418 0 452 Z" fill={accent} opacity="0.82" />
<path d="M0 398 C150 363 260 423 400 383" fill="none" stroke="#420D17" strokeWidth="1.5" opacity="0.45" />
<path d="M0 438 C150 403 260 463 400 423" fill="none" stroke="#420D17" strokeWidth="1.5" opacity="0.45" />
{Array.from({ length: 9 }).map((_, i) => (
<circle key={i} cx={25 + i * 44} cy={412 + Math.sin(i * 0.7) * 8} r="3.5" fill="#420D17" opacity="0.4" />
))}
<g opacity="0.8">
<rect x="20" y="20" width="44" height="44" rx="10" fill="rgba(27,10,13,0.45)" stroke={accent} strokeWidth="1" />
<text x="42" y="47" textAnchor="middle" fill={accent} fontFamily="'Cormorant Garamond', serif" fontSize="14" fontWeight="700" letterSpacing="1">SDS</text>
</g>
</svg>
);
};
​export const ToastStack = ({ toasts, dismiss }) => (
<div className="fixed bottom-4 right-4 z-[90] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
{toasts.map((t) => (
<div
key={t.id}
className={'pointer-events-auto flex items-start gap-3 p-3.5 rounded-xl shadow-xl border text-sm backdrop-blur-md transition-all ' + (t.type === 'error' ? 'bg-[#4A1219]/95 border-red-400/50 text-[#FBF7F2]' : t.type === 'warning' ? 'bg-[#5A3E14]/95 border-amber-300/50 text-amber-50' : 'bg-[#261C1B]/95 border-[#C6A15B]/60 text-[#FBF7F2]')}
>
{t.type === 'error' ? (
<AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
) : (
<CheckCircle2 className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
)}
<span className="flex-1 leading-snug">{t.message}</span>
<button onClick={() => dismiss(t.id)} className="opacity-70 hover:opacity-100" aria-label="Dismiss notification">
<X className="w-4 h-4" />
</button>
</div>
))}
</div>
);
​export const Stars = ({ rating = 4.8, size = 'w-3.5 h-3.5' }) => (
<div className="inline-flex items-center gap-0.5">
{[1, 2, 3, 4, 5].map((i) => (
<Star
key={i}
className={size + ' ' + (i <= Math.round(rating) ? 'fill-[#C6A15B] text-[#C6A15B]' : 'text-[#D8C5AD]')}
/>
))}
</div>
);
​export const ProductCard = ({ product }) => {
const { openProduct, addToCart, toggleWishlist, wishlist } = useApp();
const isWished = wishlist.includes(product.id);
const discPct = product.price > product.discountPrice
? Math.round(((product.price - product.discountPrice) / product.price) * 100)
: 0;
const primaryColor = product.colors?.[0]?.hex || '#5A1421';
​return (
<div className="group bg-white rounded-2xl border border-[#E8DCCB] overflow-hidden shadow-sm hover:shadow-xl hover:border-[#C6A15B]/70 transition-all duration-300 flex flex-col">
<div className="relative aspect-[4/5] overflow-hidden cursor-pointer bg-[#F5EFE6]" onClick={() => openProduct(product.id)}>
<div className="w-full h-full transform group-hover:scale-105 transition-transform duration-700">
<TextileArtwork color={primaryColor} accent="#D9B66B" viewIndex={0} label={product.sku} />
</div>
<div className="absolute top-3 left-3 flex flex-col gap-1.5">
{discPct > 0 && (
<span className="px-2.5 py-1 rounded-full bg-[#5A1421] text-[#FBF7F2] text-[10px] font-semibold tracking-wider uppercase shadow">
{discPct}% OFF
</span>
)}
{product.tags?.includes('newArrival') && (
<span className="px-2.5 py-0.5 rounded-full bg-[#FBF7F2]/95 text-[#5A1421] text-[10px] font-semibold tracking-wider uppercase border border-[#C6A15B]/50">
New
</span>
)}
{product.stock > 0 && product.stock <= 5 && (
<span className="px-2.5 py-0.5 rounded-full bg-amber-900/90 text-amber-100 text-[10px] font-medium">
Only {product.stock} left
</span>
)}
</div>
<button
onClick={(e) => { e.stopPropagation(); toggleWishlist(product.id); }}
aria-label="Toggle wishlist"
className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FBF7F2]/95 backdrop-blur flex items-center justify-center shadow hover:scale-110 transition-transform"
>
<Heart className={'w-4 h-4 ' + (isWished ? 'fill-[#5A1421] text-[#5A1421]' : 'text-[#5A1421]')} />
</button>
<div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden sm:block">
<button
onClick={(e) => { e.stopPropagation(); addToCart(product, 1, product.colors?.[0], product.sizes?.[0]); }}
disabled={product.stock <= 0}
className="w-full py-2.5 rounded-xl bg-[#420D17]/95 hover:bg-[#5A1421] text-[#FBF7F2] text-xs font-semibold tracking-wider uppercase flex items-center justify-center gap-2 shadow-lg disabled:opacity-50"
>
<ShoppingBag className="w-3.5 h-3.5" />
{product.stock <= 0 ? 'Out of Stock' : 'Quick Add to Bag'}
</button>
</div>
</div>
​<div className="p-3.5 sm:p-4 flex flex-col flex-1">
<div className="flex items-center justify-between gap-2 mb-1">
<span className="text-[10px] uppercase tracking-[0.14em] text-[#8C6A26] font-semibold truncate">
{product.fabric}
</span>
<span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#261C1B] bg-[#F5EFE6] px-1.5 py-0.5 rounded">
<Star className="w-3 h-3 fill-[#C6A15B] text-[#C6A15B]" />
{(product.rating || 4.8).toFixed(1)}
</span>
</div>
<h3
onClick={() => openProduct(product.id)}
className="font-serif text-[17px] leading-snug text-[#261C1B] font-semibold line-clamp-2 cursor-pointer hover:text-[#5A1421] transition-colors mb-2"
>
{product.name}
</h3>
<div className="flex items-center gap-1.5 mb-3">
{(product.colors || []).slice(0, 4).map((c) => (
<span
key={c.name}
title={c.name}
className="w-3.5 h-3.5 rounded-full border border-[#D8C5AD]"
style={{ backgroundColor: c.hex }}
/>
))}
</div>
<div className="mt-auto flex items-end justify-between gap-2 pt-2 border-t border-[#F5EFE6]">
<div className="flex flex-wrap items-baseline gap-1.5">
<span className="text-base sm:text-lg font-bold text-[#5A1421]">{formatINR(product.discountPrice)}</span>
{product.price > product.discountPrice && (
<span className="text-xs text-[#7D6C63] line-through">{formatINR(product.price)}</span>
)}
</div>
<button
onClick={() => addToCart(product, 1, product.colors?.[0], product.sizes?.[0])}
disabled={product.stock <= 0}
className="sm:hidden p-2 rounded-lg bg-[#5A1421] text-[#FBF7F2] disabled:opacity-40"
aria-label="Add to cart"
>
<Plus className="w-4 h-4" />
</button>
</div>
</div>
</div>
);
};

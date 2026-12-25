import React, { useState, useEffect } from 'react';
import {
Sparkles, ArrowRight, Award, Truck, RefreshCw, ShieldCheck,
ChevronRight, CheckCircle2
} from 'lucide-react';
import { HERO_SLIDES, formatINR, useApp } from './core';
import { TextileArtwork, ProductCard, Stars } from './ui';
​export const HomePage = () => {
const { products, categories, navigate } = useApp();
const [slide, setSlide] = useState(0);
​useEffect(() => {
const id = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 6000);
return () => clearInterval(id);
}, []);
​const hero = HERO_SLIDES[slide];
const newArrivals = products.filter((p) => p.tags?.includes('newArrival')).slice(0, 4);
const bestSellers = products.filter((p) => p.tags?.includes('bestSeller')).slice(0, 8);
const trending = products.filter((p) => p.tags?.includes('trending')).slice(0, 4);
const featured = products.filter((p) => p.tags?.includes('featured')).slice(0, 4);
​return (
<div className="space-y-14 sm:space-y-20">
<section className="relative overflow-hidden" style={{ background: 'linear-gradient(125deg, ' + hero.bg1 + ', ' + hero.bg2 + ')' }}>
<div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 lg:py-24 grid lg:grid-cols-12 gap-8 items-center">
<div className="lg:col-span-7 text-[#FBF7F2] z-10">
<span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-[#C6A15B]/50 text-[#E5C158] text-xs uppercase tracking-[0.2em] font-semibold mb-5">
<Sparkles className="w-3.5 h-3.5" /> {hero.eyebrow}
</span>
<h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] mb-5">
{hero.title}
</h1>
<p className="text-sm sm:text-base text-[#E8DCCB] max-w-xl leading-relaxed mb-8">
{hero.subtitle}
</p>
<div className="flex flex-wrap gap-3">
<button
onClick={() => navigate('catalog', hero.category)}
className="px-7 py-3.5 rounded-xl bg-[#C6A15B] hover:bg-[#B89146] text-[#261C1B] font-bold text-xs uppercase tracking-[0.15em] shadow-lg inline-flex items-center gap-2 transition-all"
>
{hero.cta} <ArrowRight className="w-4 h-4" />
</button>
<button
onClick={() => navigate('catalog', 'All')}
className="px-7 py-3.5 rounded-xl border border-[#E8DCCB]/50 hover:bg-white/10 text-[#FBF7F2] font-semibold text-xs uppercase tracking-[0.15em] transition-all"
>
Explore All
</button>
</div>
<div className="flex items-center gap-2 mt-8">
{HERO_SLIDES.map((s, idx) => (
<button
key={s.id}
onClick={() => setSlide(idx)}
aria-label={'Slide ' + (idx + 1)}
className={'h-1.5 rounded-full transition-all ' + (idx === slide ? 'w-10 bg-[#C6A15B]' : 'w-3 bg-white/35')}
/>
))}
</div>
</div>
​<div className="lg:col-span-5 hidden sm:grid grid-cols-2 gap-4 items-end">
<div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-[#C6A15B]/40 transform -rotate-2">
<TextileArtwork color={hero.bg2} accent={hero.accent} viewIndex={0} label="heroA" />
</div>
<div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-[#C6A15B]/40 transform translate-y-6 rotate-2">
<TextileArtwork color="#420D17" accent={hero.accent} viewIndex={2} label="heroB" />
</div>
</div>
</div>
</section>
​<section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 sm:-mt-12 relative z-20">
<div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 bg-white rounded-2xl border border-[#E8DCCB] shadow-lg p-4 sm:p-6">
{[
{ icon: Award, title: 'Pure Handloom', sub: 'Certified master weaves' },
{ icon: Truck, title: 'Free Insured Shipping', sub: 'On orders above ₹1,999' },
{ icon: RefreshCw, title: '7-Day Easy Exchange', sub: 'Hassle-free returns' },
{ icon: ShieldCheck, title: 'Secure Payments', sub: 'UPI, Cards & Net Banking' }
].map((b) => (
<div key={b.title} className="flex items-center gap-3">
<div className="w-10 h-10 rounded-xl bg-[#F5EFE6] flex items-center justify-center text-[#5A1421] shrink-0">
<b.icon className="w-5 h-5" />
</div>
<div>
<div className="text-xs sm:text-sm font-bold text-[#420D17]">{b.title}</div>
<div className="text-[11px] text-[#7D6C63]">{b.sub}</div>
</div>
</div>
))}
</div>
</section>
​<section className="max-w-7xl mx-auto px-4 sm:px-6">
<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
<div>
<div className="text-[11px] uppercase tracking-[0.22em] text-[#8C6A26] font-bold">Curated Departments</div>
<h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#420D17] mt-1">Shop by Category</h2>
</div>
<button onClick={() => navigate('catalog', 'All')} className="text-xs font-bold uppercase tracking-wider text-[#5A1421] hover:text-[#8C6A26] inline-flex items-center gap-1">
View Entire Catalog <ChevronRight className="w-4 h-4" />
</button>
</div>
<div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-5">
{categories.filter((c) => c.active !== false).map((cat, idx) => (
<button
key={cat.id}
onClick={() => navigate('catalog', cat.name)}
className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-[#E8DCCB] shadow-sm hover:shadow-xl text-left transition-all"
>
<div className="w-full h-full group-hover:scale-105 transition-transform duration-700">
<TextileArtwork color={cat.primary || '#5A1421'} accent={cat.accent || '#D9B66B'} viewIndex={idx % 3 === 1 ? 1 : 0} label={cat.id} />
</div>
<div className="absolute inset-0 bg-gradient-to-t from-[#1B0A0D]/90 via-[#1B0A0D]/25 to-transparent" />
<div className="absolute inset-x-3 bottom-3 text-[#FBF7F2]">
<div className="font-serif text-lg font-bold leading-tight">{cat.name}</div>
<div className="text-[10px] uppercase tracking-[0.16em] text-[#E5C158] mt-1 inline-flex items-center gap-1">
Explore <ChevronRight className="w-3 h-3" />
</div>
</div>
</button>
))}
</div>
</section>
​<section className="max-w-7xl mx-auto px-4 sm:px-6">
<div className="flex items-end justify-between mb-6">
<div>
<div className="text-[11px] uppercase tracking-[0.22em] text-[#8C6A26] font-bold">Fresh From The Loom</div>
<h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#420D17] mt-1">New Arrivals</h2>
</div>
<button onClick={() => navigate('catalog', 'New Arrivals')} className="text-xs font-bold uppercase tracking-wider text-[#5A1421] inline-flex items-center gap-1">
See All <ChevronRight className="w-4 h-4" />
</button>
</div>
<div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
{newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
</div>
</section>
​<section className="max-w-7xl mx-auto px-4 sm:px-6">
<div className="rounded-3xl bg-[#420D17] overflow-hidden border border-[#C6A15B]/40 grid lg:grid-cols-12 items-center">
<div className="lg:col-span-6 p-8 sm:p-12 text-[#FBF7F2]">
<span className="text-[11px] uppercase tracking-[0.24em] text-[#E5C158] font-semibold">Signature Showcase</span>
<h2 className="font-serif text-3xl sm:text-5xl font-bold mt-2 mb-4 leading-tight">Featured Bridal & Heirloom Sarees</h2>
<p className="text-sm text-[#E8DCCB] leading-relaxed mb-6">
Each piece in our Featured collection is hand-selected for luster, zari purity, and enduring craftsmanship. Enjoy complimentary silk storage bags with every heirloom saree order.
</p>
<button onClick={() => navigate('catalog', 'Pattu Sarees')} className="px-6 py-3 rounded-xl bg-[#C6A15B] text-[#261C1B] font-bold text-xs uppercase tracking-wider hover:bg-[#B89146]">
Shop Featured Edit
</button>
</div>
<div className="lg:col-span-6 grid grid-cols-2 gap-3 p-4 sm:p-6">
{featured.slice(0, 2).map((p, idx) => (
<div key={p.id} onClick={() => navigate('catalog', p.category)} className="aspect-[3/4] rounded-2xl overflow-hidden border border-[#C6A15B]/40 cursor-pointer relative group">
<TextileArtwork color={p.colors?.[0]?.hex || '#5A1421'} accent="#E5C158" viewIndex={idx === 0 ? 0 : 2} label={p.sku} />
<div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent text-white">
<div className="font-serif text-sm font-bold truncate">{p.name}</div>
<div className="text-xs text-[#E5C158]">{formatINR(p.discountPrice)}</div>
</div>
</div>
))}
</div>
</div>
</section>
​<section className="max-w-7xl mx-auto px-4 sm:px-6">
<div className="flex items-end justify-between mb-6">
<div>
<div className="text-[11px] uppercase tracking-[0.22em] text-[#8C6A26] font-bold">Most Loved Drapes</div>
<h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#420D17] mt-1">Best Sellers</h2>
</div>
<button onClick={() => navigate('catalog', 'All')} className="text-xs font-bold uppercase tracking-wider text-[#5A1421] inline-flex items-center gap-1">
Shop All <ChevronRight className="w-4 h-4" />
</button>
</div>
<div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
{bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}
</div>
</section>
​<section className="bg-[#F5EFE6] py-14 border-y border-[#E8DCCB]">
<div className="max-w-7xl mx-auto px-4 sm:px-6">
<div className="flex items-end justify-between mb-6">
<div>
<div className="text-[11px] uppercase tracking-[0.22em] text-[#8C6A26] font-bold">This Season</div>
<h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#420D17] mt-1">Trending Collections</h2>
</div>
</div>
<div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
{trending.map((p) => <ProductCard key={p.id} product={p} />)}
</div>
</div>
</section>
​<section className="max-w-7xl mx-auto px-4 sm:px-6">
<div className="text-center max-w-2xl mx-auto mb-10">
<div className="text-[11px] uppercase tracking-[0.22em] text-[#8C6A26] font-bold">Verified Patrons</div>
<h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#420D17] mt-1">Voices from Our Studio</h2>
</div>
<div className="grid md:grid-cols-3 gap-6">
{[
{ name: 'Priya Subramanian', city: 'Chennai', item: 'Kanjeevaram Bridal Pattu', quote: 'The gold zari luster on my bridal maroon Kanjeevaram exceeded every expectation. Arrived beautifully folded with an authenticity card.' },
{ name: 'Ananya Deshmukh', city: 'Pune', item: 'Banarasi Katan Silk', quote: 'Felt like shopping inside a luxury boutique in Chennai. Packaging was regal and the fabric drape at my sister’s reception got endless compliments.' },
{ name: 'Meenakshi Iyer', city: 'Coimbatore', item: 'Chettinad Cotton Saree', quote: 'Crisp, authentic handloom cotton that stays breathable all day. Fast delivery and seamless tracking updates from packed to delivered.' }
].map((t) => (
<div key={t.name} className="bg-white rounded-2xl border border-[#E8DCCB] p-6 shadow-sm">
<Stars rating={5} />
<p className="text-sm text-[#261C1B] leading-relaxed my-4 italic">"{t.quote}"</p>
<div className="pt-3 border-t border-[#F5EFE6] flex items-center justify-between">
<div>
<div className="font-semibold text-sm text-[#420D17]">{t.name}</div>
<div className="text-[11px] text-[#7D6C63]">{t.city} • {t.item}</div>
</div>
<span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full flex items-center gap-1">
<CheckCircle2 className="w-3 h-3" /> Verified
</span>
</div>
</div>
))}
</div>
</section>
</div>
);
};

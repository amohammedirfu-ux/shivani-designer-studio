import React, { useState, useMemo } from 'react';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import { formatINR, useApp } from './core';
import { ProductCard } from './ui';
export const CatalogPage = () => {
const { products, categories, selectedCategory, setSelectedCategory, searchQuery, setSearchQuery } = useApp();
const [maxPrice, setMaxPrice] = useState(30000);
const [selectedColor, setSelectedColor] = useState('');
const [selectedFabric, setSelectedFabric] = useState('');
const [minRating, setMinRating] = useState(0);
const [inStockOnly, setInStockOnly] = useState(false);
const [offersOnly, setOffersOnly] = useState(false);
const [sortBy, setSortBy] = useState('popularity');
const [showFilters, setShowFilters] = useState(false);
const allFabrics = useMemo(() => [...new Set(products.map((p) => p.fabric).filter(Boolean))], [products]);
const allColors = useMemo(() => {
const map = new Map();
products.forEach((p) => (p.colors || []).forEach((c) => { if (!map.has(c.name)) map.set(c.name, c.hex); }));
return Array.from(map.entries()).slice(0, 12);
}, [products]);
const filtered = useMemo(() => {
const q = searchQuery.trim().toLowerCase();
return products
.filter((p) => {
if (selectedCategory && selectedCategory !== 'All') {
if (selectedCategory === 'New Arrivals') {
if (!p.tags?.includes('newArrival')) return false;
} else if (selectedCategory === 'Special Offers') {
if (!p.tags?.includes('specialOffer') && p.price <= p.discountPrice) return false;
} else if (p.category !== selectedCategory) return false;
}
if (q) {
const hay = (p.name + ' ' + p.category + ' ' + p.description + ' ' + p.fabric + ' ' + (p.colors || []).map((c) => c.name).join(' ')).toLowerCase();
if (!hay.includes(q)) return false;
}
if (p.discountPrice > maxPrice) return false;
if (selectedColor && !(p.colors || []).some((c) => c.name === selectedColor)) return false;
if (selectedFabric && p.fabric !== selectedFabric) return false;
if ((p.rating || 0) < minRating) return false;
if (inStockOnly && p.stock <= 0) return false;
if (offersOnly && p.price <= p.discountPrice) return false;
return true;
})
.sort((a, b) => {
if (sortBy === 'price-asc') return a.discountPrice - b.discountPrice;
if (sortBy === 'price-desc') return b.discountPrice - a.discountPrice;
if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
if (sortBy === 'discount') return ((b.price - b.discountPrice) / b.price) - ((a.price - a.discountPrice) / a.price);
if (sortBy === 'newest') return (b.tags?.includes('newArrival') ? 1 : 0) - (a.tags?.includes('newArrival') ? 1 : 0);
return (b.reviewCount || 0) - (a.reviewCount || 0);
});
}, [products, selectedCategory, searchQuery, maxPrice, selectedColor, selectedFabric, minRating, inStockOnly, offersOnly, sortBy]);
const clearAll = () => {
setSelectedCategory('All');
setSearchQuery('');
setMaxPrice(30000);
setSelectedColor('');
setSelectedFabric('');
setMinRating(0);
setInStockOnly(false);
setOffersOnly(false);
};
return (
<div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E8DCCB]">
<div>
<div className="text-[11px] uppercase tracking-[0.2em] text-[#8C6A26] font-bold">Collections</div>
<h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#420D17]">
{selectedCategory || 'All Collections'}
</h1>
<p className="text-xs text-[#7D6C63] mt-1">{filtered.length} handcrafted pieces found</p>
</div>
<div className="flex items-center gap-2">
<button
onClick={() => setShowFilters((v) => !v)}
className="lg:hidden px-4 py-2 rounded-xl border border-[#D8C5AD] bg-white text-xs font-semibold text-[#420D17] flex items-center gap-2"
>
<SlidersHorizontal className="w-4 h-4" /> Filters
</button>
<select
value={sortBy}
onChange={(e) => setSortBy(e.target.value)}
className="px-3.5 py-2 rounded-xl border border-[#D8C5AD] bg-white text-xs font-semibold text-[#420D17] outline-none"
>
<option value="popularity">Sort: Popularity</option>
<option value="newest">Sort: Newest</option>
<option value="price-asc">Price: Low to High</option>
<option value="price-desc">Price: High to Low</option>
<option value="rating">Highest Rated</option>
<option value="discount">Highest Discount</option>
</select>
</div>
</div>
{(selectedCategory !== 'All' || searchQuery || selectedColor || selectedFabric || minRating > 0 || inStockOnly || offersOnly || maxPrice < 30000) && (
<div className="flex flex-wrap items-center gap-2 mt-4">
{selectedCategory !== 'All' && (
<button onClick={() => setSelectedCategory('All')} className="px-3 py-1 rounded-full bg-[#5A1421] text-white text-xs flex items-center gap-1">
{selectedCategory} <X className="w-3 h-3" />
</button>
)}
{searchQuery && (
<button onClick={() => setSearchQuery('')} className="px-3 py-1 rounded-full bg-[#E8DCCB] text-[#420D17] text-xs flex items-center gap-1">
Search: "{searchQuery}" <X className="w-3 h-3" />
</button>
)}
{selectedColor && (
<button onClick={() => setSelectedColor('')} className="px-3 py-1 rounded-full bg-[#E8DCCB] text-[#420D17] text-xs flex items-center gap-1">
{selectedColor} <X className="w-3 h-3" />
</button>
)}
{selectedFabric && (
<button onClick={() => setSelectedFabric('')} className="px-3 py-1 rounded-full bg-[#E8DCCB] text-[#420D17] text-xs flex items-center gap-1">
{selectedFabric} <X className="w-3 h-3" />
</button>
)}
<button onClick={clearAll} className="text-xs font-semibold text-[#5A1421] underline ml-1">Clear All</button>
</div>
)}
<div className="grid lg:grid-cols-12 gap-8 mt-6">
<aside className={(showFilters ? 'block' : 'hidden') + ' lg:block lg:col-span-3 space-y-6 bg-white p-5 rounded-2xl border border-[#E8DCCB] h-fit sticky top-28'}>
<div>
<h3 className="font-serif text-lg font-bold text-[#420D17] mb-3">Categories</h3>
<div className="space-y-1 max-h-60 overflow-y-auto pr-1">
{['All', ...categories.map((c) => c.name)].map((name) => (
<button
key={name}
onClick={() => setSelectedCategory(name)}
className={'w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors ' + (selectedCategory === name ? 'bg-[#5A1421] text-white font-semibold' : 'text-[#261C1B] hover:bg-[#F5EFE6]')}
>
{name}
</button>
))}
</div>
</div>
<div className="border-t border-[#F5EFE6] pt-4">
<h3 className="font-serif text-lg font-bold text-[#420D17] mb-2">Max Price: {formatINR(maxPrice)}</h3>
<input
type="range"
min="1500"
max="30000"
step="500"
value={maxPrice}
onChange={(e) => setMaxPrice(Number(e.target.value))}
className="w-full accent-[#5A1421]"
/>
<div className="flex justify-between text-[11px] text-[#7D6C63]"><span>₹1,500</span><span>₹30,000</span></div>
</div>
<div className="border-t border-[#F5EFE6] pt-4">
<h3 className="font-serif text-lg font-bold text-[#420D17] mb-2">Fabric</h3>
<select
value={selectedFabric}
onChange={(e) => setSelectedFabric(e.target.value)}
className="w-full px-3 py-2 rounded-xl border border-[#D8C5AD] text-xs outline-none"
>
<option value="">All Fabrics</option>
{allFabrics.map((f) => <option key={f} value={f}>{f}</option>)}
</select>
</div>
<div className="border-t border-[#F5EFE6] pt-4">
<h3 className="font-serif text-lg font-bold text-[#420D17] mb-2">Colour</h3>
<div className="flex flex-wrap gap-2">
{allColors.map(([name, hex]) => (
<button
key={name}
title={name}
onClick={() => setSelectedColor(selectedColor === name ? '' : name)}
className={'w-7 h-7 rounded-full border-2 transition-transform ' + (selectedColor === name ? 'border-[#5A1421] scale-110 ring-2 ring-[#C6A15B]/50' : 'border-[#E8DCCB]')}
style={{ backgroundColor: hex }}
/>
))}
</div>
</div>
<div className="border-t border-[#F5EFE6] pt-4 space-y-2 text-xs">
<label className="flex items-center gap-2 cursor-pointer">
<input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} className="accent-[#5A1421]" />
<span>In-Stock Only</span>
</label>
<label className="flex items-center gap-2 cursor-pointer">
<input type="checkbox" checked={offersOnly} onChange={(e) => setOffersOnly(e.target.checked)} className="accent-[#5A1421]" />
<span>Special Offers Only</span>
</label>
<div className="pt-2">
<span className="font-semibold text-[#420D17]">Minimum Rating:</span>
<div className="flex gap-1.5 mt-1.5">
{[0, 4, 4.5].map((r) => (
<button
key={r}
onClick={() => setMinRating(r)}
className={'px-2.5 py-1 rounded-lg border text-[11px] ' + (minRating === r ? 'bg-[#5A1421] text-white border-[#5A1421]' : 'border-[#D8C5AD]')}
>
{r === 0 ? 'All' : r + '★+'}
</button>
))}
</div>
</div>
</div>
</aside>
<div className="lg:col-span-9">
{filtered.length === 0 ? (
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-12 text-center">
<Search className="w-10 h-10 text-[#C6A15B] mx-auto mb-3" />
<h3 className="font-serif text-2xl font-bold text-[#420D17]">No matching drapes found</h3>
<p className="text-sm text-[#7D6C63] mt-1 mb-5">Try adjusting your filters or clearing your search query.</p>
<button onClick={clearAll} className="px-6 py-2.5 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase tracking-wider">
Reset All Filters
</button>
</div>
) : (
<div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-5">
{filtered.map((p) => <ProductCard key={p.id} product={p} />)}
</div>
)}
</div>
</div>
</div>
);
};

import React, { useState, useMemo } from 'react';
import {
Search, ShoppingBag, Heart, User, Menu, X, ChevronRight,
Truck, ShieldCheck, LogOut, Package, Bell, Mail, Phone
} from 'lucide-react';
import { formatINR, useApp } from './core';
import { SDSMonogram, TextileArtwork } from './ui';
export const Header = () => {
const {
navigate, cartCount, wishlist, user, userProfile, isAdmin,
products, searchQuery, setSearchQuery, openProduct, setCartOpen,
categories, handleLogout, notifications
} = useApp();
const [mobileMenu, setMobileMenu] = useState(false);
const [searchFocus, setSearchFocus] = useState(false);
const [accountMenu, setAccountMenu] = useState(false);
const suggestions = useMemo(() => {
const q = searchQuery.trim().toLowerCase();
if (!q) return [];
return products.filter(
(p) =>
p.name.toLowerCase().includes(q) ||
p.category.toLowerCase().includes(q) ||
(p.fabric || '').toLowerCase().includes(q) ||
(p.colors || []).some((c) => c.name.toLowerCase().includes(q))
).slice(0, 6);
}, [searchQuery, products]);
const unreadNotifs = notifications.filter((n) => !n.read).length;
return (
<header className="sticky top-0 z-50 bg-[#FBF7F2]/95 backdrop-blur-md border-b border-[#E8DCCB] shadow-sm">
<div className="bg-[#420D17] text-[#F5EFE6] text-[11px] sm:text-xs py-2 px-4 text-center tracking-wide">
<div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
<span>Use <strong className="text-[#E5C158]">WELCOME10</strong> for 10% off</span>
<span className="hidden sm:inline opacity-40">•</span>
<span><strong className="text-[#E5C158]">FESTIVE15</strong> above ₹4,999</span>
<span className="hidden md:inline opacity-40">•</span>
<span className="hidden md:inline">Free Insured Shipping above ₹1,999</span>
</div>
</div>
<div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex items-center gap-3 sm:gap-5">
<button
onClick={() => setMobileMenu(true)}
className="lg:hidden p-2 rounded-lg hover:bg-[#E8DCCB]/50 text-[#420D17]"
aria-label="Open menu"
>
<Menu className="w-5 h-5" />
</button>
<button onClick={() => navigate('home')} className="flex items-center gap-2.5 shrink-0 text-left group">
<SDSMonogram className="w-9 h-9 sm:w-11 sm:h-11 transition-transform group-hover:scale-105" />
<div className="leading-none">
<div className="font-serif text-lg sm:text-2xl font-bold tracking-[0.06em] text-[#420D17]">SHIVANI</div>
<div className="text-[9px] sm:text-[10px] tracking-[0.26em] text-[#8C6A26] font-semibold uppercase mt-0.5">Designer Studio</div>
</div>
</button>
<div className="relative flex-1 max-w-xl hidden md:block mx-auto">
<div className="flex items-center bg-white rounded-full border border-[#D8C5AD] focus-within:border-[#5A1421] focus-within:ring-2 focus-within:ring-[#C6A15B]/25 px-4 py-2 transition-all">
<Search className="w-4 h-4 text-[#8C6A26] mr-2.5 shrink-0" />
<input
value={searchQuery}
onFocus={() => setSearchFocus(true)}
onBlur={() => setTimeout(() => setSearchFocus(false), 180)}
onChange={(e) => setSearchQuery(e.target.value)}
onKeyDown={(e) => {
if (e.key === 'Enter') { navigate('catalog'); setSearchFocus(false); }
}}
placeholder="Search Kanjeevaram, silk sarees, cotton, Anarkali..."
className="w-full text-sm bg-transparent outline-none text-[#261C1B] placeholder:text-[#9C8B7D]"
/>
{searchQuery && (
<button onClick={() => setSearchQuery('')} className="text-[#8C6A26] hover:text-[#420D17]" aria-label="Clear search">
<X className="w-4 h-4" />
</button>
)}
</div>
{searchFocus && suggestions.length > 0 && (
<div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-[#E8DCCB] shadow-2xl overflow-hidden z-50">
{suggestions.map((p) => (
<button
key={p.id}
onMouseDown={() => { openProduct(p.id); setSearchFocus(false); }}
className="w-full flex items-center gap-3 p-3 hover:bg-[#FBF7F2] text-left border-b border-[#F5EFE6] last:border-0"
>
<div className="w-10 h-12 rounded-md overflow-hidden shrink-0">
<TextileArtwork color={p.colors?.[0]?.hex || '#5A1421'} viewIndex={0} label={p.sku} />
</div>
<div className="flex-1 min-w-0">
<div className="text-sm font-medium text-[#261C1B] truncate">{p.name}</div>
<div className="text-[11px] text-[#8C6A26]">{p.category} • {p.fabric}</div>
</div>
<div className="text-sm font-bold text-[#5A1421]">{formatINR(p.discountPrice)}</div>
</button>
))}
<button
onMouseDown={() => { navigate('catalog'); setSearchFocus(false); }}
className="w-full py-2.5 text-center text-xs font-semibold text-[#5A1421] bg-[#F5EFE6] hover:bg-[#E8DCCB]"
>
View all results for "{searchQuery}"
</button>
</div>
)}
</div>
<div className="flex items-center gap-1 sm:gap-2.5 ml-auto">
<button
onClick={() => navigate('tracking')}
className="hidden xl:flex items-center gap-1.5 text-xs font-medium text-[#420D17] hover:text-[#8C6A26] px-2.5 py-2 rounded-lg"
>
<Truck className="w-4 h-4" /> Track Order
</button>
<div className="relative">
<button
onClick={() => setAccountMenu((v) => !v)}
className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl hover:bg-[#E8DCCB]/50 text-[#420D17] text-xs font-semibold"
>
<User className="w-5 h-5" />
<span className="hidden sm:inline max-w-[90px] truncate">
{user && !user.isAnonymous ? (userProfile?.name || user.displayName || 'Account') : 'Login'}
</span>
{unreadNotifs > 0 && <span className="w-2 h-2 rounded-full bg-[#5A1421]" />}
</button>
{accountMenu && (
<>
<div className="fixed inset-0 z-40" onClick={() => setAccountMenu(false)} />
<div className="absolute right-0 top-full mt-2 w-60 bg-white rounded-2xl border border-[#E8DCCB] shadow-2xl py-2 z-50 text-sm">
{user && !user.isAnonymous ? (
<>
<div className="px-4 py-2.5 border-b border-[#F5EFE6]">
<div className="font-semibold text-[#420D17] truncate">{userProfile?.name || user.displayName || 'Valued Guest'}</div>
<div className="text-[11px] text-[#7D6C63] truncate">{user.email}</div>
</div>
<button onClick={() => { navigate('account', 'profile'); setAccountMenu(false); }} className="w-full px-4 py-2 text-left hover:bg-[#FBF7F2] flex items-center gap-2.5"><User className="w-4 h-4 text-[#8C6A26]" /> My Account</button>
<button onClick={() => { navigate('account', 'orders'); setAccountMenu(false); }} className="w-full px-4 py-2 text-left hover:bg-[#FBF7F2] flex items-center gap-2.5"><Package className="w-4 h-4 text-[#8C6A26]" /> My Orders</button>
<button onClick={() => { navigate('wishlist'); setAccountMenu(false); }} className="w-full px-4 py-2 text-left hover:bg-[#FBF7F2] flex items-center gap-2.5"><Heart className="w-4 h-4 text-[#8C6A26]" /> My Wishlist</button>
<button onClick={() => { navigate('account', 'notifications'); setAccountMenu(false); }} className="w-full px-4 py-2 text-left hover:bg-[#FBF7F2] flex items-center justify-between">
<span className="flex items-center gap-2.5"><Bell className="w-4 h-4 text-[#8C6A26]" /> Notifications</span>
{unreadNotifs > 0 && <span className="text-[10px] bg-[#5A1421] text-white px-1.5 py-0.5 rounded-full">{unreadNotifs}</span>}
</button>
<button onClick={() => { handleLogout(); setAccountMenu(false); }} className="w-full px-4 py-2 text-left hover:bg-red-50 text-red-700 flex items-center gap-2.5"><LogOut className="w-4 h-4" /> Logout</button>
</>
) : (
<>
<button onClick={() => { navigate('auth'); setAccountMenu(false); }} className="w-full px-4 py-2.5 text-left font-semibold text-[#5A1421] hover:bg-[#FBF7F2] flex items-center gap-2.5"><User className="w-4 h-4" /> Login / Register</button>
<button onClick={() => { navigate('tracking'); setAccountMenu(false); }} className="w-full px-4 py-2 text-left hover:bg-[#FBF7F2] flex items-center gap-2.5"><Truck className="w-4 h-4 text-[#8C6A26]" /> Track Order</button>
</>
)}
<div className="border-t border-[#E8DCCB] mt-1 pt-1">
<button
onClick={() => { navigate(isAdmin ? 'admin' : 'admin-login'); setAccountMenu(false); }}
className="w-full px-4 py-2 text-left hover:bg-[#F5EFE6] text-[#420D17] font-semibold text-xs uppercase tracking-wider flex items-center gap-2.5"
>
<ShieldCheck className="w-4 h-4 text-[#8C6A26]" /> Admin Portal
</button>
</div>
</div>
</>
)}
</div>
<button onClick={() => navigate('wishlist')} className="relative p-2 rounded-xl hover:bg-[#E8DCCB]/50 text-[#420D17]" aria-label="Wishlist">
<Heart className="w-5 h-5" />
{wishlist.length > 0 && (
<span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full bg-[#8C6A26] text-white text-[10px] font-bold flex items-center justify-center px-1">
{wishlist.length}
</span>
)}
</button>
<button
onClick={() => setCartOpen(true)}
className="relative flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-xl bg-[#5A1421] hover:bg-[#420D17] text-[#FBF7F2] transition-colors shadow-sm"
aria-label="Shopping Bag"
>
<ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
<span className="text-xs font-bold">{cartCount}</span>
</button>
</div>
</div>
<nav className="hidden lg:block border-t border-[#E8DCCB]/80 bg-[#F5EFE6]/70">
<div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
<button onClick={() => navigate('catalog', 'All')} className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#420D17] hover:text-[#8C6A26] py-2.5 whitespace-nowrap shrink-0">
All
</button>
{categories.filter((c) => c.active !== false).map((cat) => (
<button
key={cat.id}
onClick={() => navigate('catalog', cat.name)}
className="text-[11px] font-medium tracking-[0.04em] text-[#420D17] hover:text-[#5A1421] py-2.5 whitespace-nowrap shrink-0 border-b-2 border-transparent hover:border-[#C6A15B] transition-colors"
>
{cat.name}
</button>
))}
</div>
</nav>
<div className="md:hidden px-3 pb-2.5">
<div className="flex items-center bg-white rounded-full border border-[#D8C5AD] px-3.5 py-1.5">
<Search className="w-4 h-4 text-[#8C6A26] mr-2 shrink-0" />
<input
value={searchQuery}
onChange={(e) => setSearchQuery(e.target.value)}
onKeyDown={(e) => { if (e.key === 'Enter') navigate('catalog'); }}
placeholder="Search sarees, fabrics, colours..."
className="w-full text-sm bg-transparent outline-none"
/>
</div>
</div>
{mobileMenu && (
<div className="fixed inset-0 z-[70] flex">
<div className="fixed inset-0 bg-black/50 backdrop-blur-xs" onClick={() => setMobileMenu(false)} />
<div className="relative w-80 max-w-[85vw] bg-[#FBF7F2] h-full shadow-2xl flex flex-col overflow-y-auto">
<div className="p-4 bg-[#420D17] text-[#FBF7F2] flex items-center justify-between">
<div className="flex items-center gap-2.5">
<SDSMonogram className="w-8 h-8" />
<span className="font-serif text-lg font-bold tracking-wider">SHIVANI</span>
</div>
<button onClick={() => setMobileMenu(false)} aria-label="Close menu"><X className="w-5 h-5" /></button>
</div>
<div className="p-4 space-y-1 flex-1">
<div className="text-[10px] uppercase tracking-[0.2em] text-[#8C6A26] font-bold px-2 mb-2">Shop Categories</div>
<button onClick={() => { navigate('catalog', 'All'); setMobileMenu(false); }} className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-[#420D17] hover:bg-[#E8DCCB]/50">All Collections</button>
{categories.filter((c) => c.active !== false).map((cat) => (
<button
key={cat.id}
onClick={() => { navigate('catalog', cat.name); setMobileMenu(false); }}
className="w-full text-left px-3 py-2 rounded-lg text-sm text-[#261C1B] hover:bg-[#E8DCCB]/50 flex items-center justify-between"
>
<span>{cat.name}</span>
<ChevronRight className="w-3.5 h-3.5 text-[#8C6A26]" />
</button>
))}
<div className="border-t border-[#E8DCCB] my-3 pt-3 space-y-1">
<button onClick={() => { navigate('tracking'); setMobileMenu(false); }} className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-[#E8DCCB]/50 flex items-center gap-2"><Truck className="w-4 h-4 text-[#8C6A26]" /> Track Order</button>
<button onClick={() => { navigate('about'); setMobileMenu(false); }} className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-[#E8DCCB]/50">About Us</button>
<button onClick={() => { navigate('contact'); setMobileMenu(false); }} className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-[#E8DCCB]/50">Contact Us</button>
<button onClick={() => { navigate('faq'); setMobileMenu(false); }} className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-[#E8DCCB]/50">FAQs</button>
<button onClick={() => { navigate(isAdmin ? 'admin' : 'admin-login'); setMobileMenu(false); }} className="w-full text-left px-3 py-2 rounded-lg text-sm font-semibold text-[#5A1421] bg-[#E8DCCB]/50 flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Admin Portal</button>
</div>
</div>
</div>
</div>
)}
</header>
);
};
export const Footer = () => {
const { navigate, showToast } = useApp();
const [email, setEmail] = useState('');
const handleSub = (e) => {
e.preventDefault();
if (!email.includes('@')) return showToast('Please enter a valid email address.', 'warning');
showToast('Welcome to the Shivani Inner Circle! Use WELCOME10 at checkout.');
setEmail('');
};
return (
<footer className="bg-[#2B0C12] text-[#F5EFE6] mt-16 border-t-4 border-[#C6A15B]">
<div className="border-b border-[#F5EFE6]/10">
<div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
<div>
<h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#FBF7F2]">Join the Shivani Atelier List</h3>
<p className="text-sm text-[#D8C5AD] mt-1">Private previews of bridal Kanjeevarams, festive drops, and exclusive member privileges.</p>
</div>
<form onSubmit={handleSub} className="flex w-full md:w-auto max-w-md gap-2">
<input
type="email"
value={email}
onChange={(e) => setEmail(e.target.value)}
placeholder="Enter your email address"
className="flex-1 px-4 py-3 rounded-xl bg-[#420D17] border border-[#C6A15B]/40 text-sm text-white placeholder:text-[#D8C5AD]/60 outline-none focus:border-[#C6A15B]"
/>
<button className="px-6 py-3 rounded-xl bg-[#C6A15B] hover:bg-[#B89146] text-[#261C1B] font-bold text-xs uppercase tracking-wider shrink-0">
Subscribe
</button>
</form>
</div>
</div>
<div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
<div>
<div className="flex items-center gap-3 mb-4">
<SDSMonogram className="w-10 h-10" />
<div>
<div className="font-serif text-xl font-bold tracking-wider">SHIVANI</div>
<div className="text-[10px] tracking-[0.24em] text-[#C6A15B] uppercase">Designer Studio</div>
</div>
</div>
<p className="text-sm text-[#D8C5AD] leading-relaxed mb-4">
Curating heirloom Indian sarees, pure mulberry pattu weaves, and refined contemporary ethnic fashion crafted by master artisans.
</p>
<div className="text-xs text-[#C6A15B] flex items-center gap-2">
<ShieldCheck className="w-4 h-4" /> Handloom Authenticity Assured
</div>
</div>
<div>
<h4 className="font-serif text-lg font-bold text-[#C6A15B] mb-4">Customer Care</h4>
<ul className="space-y-2.5 text-sm text-[#E8DCCB]">
<li><button onClick={() => navigate('tracking')} className="hover:text-[#C6A15B]">Track Your Order</button></li>
<li><button onClick={() => navigate('account', 'orders')} className="hover:text-[#C6A15B]">My Orders & Invoices</button></li>
<li><button onClick={() => navigate('shipping')} className="hover:text-[#C6A15B]">Shipping Policy</button></li>
<li><button onClick={() => navigate('returns')} className="hover:text-[#C6A15B]">Return & Refund Policy</button></li>
<li><button onClick={() => navigate('faq')} className="hover:text-[#C6A15B]">Frequently Asked Questions</button></li>
</ul>
</div>
<div>
<h4 className="font-serif text-lg font-bold text-[#C6A15B] mb-4">The Studio</h4>
<ul className="space-y-2.5 text-sm text-[#E8DCCB]">
<li><button onClick={() => navigate('about')} className="hover:text-[#C6A15B]">About Us & Heritage</button></li>
<li><button onClick={() => navigate('contact')} className="hover:text-[#C6A15B]">Contact Us</button></li>
<li><button onClick={() => navigate('privacy')} className="hover:text-[#C6A15B]">Privacy Policy</button></li>
<li><button onClick={() => navigate('terms')} className="hover:text-[#C6A15B]">Terms & Conditions</button></li>
<li><button onClick={() => navigate('admin-login')} className="hover:text-[#C6A15B] text-[#C6A15B]">Admin Portal</button></li>
</ul>
</div>
<div>
<h4 className="font-serif text-lg font-bold text-[#C6A15B] mb-4">Accepted Payments</h4>
<p className="text-xs text-[#D8C5AD] mb-3">100% Encrypted Checkout via Razorpay-style Gateway (Demo Sandbox Mode).</p>
<div className="flex flex-wrap gap-2 mb-5">
{['UPI', 'GPay', 'PhonePe', 'Paytm', 'Visa', 'Mastercard', 'RuPay', 'Net Banking'].map((m) => (
<span key={m} className="px-2.5 py-1 rounded bg-[#420D17] border border-[#C6A15B]/35 text-[11px] font-medium text-[#F5EFE6]">
{m}
</span>
))}
</div>
<div className="text-xs text-[#D8C5AD] space-y-1">
<div className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-[#C6A15B]" /> concierge@shivanistudio.in</div>
<div className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-[#C6A15B]" /> +91 98400 00000 (Mon–Sat, 10–7 IST)</div>
</div>
</div>
</div>
<div className="border-t border-[#F5EFE6]/10 py-4 px-4 text-center text-xs text-[#D8C5AD]/80">
© {new Date().getFullYear()} SHIVANI DESIGNER STUDIO. All rights reserved. Demo e-commerce storefront with sandbox payment simulation.
</div>
</footer>
);
};

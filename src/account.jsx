import React, { useState } from 'react';
import {
Check, User, Package, MapPin, Heart, Bell, ChevronDown, Mail, Phone
} from 'lucide-react';
import { ORDER_STAGES, FAQS, formatINR, useApp } from './core';
import { SDSMonogram, ProductCard } from './ui';
export const TrackingPage = () => {
const { orders, trackingOrderId, setTrackingOrderId, cancelOrder, requestReturn } = useApp();
const [lookup, setLookup] = useState(trackingOrderId || '');
const activeOrder = orders.find((o) => o.orderId?.toLowerCase() === (lookup || trackingOrderId || '').toLowerCase());
const stageIdx = activeOrder ? ORDER_STAGES.indexOf(activeOrder.status) : -1;
return (
<div className="max-w-4xl mx-auto px-4 sm:px-6 py-10 space-y-6">
<div className="text-center">
<div className="text-[11px] uppercase tracking-[0.22em] text-[#8C6A26] font-bold">Live Fulfillment</div>
<h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#420D17] mt-1">Track Your Order</h1>
</div>
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-5 flex gap-2">
<input
value={lookup}
onChange={(e) => setLookup(e.target.value)}
placeholder="Enter Order ID (e.g. SDS-20261225-1042)"
className="flex-1 px-4 py-2.5 rounded-xl border border-[#D8C5AD] text-sm outline-none"
/>
<button onClick={() => setTrackingOrderId(lookup)} className="px-6 py-2.5 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase">
Track
</button>
</div>
{orders.length > 0 && (
<div className="flex flex-wrap gap-2">
{orders.slice(0, 5).map((o) => (
<button key={o.id} onClick={() => { setLookup(o.orderId); setTrackingOrderId(o.orderId); }} className="px-3 py-1 rounded-full bg-[#F5EFE6] border border-[#D8C5AD] text-xs font-semibold text-[#420D17]">
{o.orderId}
</button>
))}
</div>
)}
{activeOrder ? (
<div className="bg-white rounded-3xl border border-[#E8DCCB] p-6 sm:p-8 space-y-6 shadow-sm">
<div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#F5EFE6]">
<div>
<div className="font-serif text-2xl font-bold text-[#420D17]">{activeOrder.orderId}</div>
<div className="text-xs text-[#7D6C63]">Payment Ref: {activeOrder.transactionId} • Status: <strong>{activeOrder.paymentStatus}</strong></div>
</div>
<span className="px-3.5 py-1 rounded-full bg-[#5A1421] text-white text-xs font-bold">{activeOrder.status}</span>
</div>
<div className="grid sm:grid-cols-7 gap-3">
{ORDER_STAGES.map((st, idx) => {
const done = stageIdx >= idx;
return (
<div key={st} className={'p-3 rounded-xl border text-center ' + (done ? 'bg-[#5A1421] text-white border-[#5A1421]' : 'bg-[#FBF7F2] text-[#7D6C63] border-[#E8DCCB]')}>
<div className="w-6 h-6 rounded-full mx-auto flex items-center justify-center text-[11px] font-bold mb-1.5 bg-white/20">
{done ? <Check className="w-3.5 h-3.5" /> : idx + 1}
</div>
<div className="text-[10px] font-semibold leading-tight">{st}</div>
</div>
);
})}
</div>
<div className="flex flex-wrap justify-between items-center gap-3 pt-4 border-t border-[#F5EFE6]">
<div className="text-xs text-[#7D6C63]">Estimated Delivery: <strong className="text-[#420D17]">{activeOrder.estDelivery}</strong></div>
<div className="flex gap-2">
{stageIdx >= 0 && stageIdx < 4 && activeOrder.status !== 'Cancelled' && (
<button onClick={() => cancelOrder(activeOrder.id)} className="px-4 py-2 rounded-xl border border-red-300 text-red-700 text-xs font-bold uppercase">
Cancel Order
</button>
)}
{activeOrder.status === 'Delivered' && (
<button onClick={() => requestReturn(activeOrder.id)} className="px-4 py-2 rounded-xl border border-[#8C6A26] text-[#8C6A26] text-xs font-bold uppercase">
Request Return/Exchange
</button>
)}
</div>
</div>
</div>
) : (
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-10 text-center text-sm text-[#7D6C63]">
Enter a valid Order ID above to view live 7-stage fulfillment status.
</div>
)}
</div>
);
};
export const AuthPage = () => {
const { loginCustomer, registerCustomer, resetPassword, navigate } = useApp();
const [mode, setMode] = useState('login');
const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '' });
const submit = async (e) => {
e.preventDefault();
if (mode === 'login') {
const ok = await loginCustomer(form.email, form.password);
if (ok) navigate('account');
} else if (mode === 'register') {
const ok = await registerCustomer(form);
if (ok) navigate('account');
} else {
await resetPassword(form.email);
setMode('login');
}
};
return (
<div className="max-w-md mx-auto px-4 py-12">
<div className="bg-white rounded-3xl border border-[#E8DCCB] shadow-xl overflow-hidden">
<div className="bg-[#420D17] text-white p-6 text-center">
<SDSMonogram className="w-12 h-12 mx-auto mb-2" />
<h1 className="font-serif text-2xl font-bold">
{mode === 'login' ? 'Welcome Back' : mode === 'register' ? 'Create Account' : 'Reset Password'}
</h1>
</div>
<form onSubmit={submit} className="p-6 space-y-4">
{mode === 'register' && (
<>
<input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<input required placeholder="Mobile Number (+91)" value={form.mobile} onChange={(e) => setForm({ ...form, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
</>
)}
<input required type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
{mode !== 'reset' && (
<input required type="password" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
)}
<button className="w-full py-3 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase tracking-wider">
{mode === 'login' ? 'Sign In' : mode === 'register' ? 'Register' : 'Send Reset Link'}
</button>
<div className="flex justify-between text-xs text-[#5A1421] font-medium pt-2">
{mode === 'login' ? (
<>
<button type="button" onClick={() => setMode('register')}>Create Account</button>
<button type="button" onClick={() => setMode('reset')}>Forgot Password?</button>
</>
) : (
<button type="button" onClick={() => setMode('login')}>Back to Sign In</button>
)}
</div>
</form>
</div>
</div>
);
};
export const AccountPage = () => {
const { user, userProfile, accountTab, setAccountTab, orders, wishlist, products, addresses, notifications, navigate, sendVerifyEmail, showToast } = useApp();
const wishedProducts = products.filter((p) => wishlist.includes(p.id));
return (
<div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-12 gap-8">
<aside className="lg:col-span-3 bg-white rounded-2xl border border-[#E8DCCB] p-4 h-fit space-y-1">
{[
{ id: 'profile', label: 'Profile & Verification', icon: User },
{ id: 'orders', label: 'My Orders', icon: Package },
{ id: 'addresses', label: 'Saved Addresses', icon: MapPin },
{ id: 'wishlist', label: 'My Wishlist', icon: Heart },
{ id: 'notifications', label: 'Notifications', icon: Bell }
].map((t) => (
<button
key={t.id}
onClick={() => setAccountTab(t.id)}
className={'w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium ' + (accountTab === t.id ? 'bg-[#5A1421] text-white' : 'text-[#261C1B] hover:bg-[#F5EFE6]')}
>
<t.icon className="w-4 h-4" /> {t.label}
</button>
))}
</aside>
<div className="lg:col-span-9 bg-white rounded-2xl border border-[#E8DCCB] p-6">
{accountTab === 'profile' && (
<div className="space-y-4">
<h2 className="font-serif text-2xl font-bold text-[#420D17]">My Profile</h2>
<div className="grid sm:grid-cols-2 gap-4 text-sm">
<div className="p-4 rounded-xl bg-[#FBF7F2] border border-[#E8DCCB]">
<div className="text-[11px] text-[#8C6A26] uppercase font-bold">Full Name</div>
<div className="font-semibold mt-1">{userProfile?.name || user?.displayName || 'Valued Guest'}</div>
</div>
<div className="p-4 rounded-xl bg-[#FBF7F2] border border-[#E8DCCB]">
<div className="text-[11px] text-[#8C6A26] uppercase font-bold">Email</div>
<div className="font-semibold mt-1">{user?.email || 'Guest Session'}</div>
{user && !user.isAnonymous && !user.emailVerified && (
<button onClick={sendVerifyEmail} className="text-[11px] text-[#5A1421] underline mt-1">Send Verification Email</button>
)}
</div>
<div className="p-4 rounded-xl bg-[#FBF7F2] border border-[#E8DCCB]">
<div className="text-[11px] text-[#8C6A26] uppercase font-bold">Mobile (+91)</div>
<div className="font-semibold mt-1">{userProfile?.mobile || 'Not provided'}</div>
<button onClick={() => showToast('Demo Mode: Simulated OTP verification confirmed!')} className="text-[11px] text-[#5A1421] underline mt-1">Verify Mobile (Demo OTP)</button>
</div>
</div>
</div>
)}
{accountTab === 'orders' && (
<div className="space-y-4">
<h2 className="font-serif text-2xl font-bold text-[#420D17]">My Orders</h2>
{orders.length === 0 ? (
<p className="text-sm text-[#7D6C63]">No orders placed yet.</p>
) : orders.map((o) => (
<div key={o.id} className="p-4 rounded-xl border border-[#E8DCCB] flex flex-wrap justify-between items-center gap-3">
<div>
<div className="font-bold text-[#420D17]">{o.orderId}</div>
<div className="text-xs text-[#7D6C63]">{o.items?.length || 0} items • {formatINR(o.total)} • Payment: {o.paymentStatus}</div>
</div>
<button onClick={() => navigate('tracking', o.orderId)} className="px-4 py-2 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase">
Track ({o.status})
</button>
</div>
))}
</div>
)}
{accountTab === 'addresses' && (
<div className="space-y-3">
<h2 className="font-serif text-2xl font-bold text-[#420D17]">Saved Addresses</h2>
{addresses.length === 0 ? <p className="text-sm text-[#7D6C63]">No saved addresses yet. Add one during checkout.</p> : addresses.map((a) => (
<div key={a.id} className="p-4 rounded-xl border border-[#E8DCCB] text-sm">
<div className="font-bold text-[#420D17]">{a.fullName} • +91 {a.mobile}</div>
<div className="text-[#7D6C63]">{a.house}, {a.area}, {a.district}, {a.state} - {a.pin}</div>
</div>
))}
</div>
)}
{accountTab === 'wishlist' && (
<div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
{wishedProducts.length === 0 ? <p className="text-sm text-[#7D6C63]">Your wishlist is empty.</p> : wishedProducts.map((p) => <ProductCard key={p.id} product={p} />)}
</div>
)}
{accountTab === 'notifications' && (
<div className="space-y-3">
<h2 className="font-serif text-2xl font-bold text-[#420D17]">Notifications Center</h2>
{notifications.length === 0 ? <p className="text-sm text-[#7D6C63]">No notifications yet.</p> : notifications.map((n) => (
<div key={n.id} className="p-3.5 rounded-xl bg-[#FBF7F2] border border-[#E8DCCB] text-sm">
<div className="font-semibold text-[#420D17]">{n.title}</div>
<div className="text-xs text-[#7D6C63] mt-0.5">{n.message}</div>
</div>
))}
</div>
)}
</div>
</div>
);
};
export const InfoPage = ({ type }) => {
const { showToast, submitInquiry } = useApp();
const [openFaq, setOpenFaq] = useState(0);
const [contact, setContact] = useState({ name: '', email: '', message: '' });
if (type === 'faq') {
return (
<div className="max-w-3xl mx-auto px-4 py-12 space-y-4">
<h1 className="font-serif text-4xl font-bold text-[#420D17] text-center mb-6">Frequently Asked Questions</h1>
{FAQS.map((f, idx) => (
<div key={f.q} className="bg-white rounded-2xl border border-[#E8DCCB] overflow-hidden">
<button onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)} className="w-full p-5 text-left font-semibold text-[#420D17] flex justify-between items-center">
<span>{f.q}</span>
<ChevronDown className={'w-4 h-4 transition-transform ' + (openFaq === idx ? 'rotate-180' : '')} />
</button>
{openFaq === idx && <div className="px-5 pb-5 text-sm text-[#7D6C63] leading-relaxed">{f.a}</div>}
</div>
))}
</div>
);
}
if (type === 'contact') {
return (
<div className="max-w-4xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8">
<div className="space-y-4">
<h1 className="font-serif text-4xl font-bold text-[#420D17]">Contact Our Studio</h1>
<p className="text-sm text-[#7D6C63] leading-relaxed">Questions about bridal trousseau styling, weave authenticity, or custom blouse tailoring? Our atelier concierge is happy to help.</p>
<div className="space-y-2 text-sm text-[#420D17]">
<div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-[#8C6A26]" /> Chennai, Tamil Nadu, India</div>
<div className="flex items-center gap-2"><Mail className="w-4 h-4 text-[#8C6A26]" /> concierge@shivanistudio.in</div>
<div className="flex items-center gap-2"><Phone className="w-4 h-4 text-[#8C6A26]" /> +91 98400 00000</div>
</div>
</div>
<form
onSubmit={async (e) => {
e.preventDefault();
if (!contact.name || !contact.message) return showToast('Please complete all fields.', 'warning');
await submitInquiry(contact);
setContact({ name: '', email: '', message: '' });
}}
className="bg-white rounded-2xl border border-[#E8DCCB] p-6 space-y-3"
>
<input required placeholder="Your Name" value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<input required type="email" placeholder="Your Email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<textarea required rows="4" placeholder="How can we assist you?" value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<button className="w-full py-3 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase tracking-wider">Send Inquiry</button>
</form>
</div>
);
}
const copy = {
about: { title: 'About Shivani Designer Studio', body: 'Founded with a deep reverence for Indian textile heritage, Shivani Designer Studio collaborates directly with master weaver clusters across Kanchipuram, Arni, Varanasi, Karaikudi, and Chanderi. Every drape is curated for purity, grace, and enduring heirloom value.' },
privacy: { title: 'Privacy Policy', body: 'We respect your privacy and protect all personal details provided during account registration and checkout. We never sell customer information or store sensitive payment credentials such as UPI PINs, card CVVs, or banking passwords.' },
terms: { title: 'Terms & Conditions', body: 'All prices are listed in Indian Rupees (INR) inclusive of applicable taxes. Colors may vary slightly due to natural handloom dyes and screen calibration. Orders are subject to stock availability.' },
shipping: { title: 'Shipping Policy', body: 'Orders above ₹1,999 ship free across India with full transit insurance. Standard dispatch takes 24–48 hours, with estimated delivery in 3–5 business days for metro cities and 5–7 business days elsewhere.' },
returns: { title: 'Return & Refund Policy', body: 'Unused items with original studio tags intact may be returned or exchanged within 7 days of delivery. Refunds for prepaid orders are initiated within 3–5 business days after quality inspection.' }
}[type] || { title: 'Shivani Designer Studio', body: 'Welcome to our luxury Indian women’s fashion storefront.' };
return (
<div className="max-w-3xl mx-auto px-4 py-14">
<div className="bg-white rounded-3xl border border-[#E8DCCB] p-8 sm:p-10">
<h1 className="font-serif text-4xl font-bold text-[#420D17] mb-4">{copy.title}</h1>
<p className="text-base text-[#261C1B] leading-relaxed">{copy.body}</p>
</div>
</div>
);
};

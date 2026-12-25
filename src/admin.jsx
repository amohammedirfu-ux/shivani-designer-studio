import React, { useState, useEffect } from 'react';
import {
ShieldCheck, Lock, BarChart3, Layers, Package, Tag, Bell
} from 'lucide-react';
import { ORDER_STAGES, formatINR, useApp } from './core';
​export const AdminLoginPage = () => {
const { enterAdminDemo, isAdmin, navigate } = useApp();
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
​useEffect(() => {
if (isAdmin) {
navigate('admin');
}
}, [isAdmin, navigate]);
​if (isAdmin) return null;
​return (
<div className="max-w-md mx-auto px-4 py-14">
<div className="bg-white rounded-3xl border-2 border-[#C6A15B]/60 shadow-2xl overflow-hidden">
<div className="bg-[#2B0C12] text-[#FBF7F2] p-6 text-center">
<ShieldCheck className="w-10 h-10 text-[#C6A15B] mx-auto mb-2" />
<div className="text-[10px] uppercase tracking-[0.25em] text-[#C6A15B] font-bold">Role-Based Access</div>
<h1 className="font-serif text-2xl font-bold mt-1">Admin Portal Login</h1>
</div>
<div className="p-6 space-y-4">
<input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Admin Email" className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<button onClick={enterAdminDemo} className="w-full py-3 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase tracking-wider">
Sign In to Admin Dashboard
</button>
<div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-[11px] text-amber-900">
<strong>Sandbox Preview:</strong> In production, Admin access is strictly enforced via Firebase Auth Custom Claims & Firestore Security Rules on the <code>admins</code> collection.
</div>
</div>
</div>
</div>
);
};
​export const AdminDashboard = () => {
const { isAdmin, navigate, products, orders, categories, coupons, updateOrderStatus, updateProductStock, addProduct, deleteProduct, addCoupon, notifications, exitAdminDemo } = useApp();
const [tab, setTab] = useState('overview');
const [newProd, setNewProd] = useState({ name: '', category: 'Silk Sarees', price: 9999, discountPrice: 7499, stock: 10, fabric: 'Pure Silk' });
const [newCoup, setNewCoup] = useState({ code: '', value: 15, minCart: 1999, type: 'percent' });
​if (!isAdmin) {
return (
<div className="max-w-lg mx-auto px-4 py-20 text-center">
<Lock className="w-12 h-12 text-red-700 mx-auto mb-3" />
<h2 className="font-serif text-3xl font-bold text-[#420D17]">Unauthorized Access</h2>
<p className="text-sm text-[#7D6C63] mt-2 mb-5">This area is restricted to authorized administrators.</p>
<button onClick={() => navigate('admin-login')} className="px-6 py-2.5 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase">Admin Login</button>
</div>
);
}
​const paidOrders = orders.filter((o) => o.paymentStatus === 'Paid');
const totalRevenue = paidOrders.reduce((s, o) => s + (o.total || 0), 0);
const lowStock = products.filter((p) => p.stock <= 5);
​return (
<div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
<div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-[#E8DCCB]">
<div>
<div className="text-[11px] uppercase tracking-[0.2em] text-[#8C6A26] font-bold">Shivani Designer Studio</div>
<h1 className="font-serif text-3xl font-bold text-[#420D17]">Admin Command Dashboard</h1>
</div>
<div className="flex gap-2">
<button onClick={() => navigate('home')} className="px-4 py-2 rounded-xl border border-[#D8C5AD] text-xs font-bold uppercase">View Storefront</button>
<button onClick={exitAdminDemo} className="px-4 py-2 rounded-xl bg-[#420D17] text-white text-xs font-bold uppercase">Exit Admin</button>
</div>
</div>
​<div className="grid lg:grid-cols-12 gap-6">
<aside className="lg:col-span-3 bg-white rounded-2xl border border-[#E8DCCB] p-3 h-fit space-y-1">
{[
{ id: 'overview', label: 'Overview & Reports', icon: BarChart3 },
{ id: 'products', label: 'Products Management', icon: Layers },
{ id: 'orders', label: 'Orders & Tracking', icon: Package },
{ id: 'coupons', label: 'Coupons & Offers', icon: Tag },
{ id: 'logs', label: 'Notifications Log', icon: Bell }
].map((t) => (
<button
key={t.id}
onClick={() => setTab(t.id)}
className={'w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium ' + (tab === t.id ? 'bg-[#5A1421] text-white' : 'text-[#261C1B] hover:bg-[#F5EFE6]')}
>
<t.icon className="w-4 h-4" /> {t.label}
</button>
))}
</aside>
​<div className="lg:col-span-9 space-y-6">
{tab === 'overview' && (
<>
<div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
{[
{ label: 'Total Revenue', val: formatINR(totalRevenue) },
{ label: 'Total Orders', val: orders.length },
{ label: 'Catalog SKUs', val: products.length },
{ label: 'Low Stock Alerts', val: lowStock.length }
].map((k) => (
<div key={k.label} className="bg-white rounded-2xl border border-[#E8DCCB] p-5">
<div className="text-[11px] uppercase tracking-wider text-[#8C6A26] font-bold">{k.label}</div>
<div className="font-serif text-3xl font-bold text-[#420D17] mt-1">{k.val}</div>
</div>
))}
</div>
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-6">
<h3 className="font-serif text-xl font-bold text-[#420D17] mb-4">Category Mix</h3>
<div className="space-y-2.5">
{categories.slice(0, 6).map((c) => {
const count = products.filter((p) => p.category === c.name).length;
const pct = products.length ? Math.round((count / products.length) * 100) : 0;
return (
<div key={c.id} className="flex items-center gap-3 text-xs">
<span className="w-44 truncate font-medium">{c.name}</span>
<div className="flex-1 h-2.5 bg-[#F5EFE6] rounded-full overflow-hidden">
<div className="h-full bg-[#5A1421] rounded-full" style={{ width: Math.max(8, pct * 3) + '%' }} />
</div>
<span className="w-12 text-right font-bold">{count}</span>
</div>
);
})}
</div>
</div>
</>
)}
​{tab === 'products' && (
<div className="space-y-6">
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-5 space-y-3">
<h3 className="font-serif text-xl font-bold text-[#420D17]">Add New Product</h3>
<div className="grid sm:grid-cols-3 gap-3">
<input placeholder="Product Name" value={newProd.name} onChange={(e) => setNewProd({ ...newProd, name: e.target.value })} className="px-3 py-2 rounded-xl border border-[#D8C5AD] text-sm" />
<select value={newProd.category} onChange={(e) => setNewProd({ ...newProd, category: e.target.value })} className="px-3 py-2 rounded-xl border border-[#D8C5AD] text-sm bg-white">
{categories.map((c) => <option key={c.id}>{c.name}</option>)}
</select>
<input placeholder="Fabric" value={newProd.fabric} onChange={(e) => setNewProd({ ...newProd, fabric: e.target.value })} className="px-3 py-2 rounded-xl border border-[#D8C5AD] text-sm" />
<input type="number" placeholder="MRP" value={newProd.price} onChange={(e) => setNewProd({ ...newProd, price: Number(e.target.value) })} className="px-3 py-2 rounded-xl border border-[#D8C5AD] text-sm" />
<input type="number" placeholder="Selling Price" value={newProd.discountPrice} onChange={(e) => setNewProd({ ...newProd, discountPrice: Number(e.target.value) })} className="px-3 py-2 rounded-xl border border-[#D8C5AD] text-sm" />
<input type="number" placeholder="Stock" value={newProd.stock} onChange={(e) => setNewProd({ ...newProd, stock: Number(e.target.value) })} className="px-3 py-2 rounded-xl border border-[#D8C5AD] text-sm" />
</div>
<button
onClick={() => {
if (!newProd.name) return;
addProduct(newProd);
setNewProd({ name: '', category: 'Silk Sarees', price: 9999, discountPrice: 7499, stock: 10, fabric: 'Pure Silk' });
}}
className="px-5 py-2.5 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase"
>
+ Publish Product
</button>
</div>
​<div className="bg-white rounded-2xl border border-[#E8DCCB] overflow-x-auto">
<table className="w-full text-xs text-left">
<thead className="bg-[#F5EFE6] text-[#420D17] uppercase tracking-wider">
<tr><th className="p-3">Product</th><th className="p-3">Category</th><th className="p-3">Price</th><th className="p-3">Stock</th><th className="p-3">Action</th></tr>
</thead>
<tbody>
{products.map((p) => (
<tr key={p.id} className="border-t border-[#F5EFE6]">
<td className="p-3 font-semibold">{p.name}</td>
<td className="p-3">{p.category}</td>
<td className="p-3">{formatINR(p.discountPrice)}</td>
<td className="p-3">
<div className="flex items-center gap-1.5">
<button onClick={() => updateProductStock(p.id, Math.max(0, p.stock - 1))} className="px-2 py-0.5 rounded bg-[#F5EFE6]">-</button>
<span className="font-bold">{p.stock}</span>
<button onClick={() => updateProductStock(p.id, p.stock + 1)} className="px-2 py-0.5 rounded bg-[#F5EFE6]">+</button>
</div>
</td>
<td className="p-3">
<button onClick={() => deleteProduct(p.id)} className="text-red-700 hover:underline font-semibold">Delete</button>
</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
)}
​{tab === 'orders' && (
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-5 space-y-4">
<h3 className="font-serif text-xl font-bold text-[#420D17]">Orders Management</h3>
{orders.length === 0 ? <p className="text-sm text-[#7D6C63]">No orders yet.</p> : orders.map((o) => (
<div key={o.id} className="p-4 rounded-xl border border-[#E8DCCB] flex flex-wrap items-center justify-between gap-3 text-sm">
<div>
<div className="font-bold text-[#420D17]">{o.orderId} • {formatINR(o.total)}</div>
<div className="text-xs text-[#7D6C63]">Payment: {o.paymentStatus} • Ref: {o.transactionId}</div>
</div>
<select
value={o.status}
onChange={(e) => updateOrderStatus(o.id, e.target.value)}
className="px-3 py-1.5 rounded-xl border border-[#D8C5AD] text-xs font-semibold bg-white"
>
{ORDER_STAGES.map((st) => <option key={st}>{st}</option>)}
<option>Cancelled</option>
<option>Return Requested</option>
</select>
</div>
))}
</div>
)}
​{tab === 'coupons' && (
<div className="space-y-4">
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-5 flex flex-wrap gap-3">
<input placeholder="CODE" value={newCoup.code} onChange={(e) => setNewCoup({ ...newCoup, code: e.target.value.toUpperCase() })} className="px-3 py-2 rounded-xl border border-[#D8C5AD] text-xs uppercase" />
<input type="number" placeholder="Value" value={newCoup.value} onChange={(e) => setNewCoup({ ...newCoup, value: Number(e.target.value) })} className="w-24 px-3 py-2 rounded-xl border border-[#D8C5AD] text-xs" />
<input type="number" placeholder="Min Cart" value={newCoup.minCart} onChange={(e) => setNewCoup({ ...newCoup, minCart: Number(e.target.value) })} className="w-28 px-3 py-2 rounded-xl border border-[#D8C5AD] text-xs" />
<button onClick={() => { if (!newCoup.code) return; addCoupon(newCoup); setNewCoup({ code: '', value: 15, minCart: 1999, type: 'percent' }); }} className="px-4 py-2 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase">Add Coupon</button>
</div>
<div className="grid sm:grid-cols-2 gap-3">
{coupons.map((c) => (
<div key={c.id} className="bg-white rounded-2xl border border-[#E8DCCB] p-4">
<div className="font-bold text-[#5A1421]">{c.code}</div>
<div className="text-xs text-[#7D6C63]">{c.desc}</div>
</div>
))}
</div>
</div>
)}
​{tab === 'logs' && (
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-5 space-y-2.5">
<h3 className="font-serif text-xl font-bold text-[#420D17]">Notifications Dispatch Log</h3>
{notifications.length === 0 ? <p className="text-sm text-[#7D6C63]">No system logs yet.</p> : notifications.map((n) => (
<div key={n.id} className="p-3 rounded-xl bg-[#FBF7F2] border border-[#E8DCCB] text-xs">
<strong>{n.title}:</strong> {n.message}
</div>
))}
</div>
)}
</div>
</div>
</div>
);
};

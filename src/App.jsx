import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
signInAnonymously, signInWithCustomToken, onAuthStateChanged,
signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut,
sendEmailVerification, sendPasswordResetEmail, updateProfile
} from 'firebase/auth';
import { setDoc, updateDoc, deleteDoc, onSnapshot, writeBatch } from 'firebase/firestore';
import {
auth, db, pubCol, pubDoc, userCol, userDoc, readLocal, writeLocal,
formatINR, todayCode, DEFAULT_CATEGORIES, DEFAULT_COUPONS, AppContext
} from './core';
import { SEED_PRODUCTS } from './products';
import { ToastStack, ProductCard } from './ui';
import { Header, Footer } from './layout';
import { HomePage } from './home';
import { CatalogPage } from './catalog';
import { ProductDetailPage } from './product';
import { CartDrawer, CartPage } from './cart';
import { CheckoutPage } from './checkout';
import { TrackingPage, AuthPage, AccountPage, InfoPage } from './account';
import { AdminLoginPage, AdminDashboard } from './admin';
export default function App() {
const [user, setUser] = useState(null);
const [userProfile, setUserProfile] = useState(null);
const [isAdmin, setIsAdmin] = useState(false);
const [page, setPage] = useState('home');
const [selectedCategory, setSelectedCategory] = useState('All');
const [activeProductId, setActiveProductId] = useState(SEED_PRODUCTS[0].id);
const [searchQuery, setSearchQuery] = useState('');
const [accountTab, setAccountTab] = useState('profile');
const [trackingOrderId, setTrackingOrderId] = useState('');
const [cartOpen, setCartOpen] = useState(false);
const [products, setProducts] = useState(() => (db ? SEED_PRODUCTS : readLocal('products', SEED_PRODUCTS)));
const [categories, setCategories] = useState(() => (db ? DEFAULT_CATEGORIES : readLocal('categories', DEFAULT_CATEGORIES)));
const [coupons, setCoupons] = useState(() => (db ? DEFAULT_COUPONS : readLocal('coupons', DEFAULT_COUPONS)));
const [reviews, setReviews] = useState(() => (db ? [] : readLocal('reviews', [])));
const [cart, setCart] = useState(() => readLocal('cart', []));
const [wishlist, setWishlist] = useState(() => readLocal('wishlist', []));
const [addresses, setAddresses] = useState(() => (db ? [] : readLocal('addresses', [])));
const [orders, setOrders] = useState(() => (db ? [] : readLocal('orders', [])));
const [notifications, setNotifications] = useState(() => (db ? [] : readLocal('notifications', [])));
const [appliedCoupon, setAppliedCoupon] = useState(null);
const [toasts, setToasts] = useState([]);
const dismissToast = useCallback((id) => {
setToasts((prev) => prev.filter((t) => t.id !== id));
}, []);
const showToast = useCallback((message, type = 'success') => {
const id = Date.now() + Math.random();
setToasts((prev) => [...prev, { id, message, type }]);
setTimeout(() => {
setToasts((prev) => prev.filter((t) => t.id !== id));
}, 3500);
}, []);
useEffect(() => {
if (!auth) {
const savedUser = readLocal('demo_session', null);
if (savedUser) {
setUser(savedUser);
setUserProfile(savedUser.profile || null);
} else {
setUser({ uid: 'local-guest', isAnonymous: true, email: '', displayName: 'Guest' });
}
return;
}
const initAuth = async () => {
try {
if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
await signInWithCustomToken(auth, __initial_auth_token);
} else if (!auth.currentUser) {
await signInAnonymously(auth);
}
} catch (e) {
console.warn('Auth init notice:', e.message);
setUser({ uid: 'local-guest', isAnonymous: true, email: '', displayName: 'Guest' });
}
};
initAuth();
const unsub = onAuthStateChanged(auth, (u) => setUser(u));
return () => unsub();
}, []);
useEffect(() => { writeLocal('cart', cart); }, [cart]);
useEffect(() => { writeLocal('wishlist', wishlist); }, [wishlist]);
useEffect(() => {
if (db) return;
writeLocal('products', products);
writeLocal('categories', categories);
writeLocal('coupons', coupons);
writeLocal('reviews', reviews);
writeLocal('addresses', addresses);
writeLocal('orders', orders);
writeLocal('notifications', notifications);
}, [products, categories, coupons, reviews, addresses, orders, notifications]);
useEffect(() => {
if (!user || !db) return;
const unsubProducts = onSnapshot(pubCol('products'), (snap) => {
if (!snap.empty) {
setProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
} else {
const batch = writeBatch(db);
SEED_PRODUCTS.forEach((p) => batch.set(pubDoc('products', p.id), p));
batch.commit().catch(() => {});
}
}, () => {});
const unsubCats = onSnapshot(pubCol('categories'), (snap) => {
if (!snap.empty) setCategories(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
}, () => {});
const unsubCoupons = onSnapshot(pubCol('coupons'), (snap) => {
if (!snap.empty) setCoupons(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
}, () => {});
const unsubReviews = onSnapshot(pubCol('reviews'), (snap) => setReviews(snap.docs.map((d) => ({ id: d.id, ...d.data() }))), () => {});
return () => { unsubProducts(); unsubCats(); unsubCoupons(); unsubReviews(); };
}, [user]);
useEffect(() => {
if (!user || !db) return;
const unsubAddr = onSnapshot(userCol(user.uid, 'addresses'), (s) => setAddresses(s.docs.map((d) => ({ id: d.id, ...d.data() }))), () => {});
const unsubOrd = onSnapshot(userCol(user.uid, 'orders'), (s) => setOrders(s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))), () => {});
const unsubNotif = onSnapshot(userCol(user.uid, 'notifications'), (s) => setNotifications(s.docs.map((d) => ({ id: d.id, ...d.data() })).sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))), () => {});
return () => { unsubAddr(); unsubOrd(); unsubNotif(); };
}, [user]);
const navigate = useCallback((target, param) => {
setPage(target);
if (target === 'catalog' && param) setSelectedCategory(param);
if (target === 'account' && param) setAccountTab(param);
if (target === 'tracking' && param) setTrackingOrderId(param);
window.scrollTo({ top: 0, behavior: 'smooth' });
}, []);
const openProduct = (id) => {
setActiveProductId(id);
setPage('product');
window.scrollTo({ top: 0, behavior: 'smooth' });
};
const addToCart = (product, qty = 1, color, size) => {
if (!product || product.stock <= 0) {
showToast('This item is currently out of stock.', 'warning');
return;
}
const chosenColor = color || product.colors?.[0] || { name: 'Default', hex: '#5A1421' };
const chosenSize = size || product.sizes?.[0] || 'Free Size';
const key = product.id + '::' + chosenColor.name + '::' + chosenSize;
setCart((prev) => {
const existing = prev.find((item) => item.key === key);
if (existing) {
const nextQty = Math.min(product.stock, existing.qty + qty);
return prev.map((item) => (item.key === key ? { ...item, qty: nextQty } : item));
}
return [...prev, {
key, productId: product.id, sku: product.sku, name: product.name,
price: product.price, discountPrice: product.discountPrice, stock: product.stock,
color: chosenColor, size: chosenSize, qty: Math.min(product.stock, qty)
}];
});
showToast('Added "' + product.name + '" to your bag.');
setCartOpen(true);
};
const updateCartQty = (key, nextQty) => {
if (nextQty <= 0) {
setCart((prev) => prev.filter((item) => item.key !== key));
return;
}
setCart((prev) => prev.map((item) => {
if (item.key !== key) return item;
const maxStock = products.find((p) => p.id === item.productId)?.stock ?? item.stock ?? 99;
return { ...item, qty: Math.min(maxStock, nextQty) };
}));
};
const removeFromCart = (key) => {
setCart((prev) => prev.filter((item) => item.key !== key));
showToast('Item removed from bag.');
};
const toggleWishlist = (productId) => {
setWishlist((prev) => {
if (prev.includes(productId)) {
showToast('Removed from wishlist.');
return prev.filter((id) => id !== productId);
}
showToast('Saved to wishlist!');
return [...prev, productId];
});
};
const applyCouponCode = (rawCode) => {
const code = (rawCode || '').trim().toUpperCase();
if (!code) return showToast('Please enter a coupon code.', 'warning');
const found = coupons.find((c) => c.code.toUpperCase() === code && c.active !== false);
if (!found) return showToast('Coupon "' + code + '" is invalid or expired.', 'error');
const subtotal = cart.reduce((s, i) => s + i.discountPrice * i.qty, 0);
if (subtotal < (found.minCart || 0)) {
return showToast('Minimum cart value of ' + formatINR(found.minCart) + ' required for ' + found.code + '.', 'warning');
}
setAppliedCoupon(found);
showToast('Coupon ' + found.code + ' applied!');
};
const removeCoupon = () => {
setAppliedCoupon(null);
showToast('Coupon removed.');
};
const cartSummary = useMemo(() => {
const mrpTotal = cart.reduce((s, i) => s + (i.price || i.discountPrice) * i.qty, 0);
const subtotal = cart.reduce((s, i) => s + i.discountPrice * i.qty, 0);
const productDiscount = Math.max(0, mrpTotal - subtotal);
let couponDiscount = 0;
let freeShippingFromCoupon = false;
if (appliedCoupon && subtotal >= (appliedCoupon.minCart || 0)) {
if (appliedCoupon.type === 'percent') {
const raw = Math.round((subtotal * appliedCoupon.value) / 100);
couponDiscount = appliedCoupon.maxDiscount ? Math.min(raw, appliedCoupon.maxDiscount) : raw;
} else if (appliedCoupon.type === 'flat') {
couponDiscount = Math.min(subtotal, appliedCoupon.value);
} else if (appliedCoupon.type === 'shipping') {
freeShippingFromCoupon = true;
}
}
const afterDiscount = Math.max(0, subtotal - couponDiscount);
const delivery = subtotal === 0 || afterDiscount >= 1999 || freeShippingFromCoupon ? 0 : 99;
return { mrpTotal, subtotal, productDiscount, couponDiscount, delivery, grandTotal: afterDiscount + delivery };
}, [cart, appliedCoupon]);
const loginCustomer = async (email, password) => {
if (!auth) {
const users = readLocal('demo_users', []);
const found = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
if (!found || found.password !== password) {
showToast('Invalid email or password. Please register first in demo mode.', 'error');
return false;
}
const session = {
uid: found.uid, email: found.email, displayName: found.name, isAnonymous: false, emailVerified: true,
profile: { name: found.name, email: found.email, mobile: found.mobile, role: 'customer' }
};
setUser(session); setUserProfile(session.profile); writeLocal('demo_session', session);
showToast('Signed in successfully! (Local Demo Mode)');
return true;
}
try {
const cred = await signInWithEmailAndPassword(auth, email, password);
setUser(cred.user); showToast('Signed in successfully!');
return true;
} catch (e) { showToast(e.message, 'error'); return false; }
};
const registerCustomer = async ({ name, email, mobile, password }) => {
if (!auth) {
const users = readLocal('demo_users', []);
if (users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase())) {
showToast('An account with this email already exists.', 'warning');
return false;
}
const uid = 'demo-' + Date.now();
const newUser = { uid, name, email: email.trim(), mobile, password };
writeLocal('demo_users', [...users, newUser]);
const session = {
uid, email: newUser.email, displayName: name, isAnonymous: false, emailVerified: false,
profile: { name, email: newUser.email, mobile, role: 'customer' }
};
setUser(session); setUserProfile(session.profile); writeLocal('demo_session', session);
showToast('Account created! Welcome to Shivani Designer Studio.');
return true;
}
try {
const cred = await createUserWithEmailAndPassword(auth, email, password);
await updateProfile(cred.user, { displayName: name });
setUserProfile({ name, email, mobile, role: 'customer' });
showToast('Account created! Welcome to Shivani Designer Studio.');
return true;
} catch (e) { showToast(e.message, 'error'); return false; }
};
const resetPassword = async (email) => {
if (!auth) return showToast('Local Demo Mode: Password reset link simulated for ' + email);
try { await sendPasswordResetEmail(auth, email); showToast('Password reset link sent to your email.'); }
catch (e) { showToast(e.message, 'error'); }
};
const sendVerifyEmail = async () => {
if (!auth) return showToast('Local Demo Mode: Email verification link simulated!');
try { if (auth.currentUser) { await sendEmailVerification(auth.currentUser); showToast('Verification email dispatched!'); } }
catch (e) { showToast(e.message, 'error'); }
};
const handleLogout = async () => {
if (auth) await signOut(auth).catch(() => {});
else { writeLocal('demo_session', null); setUser({ uid: 'local-guest', isAnonymous: true, email: '', displayName: 'Guest' }); }
setIsAdmin(false); setUserProfile(null); showToast('Signed out.'); navigate('home');
};
const addAddress = async (addr) => {
const id = 'addr-' + Date.now();
const docData = { ...addr, id };
if (user && db) await setDoc(userDoc(user.uid, 'addresses', id), docData).catch(() => {});
setAddresses((prev) => [docData, ...prev]);
showToast('Delivery address saved.');
return docData;
};
const pushNotification = async (title, message) => {
const id = 'notif-' + Date.now();
const n = { id, title, message, createdAt: Date.now(), read: false };
setNotifications((prev) => [n, ...prev]);
if (user && db) await setDoc(userDoc(user.uid, 'notifications', id), n).catch(() => {});
};
const placeOrder = async ({ address, paymentMethod, paymentSuccess, couponCode }) => {
const orderId = 'SDS-' + todayCode() + '-' + Math.floor(1000 + Math.random() * 9000);
const transactionId = paymentSuccess ? 'pay_SDS_' + Date.now().toString(36).toUpperCase() : 'fail_' + Date.now().toString(36).toUpperCase();
const est = new Date(Date.now() + 4 * 86400000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
const order = {
id: orderId, orderId, transactionId, address, paymentMethod,
paymentStatus: paymentSuccess ? 'Paid' : 'Payment Failed',
status: paymentSuccess ? 'Payment Confirmed' : 'Order Placed',
items: cart, total: cartSummary.grandTotal, couponCode, estDelivery: est, createdAt: Date.now()
};
setOrders((prev) => [order, ...prev]);
if (user && db) await setDoc(userDoc(user.uid, 'orders', orderId), order).catch(() => {});
if (paymentSuccess) {
setProducts((prev) => prev.map((p) => {
const line = cart.find((c) => c.productId === p.id);
return line ? { ...p, stock: Math.max(0, p.stock - line.qty) } : p;
}));
setCart([]); setAppliedCoupon(null);
pushNotification('Order & Payment Confirmed', 'Order ' + orderId + ' confirmed (' + transactionId + '). Estimated delivery: ' + est + '.');
showToast('Order ' + orderId + ' confirmed!');
} else {
pushNotification('Payment Failed', 'Payment for ' + orderId + ' did not complete. Order remains unpaid.');
showToast('Payment failed — order not marked paid.', 'error');
}
return order;
};
const cancelOrder = async (orderId) => {
setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: 'Cancelled' } : o));
if (user && db) await updateDoc(userDoc(user.uid, 'orders', orderId), { status: 'Cancelled' }).catch(() => {});
pushNotification('Order Cancelled', 'Order ' + orderId + ' has been cancelled.');
showToast('Order ' + orderId + ' cancelled.');
};
const requestReturn = async (orderId) => {
setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status: 'Return Requested' } : o));
if (user && db) await updateDoc(userDoc(user.uid, 'orders', orderId), { status: 'Return Requested' }).catch(() => {});
pushNotification('Return Requested', 'Return/exchange request logged for ' + orderId + '.');
showToast('Return request submitted for ' + orderId + '.');
};
const updateOrderStatus = async (orderId, status) => {
setOrders((prev) => prev.map((o) => o.id === orderId ? { ...o, status } : o));
if (user && db) await updateDoc(userDoc(user.uid, 'orders', orderId), { status }).catch(() => {});
pushNotification('Order Status Updated', 'Order ' + orderId + ' is now "' + status + '".');
showToast('Updated ' + orderId + ' to ' + status);
};
const addReview = async (rev) => {
const id = 'rev-' + Date.now();
const docData = { ...rev, id, createdAt: Date.now() };
setReviews((prev) => [docData, ...prev]);
if (db) await setDoc(pubDoc('reviews', id), docData).catch(() => {});
showToast('Thank you for your review!');
};
const submitInquiry = async (inq) => {
const id = 'inq-' + Date.now();
if (db) await setDoc(pubDoc('inquiries', id), { ...inq, id, createdAt: Date.now() }).catch(() => {});
showToast('Thank you! Our concierge will respond within 24 hours.');
};
const addProduct = async (p) => {
const id = 'sds-p-' + Date.now();
const full = {
...p, id, sku: 'SDS-NEW-' + Math.floor(100 + Math.random() * 899),
description: 'Newly added curated drape from Shivani Designer Studio.',
colors: [{ name: 'Royal Maroon', hex: '#5A1421' }],
sizes: ['Free Size (5.5m + 0.8m Blouse)'], tags: ['newArrival'],
specs: { Fabric: p.fabric, Origin: 'India' }, rating: 5.0, reviewCount: 0
};
setProducts((prev) => [full, ...prev]);
if (db) await setDoc(pubDoc('products', id), full).catch(() => {});
showToast('Added "' + p.name + '"');
};
const updateProductStock = async (id, stock) => {
setProducts((prev) => prev.map((p) => p.id === id ? { ...p, stock } : p));
if (db) await updateDoc(pubDoc('products', id), { stock }).catch(() => {});
};
const deleteProduct = async (id) => {
setProducts((prev) => prev.filter((p) => p.id !== id));
if (db) await deleteDoc(pubDoc('products', id)).catch(() => {});
showToast('Product deleted.');
};
const addCoupon = async (c) => {
const full = { ...c, id: c.code, desc: c.type === 'percent' ? c.value + '% off above ' + formatINR(c.minCart) : 'Flat ' + formatINR(c.value) + ' off', active: true };
setCoupons((prev) => [full, ...prev]);
if (db) await setDoc(pubDoc('coupons', c.code), full).catch(() => {});
showToast('Coupon ' + c.code + ' created.');
};
const value = {
user, userProfile, isAdmin,
enterAdminDemo: () => { setIsAdmin(true); navigate('admin'); showToast('Signed into Admin Dashboard (Sandbox Preview).'); },
exitAdminDemo: () => { setIsAdmin(false); navigate('home'); },
products, categories, coupons, reviews,
cart, cartCount: cart.reduce((s, i) => s + i.qty, 0), cartSummary, cartOpen, setCartOpen,
wishlist, addresses, orders, notifications,
appliedCoupon, applyCouponCode, removeCoupon,
selectedCategory, setSelectedCategory, activeProductId, searchQuery, setSearchQuery,
accountTab, setAccountTab, trackingOrderId, setTrackingOrderId,
navigate, openProduct, addToCart, updateCartQty, removeFromCart, toggleWishlist,
loginCustomer, registerCustomer, resetPassword, sendVerifyEmail, handleLogout,
addAddress, placeOrder, cancelOrder, requestReturn, updateOrderStatus,
addReview, submitInquiry, addProduct, updateProductStock, deleteProduct, addCoupon,
showToast
};
return (
<AppContext.Provider value={value}>
<div className="min-h-screen flex flex-col bg-[#FBF7F2] text-[#261C1B] font-sans antialiased">
<style>{".font-serif { font-family: 'Cormorant Garamond', Georgia, serif; } .font-sans { font-family: 'Inter', system-ui, sans-serif; } .no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }"}</style>
<Header />
<main className="flex-1">
{page === 'home' && <HomePage />}
{page === 'catalog' && <CatalogPage />}
{page === 'product' && <ProductDetailPage />}
{page === 'cart' && <CartPage />}
{page === 'checkout' && <CheckoutPage />}
{page === 'tracking' && <TrackingPage />}
{page === 'auth' && <AuthPage />}
{page === 'account' && <AccountPage />}
{page === 'wishlist' && (
<div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
<h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#420D17] mb-6">My Wishlist</h1>
{wishlist.length === 0 ? (
<p className="text-sm text-[#7D6C63]">No saved drapes yet. Tap the heart icon on any product to save it here.</p>
) : (
<div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
{products.filter((p) => wishlist.includes(p.id)).map((p) => <ProductCard key={p.id} product={p} />)}
</div>
)}
</div>
)}
{page === 'admin-login' && <AdminLoginPage />}
{page === 'admin' && <AdminDashboard />}
{['about', 'contact', 'faq', 'privacy', 'terms', 'shipping', 'returns'].includes(page) && <InfoPage type={page} />}
</main>
<Footer />
<CartDrawer />
<ToastStack toasts={toasts} dismiss={dismissToast} />
</div>
</AppContext.Provider>
);
}

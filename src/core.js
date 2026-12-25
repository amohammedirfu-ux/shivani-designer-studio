import { createContext, useContext } from 'react';
import { initializeApp, getApps } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, collection, doc } from 'firebase/firestore';
​const rawConfig = typeof __firebase_config !== 'undefined' ? __firebase_config : '{}';
let firebaseConfig = {};
try {
firebaseConfig = typeof rawConfig === 'string' ? JSON.parse(rawConfig) : (rawConfig || {});
} catch {
firebaseConfig = {};
}
​const hasValidFirebaseConfig = Boolean(
firebaseConfig &&
typeof firebaseConfig.apiKey === 'string' &&
firebaseConfig.apiKey.trim().length > 10 &&
firebaseConfig.projectId
);
​let app = null;
export let auth = null;
export let db = null;
​if (hasValidFirebaseConfig) {
try {
app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
auth = getAuth(app);
db = getFirestore(app);
} catch (e) {
console.warn('Firebase skipped; running in Local Demo Mode:', e.message);
app = null;
auth = null;
db = null;
}
}
​export const appId = typeof __app_id !== 'undefined' ? __app_id : 'shivani-designer-studio';
​export const pubCol = (colName) => (db ? collection(db, 'artifacts', appId, 'public', 'data', colName) : null);
export const pubDoc = (colName, id) => (db ? doc(db, 'artifacts', appId, 'public', 'data', colName, id) : null);
export const userCol = (uid, colName) => (db && uid ? collection(db, 'artifacts', appId, 'users', uid, colName) : null);
export const userDoc = (uid, colName, id) => (db && uid ? doc(db, 'artifacts', appId, 'users', uid, colName, id) : null);
​export const readLocal = (key, fallback) => {
try {
const raw = localStorage.getItem('sds_' + key);
return raw ? JSON.parse(raw) : fallback;
} catch {
return fallback;
}
};
​export const writeLocal = (key, value) => {
try {
localStorage.setItem('sds_' + key, JSON.stringify(value));
} catch {
// Ignore storage errors
}
};
​export const formatINR = (num) => {
const n = Number(num) || 0;
return '₹' + n.toLocaleString('en-IN');
};
​export const todayCode = () => {
const d = new Date();
return String(d.getFullYear()) + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0');
};
​export const INDIAN_STATES = [
'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi',
'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim',
'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];
​export const ORDER_STAGES = [
'Order Placed',
'Payment Confirmed',
'Order Processing',
'Packed',
'Shipped',
'Out for Delivery',
'Delivered'
];
​export const DEFAULT_CATEGORIES = [
{ id: 'cat-unstitched', name: 'Unstitched Dress Materials', slug: 'unstitched-dress-materials', desc: 'Handpicked Chanderi, cotton & silk suit fabrics', primary: '#6E2634', accent: '#D9B66B', active: true },
{ id: 'cat-stitched', name: 'Stitched Dress Materials', slug: 'stitched-dress-materials', desc: 'Ready-to-wear Anarkalis, kurtas & festive sets', primary: '#3A4A3E', accent: '#D8BC7A', active: true },
{ id: 'cat-cotton', name: 'Cotton Sarees', slug: 'cotton-sarees', desc: 'Breathable Chettinad, Mul & Mangalagiri weaves', primary: '#8C5A3C', accent: '#F0DEC0', active: true },
{ id: 'cat-silk', name: 'Silk Sarees', slug: 'silk-sarees', desc: 'Lustrous Banarasi, Tussar & Mysore silk drapes', primary: '#5A1421', accent: '#E0C070', active: true },
{ id: 'cat-pattu', name: 'Pattu Sarees', slug: 'pattu-sarees', desc: 'Heirloom Kanjeevaram & pure zari wedding pattu', primary: '#7A1728', accent: '#E5C158', active: true },
{ id: 'cat-designer', name: 'Designer Sarees', slug: 'designer-sarees', desc: 'Organza, scalloped & contemporary atelier edits', primary: '#4B2840', accent: '#DFC58C', active: true },
{ id: 'cat-party', name: 'Party Wear Collections', slug: 'party-wear-collections', desc: 'Sequin georgette, cocktail drapes & evening wear', primary: '#1F2A44', accent: '#D4B06A', active: true },
{ id: 'cat-traditional', name: 'Traditional Collections', slug: 'traditional-collections', desc: 'Kasavu, temple borders & auspicious festival edits', primary: '#9A6B2F', accent: '#FAF0DC', active: true },
{ id: 'cat-new', name: 'New Arrivals', slug: 'new-arrivals', desc: 'Freshly woven releases from our master artisans', primary: '#2F4858', accent: '#E6C987', active: true },
{ id: 'cat-offers', name: 'Special Offers', slug: 'special-offers', desc: 'Curated seasonal markdowns up to 35% off', primary: '#6B1F1F', accent: '#F3D27A', active: true }
];
​export const DEFAULT_COUPONS = [
{ id: 'WELCOME10', code: 'WELCOME10', type: 'percent', value: 10, minCart: 0, maxDiscount: 1500, desc: '10% off your first luxury drape', active: true, expiry: '2027-12-31' },
{ id: 'FESTIVE15', code: 'FESTIVE15', type: 'percent', value: 15, minCart: 4999, maxDiscount: 2000, desc: '15% off on orders above ₹4,999 (up to ₹2,000)', active: true, expiry: '2027-12-31' },
{ id: 'SILK500', code: 'SILK500', type: 'flat', value: 500, minCart: 2999, maxDiscount: 500, desc: 'Flat ₹500 off on orders above ₹2,999', active: true, expiry: '2027-12-31' },
{ id: 'FREESHIP', code: 'FREESHIP', type: 'shipping', value: 0, minCart: 0, maxDiscount: 99, desc: 'Complimentary insured shipping on any order', active: true, expiry: '2027-12-31' }
];
​export const HERO_SLIDES = [
{
id: 'hero-1',
eyebrow: 'Bridal Couture 2026',
title: 'The Kanjeevaram & Pattu Edit',
subtitle: 'Heirloom mulberry silk drapes woven with pure dipped-gold zari, crafted for sacred celebrations and timeless grace.',
cta: 'Shop Pattu Sarees',
category: 'Pattu Sarees',
bg1: '#420D17',
bg2: '#6B1C2B',
accent: '#C6A15B',
secondary: '#E8DCCB'
},
{
id: 'hero-2',
eyebrow: 'Handloom Atelier',
title: 'Breezy Cotton & Summer Drapes',
subtitle: 'Discover crisp Chettinad checks, airy Mulmul block prints, and classic Kasavu borders tailored for everyday elegance.',
cta: 'Explore Cotton Sarees',
category: 'Cotton Sarees',
bg1: '#3D2B22',
bg2: '#694A38',
accent: '#E0C080',
secondary: '#F5EFE6'
},
{
id: 'hero-3',
eyebrow: 'Festive Privilege',
title: 'Up to 35% Off Seasonal Offers',
subtitle: 'Use code FESTIVE15 for an extra 15% off orders above ₹4,999, plus complimentary insured delivery above ₹1,999.',
cta: 'View Special Offers',
category: 'Special Offers',
bg1: '#23192D',
bg2: '#5A1421',
accent: '#D9B66B',
secondary: '#FBF7F2'
}
];
​export const FAQS = [
{ q: 'Are your Kanjeevaram and Banarasi sarees pure handloom silk?', a: 'Yes. Every pure silk and pattu saree at Shivani Designer Studio is sourced directly from master weavers in Kanchipuram, Arni, Varanasi, and Mysuru, accompanied by a weave authenticity card.' },
{ q: 'How do I care for zari and pure silk sarees?', a: 'We recommend dry cleaning exclusively for all pure silk, organza, and brocade pieces. Refold your silk sarees every 3–4 months with zari facing inward, and store them in breathable muslin bags away from direct sunlight.' },
{ q: 'What are the delivery charges and timelines?', a: 'Orders above ₹1,999 qualify for complimentary insured shipping across India. Standard orders below ₹1,999 carry a ₹99 delivery fee. Most metro orders arrive within 3–5 business days, and tier-2/3 PIN codes within 5–7 business days.' },
{ q: 'Is online payment secure? Do you store my UPI PIN or card details?', a: 'All online payments are routed through our Razorpay-style encrypted checkout. Shivani Designer Studio never asks for, transmits, or stores your UPI PIN, CVV, or banking passwords. This demo runs in transparent Sandbox Test Mode so you can safely simulate both payment success and failure flows.' },
{ q: 'What is your return and exchange policy?', a: 'Eligible unused items with original studio tags and unstitched blouse pieces intact may be returned or exchanged within 7 days of delivery. You can submit a request directly from My Orders or the Order Tracking page.' },
{ q: 'Can I cancel my order after placing it?', a: 'Yes, orders can be cancelled free of charge before they reach the Shipped stage. Open My Orders or Order Tracking, locate your Order ID, and click Cancel Order.' }
];
​export const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

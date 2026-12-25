import React, { useState, useEffect, useMemo, useCallback, createContext, useContext } from 'react';
import {
  Search, ShoppingBag, Heart, User, Menu, X, ChevronRight, ChevronLeft, ChevronDown,
  Star, Truck, ShieldCheck, RefreshCw, Sparkles, Filter, Check, AlertCircle, MapPin,
  Phone, Mail, Clock, LogOut, Package, CreditCard, Trash2, Plus, Minus, Edit3,
  BarChart3, Users, Tag, Bell, Layers, Settings, ArrowLeft, Printer, Lock, Eye,
  CheckCircle2, XCircle, Info, ExternalLink, MessageCircle, Award, SlidersHorizontal,
  ArrowRight, ShoppingCart, Bookmark, HelpCircle, FileText, Gift
} from 'lucide-react';
import { initializeApp, getApps } from 'firebase/app';
import {
  getAuth,
  signInAnonymously,
  signInWithCustomToken,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile
} from 'firebase/auth';
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  writeBatch
} from 'firebase/firestore';

/* ============================================================================
   1. FIREBASE INITIALIZATION (Safe Fallback to Local Demo Mode)
   ============================================================================ */
const rawConfig = typeof __firebase_config !== 'undefined' ? __firebase_config : '{}';
let firebaseConfig = {};
try {
  firebaseConfig = typeof rawConfig === 'string' ? JSON.parse(rawConfig) : (rawConfig || {});
} catch {
  firebaseConfig = {};
}

// Validate required credentials before invoking Firebase Auth/Firestore
const hasValidFirebaseConfig = Boolean(
  firebaseConfig &&
  typeof firebaseConfig.apiKey === 'string' &&
  firebaseConfig.apiKey.trim().length > 10 &&
  firebaseConfig.projectId
);

let app = null;
let auth = null;
let db = null;

if (hasValidFirebaseConfig) {
  try {
    app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (e) {
    console.warn('Firebase initialization skipped; running in Local Demo Mode:', e.message);
    app = null;
    auth = null;
    db = null;
  }
}

const appId = typeof __app_id !== 'undefined' ? __app_id : 'shivani-designer-studio';

// Strict Firestore Path Helpers — safely return null when db is unavailable
const pubCol = (colName) => (db ? collection(db, 'artifacts', appId, 'public', 'data', colName) : null);
const pubDoc = (colName, id) => (db ? doc(db, 'artifacts', appId, 'public', 'data', colName, id) : null);
const userCol = (uid, colName) => (db && uid ? collection(db, 'artifacts', appId, 'users', uid, colName) : null);
const userDoc = (uid, colName, id) => (db && uid ? doc(db, 'artifacts', appId, 'users', uid, colName, id) : null);

// Safe localStorage persistence helpers for Local Demo Mode
const readLocal = (key, fallback) => {
  try {
    const raw = localStorage.getItem(`sds_${key}`);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const writeLocal = (key, value) => {
  try {
    localStorage.setItem(`sds_${key}`, JSON.stringify(value));
  } catch {
    // Ignore storage quota or restricted sandbox errors
  }
};

/* ============================================================================
   2. CONSTANTS, THEME & FORMATTERS
   ============================================================================ */
// Format numeric amount into Indian Rupee string
const formatINR = (num) => {
  const n = Number(num) || 0;
  return '₹' + n.toLocaleString('en-IN');
};

// Build YYYYMMDD date stamp used in generated Order IDs
const todayCode = () => {
  const d = new Date();
  return `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
};

const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Puducherry', 'Punjab', 'Rajasthan', 'Sikkim',
  'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal'
];

const ORDER_STAGES = [
  'Order Placed',
  'Payment Confirmed',
  'Order Processing',
  'Packed',
  'Shipped',
  'Out for Delivery',
  'Delivered'
];

const DEFAULT_CATEGORIES = [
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

const DEFAULT_COUPONS = [
  { id: 'WELCOME10', code: 'WELCOME10', type: 'percent', value: 10, minCart: 0, maxDiscount: 1500, desc: '10% off your first luxury drape', active: true, expiry: '2027-12-31' },
  { id: 'FESTIVE15', code: 'FESTIVE15', type: 'percent', value: 15, minCart: 4999, maxDiscount: 2000, desc: '15% off on orders above ₹4,999 (up to ₹2,000)', active: true, expiry: '2027-12-31' },
  { id: 'SILK500', code: 'SILK500', type: 'flat', value: 500, minCart: 2999, maxDiscount: 500, desc: 'Flat ₹500 off on orders above ₹2,999', active: true, expiry: '2027-12-31' },
  { id: 'FREESHIP', code: 'FREESHIP', type: 'shipping', value: 0, minCart: 0, maxDiscount: 99, desc: 'Complimentary insured shipping on any order', active: true, expiry: '2027-12-31' }
];

const SEED_PRODUCTS = [
  {
    id: 'sds-p-01', sku: 'SDS-PAT-001',
    name: 'Kanjeevaram Pure Mulberry Bridal Pattu Saree',
    category: 'Pattu Sarees',
    tags: ['bestSeller', 'featured', 'newArrival'],
    description: 'Handwoven in Kanchipuram using three-ply pure mulberry silk and dipped-gold zari. Features classic temple korvai borders and a regal peacock-chakram pallu tailored for bridal muhurthams and heirloom collections.',
    price: 22999, discountPrice: 17499, stock: 12,
    colors: [{ name: 'Royal Maroon', hex: '#5A1421' }, { name: 'Temple Gold', hex: '#B88928' }, { name: 'Sindoor Red', hex: '#8F1D21' }],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    fabric: 'Pure Mulberry Silk',
    specs: { Weave: 'Korvai Kanjeevaram Handloom', 'Zari Type': 'Pure Tested Gold Zari', Length: '5.5 Meters', 'Blouse Piece': '0.8 Meter Unstitched Contrast', 'Wash Care': 'Dry Clean Only', Occasion: 'Bridal / Wedding', Origin: 'Kanchipuram, Tamil Nadu' },
    rating: 4.9, reviewCount: 38
  },
  {
    id: 'sds-p-02', sku: 'SDS-SLK-002',
    name: 'Banarasi Katan Silk Jangla Brocade Saree',
    category: 'Silk Sarees',
    tags: ['bestSeller', 'trending', 'featured'],
    description: 'Opulent Banarasi Katan silk featuring intricate floral jangla brocade woven across the body with antique gold zari threads. Drapes effortlessly with luminous sheen.',
    price: 16500, discountPrice: 12899, stock: 9,
    colors: [{ name: 'Emerald Green', hex: '#144535' }, { name: 'Wine Plum', hex: '#4B1D36' }, { name: 'Deep Maroon', hex: '#5A1421' }],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    fabric: 'Katan Silk',
    specs: { Weave: 'Kadwa Handloom', 'Zari Type': 'Antique Gold Zari', Length: '5.5 Meters', 'Blouse Piece': '0.8 Meter Brocade', 'Wash Care': 'Dry Clean Only', Occasion: 'Reception / Festive', Origin: 'Varanasi, Uttar Pradesh' },
    rating: 4.8, reviewCount: 29
  },
  {
    id: 'sds-p-03', sku: 'SDS-COT-003',
    name: 'Chettinad Handloom Cotton Temple Border Saree',
    category: 'Cotton Sarees',
    tags: ['bestSeller', 'newArrival'],
    description: 'Crisp, breathable 100% pure Chettinad cotton woven with signature bold checks and contrasting temple border stripes. Ideal for warm Tamil Nadu summers and refined daytime wear.',
    price: 3499, discountPrice: 2499, stock: 24,
    colors: [{ name: 'Mustard Ochre', hex: '#B8832E' }, { name: 'Brick Terracotta', hex: '#8F3B2E' }, { name: 'Forest Olive', hex: '#3E563B' }],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    fabric: 'Handloom Cotton',
    specs: { Weave: 'Chettinad Pit Loom', 'Zari Type': 'Thread Border', Length: '5.5 Meters', 'Blouse Piece': '0.8 Meter Running', 'Wash Care': 'Gentle Cold Wash', Occasion: 'Daily / Office / Festive', Origin: 'Karaikudi, Tamil Nadu' },
    rating: 4.7, reviewCount: 44
  },
  {
    id: 'sds-p-04', sku: 'SDS-DES-004',
    name: 'Organza Hand-Painted Floral Designer Saree',
    category: 'Designer Sarees',
    tags: ['newArrival', 'trending', 'featured'],
    description: 'Featherlight pure silk organza adorned with delicate hand-painted botanical blooms and scalloped antique zari edging. A contemporary atelier statement for daytime soirées.',
    price: 9800, discountPrice: 7299, stock: 15,
    colors: [{ name: 'Blush Ivory', hex: '#E8CFC8' }, { name: 'Sage Mist', hex: '#8C9E8C' }, { name: 'Champagne Gold', hex: '#C9B182' }],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    fabric: 'Silk Organza',
    specs: { Weave: 'Plain Organza Weave', 'Zari Type': 'Scalloped Gold Cutwork', Length: '5.5 Meters', 'Blouse Piece': '0.8 Meter Raw Silk', 'Wash Care': 'Dry Clean Only', Occasion: 'Brunch / Cocktail / Wedding', Origin: 'Jaipur Atelier' },
    rating: 4.8, reviewCount: 21
  },
  {
    id: 'sds-p-05', sku: 'SDS-UNS-005',
    name: 'Chanderi Silk Cotton Unstitched Salwar Material',
    category: 'Unstitched Dress Materials',
    tags: ['newArrival', 'bestSeller'],
    description: 'Three-piece unstitched Chanderi silk-cotton suit set featuring fine gold butis on the kurta, pure cotton bottom fabric, and a richly bordered zari dupatta.',
    price: 4999, discountPrice: 3599, stock: 18,
    colors: [{ name: 'Warm Beige', hex: '#C8B092' }, { name: 'Rose Maroon', hex: '#7A2A3B' }, { name: 'Peacock Teal', hex: '#1F5C66' }],
    sizes: ['Unstitched (2.5m Top + 2.5m Bottom + 2.5m Dupatta)'],
    fabric: 'Chanderi Silk Cotton',
    specs: { Weave: 'Chanderi Handloom', 'Zari Type': 'Tissue Gold Buti', Length: '7.5m Total Set', 'Blouse Piece': 'N/A (3-Piece Suit)', 'Wash Care': 'Dry Clean Recommended', Occasion: 'Festive / Family Gatherings', Origin: 'Chanderi, Madhya Pradesh' },
    rating: 4.6, reviewCount: 19
  },
  {
    id: 'sds-p-06', sku: 'SDS-STI-006',
    name: 'Embroidered Silk Anarkali Stitched Festive Set',
    category: 'Stitched Dress Materials',
    tags: ['trending', 'bestSeller'],
    description: 'Tailored floor-length Anarkali set crafted from lustrous chanderi silk with antique zardozi neckline embroidery, paired with tapered pants and an organza scalloped dupatta.',
    price: 8499, discountPrice: 6199, stock: 14,
    colors: [{ name: 'Deep Maroon', hex: '#5A1421' }, { name: 'Antique Ivory', hex: '#DFD2BE' }, { name: 'Midnight Navy', hex: '#1F2A44' }],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    fabric: 'Chanderi Silk',
    specs: { Weave: 'Machine + Hand Embroidery', 'Zari Type': 'Antique Zardozi', Length: 'Anarkali 52 Inches', 'Blouse Piece': 'Fully Stitched 3-Piece', 'Wash Care': 'Dry Clean Only', Occasion: 'Festive / Sangeet', Origin: 'Chennai Studio' },
    rating: 4.9, reviewCount: 31
  },
  {
    id: 'sds-p-07', sku: 'SDS-PRT-007',
    name: 'Midnight Sequin Georgette Party Wear Saree',
    category: 'Party Wear Collections',
    tags: ['trending', 'newArrival'],
    description: 'Fluid pure viscose georgette saree completely embellished with tone-on-tone micro sequins that catch evening light with understated glamour. Comes with a satin blouse piece.',
    price: 7999, discountPrice: 5499, stock: 11,
    colors: [{ name: 'Midnight Blue', hex: '#1C2541' }, { name: 'Champagne Bronze', hex: '#9E7B4F' }, { name: 'Burgundy Wine', hex: '#521426' }],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    fabric: 'Georgette',
    specs: { Weave: 'Fluid Georgette', 'Zari Type': 'Micro Sequin Work', Length: '5.5 Meters', 'Blouse Piece': '0.8 Meter Heavy Satin', 'Wash Care': 'Dry Clean Only', Occasion: 'Cocktail / Reception', Origin: 'Surat Atelier' },
    rating: 4.7, reviewCount: 25
  },
  {
    id: 'sds-p-08', sku: 'SDS-TRD-008',
    name: 'Kerala Kasavu Traditional Gold Border Saree',
    category: 'Traditional Collections',
    tags: ['bestSeller', 'featured'],
    description: 'Timeless unbleached ivory cotton-silk Kasavu saree finished with a gleaming 4-inch antique gold zari border and delicate woven temple motifs along the pallu.',
    price: 4299, discountPrice: 3199, stock: 22,
    colors: [{ name: 'Kasavu Cream', hex: '#F0E4CC' }, { name: 'Ivory Gold', hex: '#E6D6B8' }],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    fabric: 'Cotton Silk',
    specs: { Weave: 'Balaramapuram Handloom', 'Zari Type': 'Classic Kasavu Gold', Length: '5.5 Meters', 'Blouse Piece': '0.8 Meter Gold Bordered', 'Wash Care': 'Gentle Hand Wash', Occasion: 'Pongal / Onam / Pooja', Origin: 'Kerala' },
    rating: 4.9, reviewCount: 52
  },
  {
    id: 'sds-p-09', sku: 'SDS-COT-009',
    name: 'Soft Mul Cotton Hand Block Printed Saree',
    category: 'Cotton Sarees',
    tags: ['newArrival', 'specialOffer'],
    description: 'Cloud-soft mulmul cotton hand-stamped with heritage wooden blocks in natural madder and indigo dyes. Designed for effortless all-day grace.',
    price: 2999, discountPrice: 1899, stock: 30,
    colors: [{ name: 'Indigo Slate', hex: '#2D4059' }, { name: 'Madder Rose', hex: '#9B4146' }, { name: 'Sand Beige', hex: '#C7B299' }],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    fabric: 'Mulmul Cotton',
    specs: { Weave: 'Fine Mulmul', 'Zari Type': 'Block Printed Border', Length: '5.5 Meters', 'Blouse Piece': '0.8 Meter Contrast', 'Wash Care': 'Cold Wash Separately', Occasion: 'Casual / Summer Workwear', Origin: 'Bagru, Rajasthan' },
    rating: 4.6, reviewCount: 33
  },
  {
    id: 'sds-p-10', sku: 'SDS-PAT-010',
    name: 'Bridal Maroon Zari Work Temple Pattu Saree',
    category: 'Pattu Sarees',
    tags: ['featured', 'specialOffer'],
    description: 'Signature Shivani Designer Studio bridal edition featuring deep sindoor-maroon pure silk interwoven with dense diamond zari checks and a grand bridal pallu.',
    price: 28999, discountPrice: 19999, stock: 4,
    colors: [{ name: 'Bridal Maroon', hex: '#4A0E1B' }, { name: 'Crimson Red', hex: '#7D141D' }],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    fabric: 'Pure Mulberry Silk',
    specs: { Weave: 'Heavy Bridal Kanjeevaram', 'Zari Type': '2G Gold-Dipped Zari', Length: '5.5 Meters', 'Blouse Piece': '0.8 Meter Heavy Zari', 'Wash Care': 'Dry Clean Only', Occasion: 'Wedding / Muhurtham', Origin: 'Kanchipuram, Tamil Nadu' },
    rating: 5.0, reviewCount: 16
  },
  {
    id: 'sds-p-11', sku: 'SDS-SLK-011',
    name: 'Mysore Crepe Silk Minimalist Gold Border Saree',
    category: 'Silk Sarees',
    tags: ['specialOffer', 'bestSeller'],
    description: 'Supple, wrinkle-resistant Mysore crepe silk with a clean satin finish and sleek woven gold border. A refined choice for modern connoisseurs.',
    price: 11999, discountPrice: 8299, stock: 10,
    colors: [{ name: 'Saffron Bronze', hex: '#A66321' }, { name: 'Deep Teal', hex: '#144D53' }, { name: 'Berry Maroon', hex: '#631D35' }],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    fabric: 'Mysore Crepe Silk',
    specs: { Weave: 'Crepe Silk Powerloom', 'Zari Type': 'Minimal Gold Zari', Length: '5.5 Meters', 'Blouse Piece': '0.8 Meter Matching', 'Wash Care': 'Dry Clean Only', Occasion: 'Formal / Festive', Origin: 'Mysuru, Karnataka' },
    rating: 4.8, reviewCount: 22
  },
  {
    id: 'sds-p-12', sku: 'SDS-DES-012',
    name: 'Tissue Zari Pearl Embellished Designer Saree',
    category: 'Designer Sarees',
    tags: ['trending', 'featured'],
    description: 'Luminous liquid-gold tissue drape edged with hand-sewn freshwater pearl accents along the border and pallu. Pure couture minimalism.',
    price: 14500, discountPrice: 10999, stock: 7,
    colors: [{ name: 'Antique Gold', hex: '#C6A15B' }, { name: 'Rose Gold', hex: '#B88B7D' }],
    sizes: ['Free Size (5.5m + 0.8m Blouse)'],
    fabric: 'Tissue Silk',
    specs: { Weave: 'Metallic Tissue', 'Zari Type': 'Pure Tissue + Pearl Handwork', Length: '5.5 Meters', 'Blouse Piece': '0.8 Meter Silk Brocade', 'Wash Care': 'Dry Clean Only', Occasion: 'Reception / Gala', Origin: 'Shivani Atelier' },
    rating: 4.9, reviewCount: 14
  },
  {
    id: 'sds-p-13', sku: 'SDS-UNS-013',
    name: 'Maheshwari Handloom Unstitched Dress Material',
    category: 'Unstitched Dress Materials',
    tags: ['specialOffer', 'traditional'],
    description: 'Graceful Maheshwari cotton-silk dress material featuring reversible zari borders and an airy sheer dupatta woven with fine gold stripes.',
    price: 4599, discountPrice: 2999, stock: 16,
    colors: [{ name: 'Plum Wine', hex: '#5D2A42' }, { name: 'Cinnamon Tan', hex: '#8F5D40' }],
    sizes: ['Unstitched (2.5m Top + 2.5m Bottom + 2.5m Dupatta)'],
    fabric: 'Maheshwari Silk Cotton',
    specs: { Weave: 'Maheshwari Handloom', 'Zari Type': 'Reversible Border', Length: '7.5m Total Set', 'Blouse Piece': 'N/A (3-Piece Suit)', 'Wash Care': 'Dry Clean Only', Occasion: 'Office / Festive', Origin: 'Maheshwar, MP' },
    rating: 4.7, reviewCount: 11
  },
  {
    id: 'sds-p-14', sku: 'SDS-STI-014',
    name: 'Zari Brocade Straight Kurta & Sharara Set',
    category: 'Stitched Dress Materials',
    tags: ['newArrival', 'specialOffer'],
    description: 'Festive ready-to-wear woven silk kurta paired with flared gota-trimmed sharara pants and a contrasting organza dupatta.',
    price: 7499, discountPrice: 4999, stock: 8,
    colors: [{ name: 'Emerald Jade', hex: '#1B5E4A' }, { name: 'Festive Maroon', hex: '#68192A' }],
    sizes: ['S', 'M', 'L', 'XL'],
    fabric: 'Banarasi Brocade',
    specs: { Weave: 'Woven Brocade', 'Zari Type': 'Gota Patti Trim', Length: 'Kurta 44 Inches', 'Blouse Piece': 'Fully Stitched 3-Piece', 'Wash Care': 'Dry Clean Only', Occasion: 'Mehendi / Diwali', Origin: 'Chennai Studio' },
    rating: 4.8, reviewCount: 17
  },
  {
    id: 'sds-p-15', sku: 'SDS-PRT-015',
    name: 'Satin Silk Draped Evening Party Saree',
    category: 'Party Wear Collections',
    tags: ['specialOffer', 'bestSeller'],
    description: 'Liquid-drape silk satin saree with a sleek tonal piped border and paired crystal-buttoned raw silk blouse piece.',
    price: 6999, discountPrice: 4599, stock: 19,
    colors: [{ name: 'Rust Copper', hex: '#9E472A' }, { name: 'Espresso Noir', hex: '#3B2825' }, { name: 'Champagne'

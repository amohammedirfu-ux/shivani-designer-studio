import React, { useState } from 'react';
import { CheckCircle2, XCircle, Printer, ShieldCheck } from 'lucide-react';
import { INDIAN_STATES, formatINR, useApp } from './core';
​export const CheckoutPage = () => {
const { cart, cartSummary, addresses, addAddress, placeOrder, navigate, showToast, appliedCoupon } = useApp();
const [step, setStep] = useState(1);
const [selAddrId, setSelAddrId] = useState(addresses[0]?.id || '');
const [newAddr, setNewAddr] = useState({
fullName: '', mobile: '', house: '', area: '', district: '', state: 'Tamil Nadu', pin: '', instructions: ''
});
const [showNewForm, setShowNewForm] = useState(addresses.length === 0);
const [payMethod, setPayMethod] = useState('upi');
const [upiId, setUpiId] = useState('');
const [bank, setBank] = useState('HDFC Bank');
const [gatewayModal, setGatewayModal] = useState(false);
const [processing, setProcessing] = useState(false);
const [confirmedOrder, setConfirmedOrder] = useState(null);
​if (cart.length === 0 && !confirmedOrder) {
return (
<div className="max-w-xl mx-auto px-4 py-20 text-center">
<h2 className="font-serif text-3xl font-bold text-[#420D17]">No items to checkout</h2>
<button onClick={() => navigate('catalog')} className="mt-4 px-6 py-2.5 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase">Shop Now</button>
</div>
);
}
​if (confirmedOrder) {
return (
<div className="max-w-3xl mx-auto px-4 py-12">
<div className="bg-white rounded-3xl border border-[#C6A15B]/60 p-8 shadow-xl text-center">
<div className={'w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-4 ' + (confirmedOrder.paymentStatus === 'Paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800')}>
{confirmedOrder.paymentStatus === 'Paid' ? <CheckCircle2 className="w-9 h-9" /> : <XCircle className="w-9 h-9" />}
</div>
<h1 className="font-serif text-3xl font-bold text-[#420D17]">
{confirmedOrder.paymentStatus === 'Paid' ? 'Order Confirmed!' : 'Payment Failed — Order Pending'}
</h1>
<p className="text-sm text-[#7D6C63] mt-2">
Order ID: <strong className="text-[#420D17]">{confirmedOrder.orderId}</strong> • Payment Ref: <strong>{confirmedOrder.transactionId}</strong>
</p>
<div className="mt-6 text-left bg-[#FBF7F2] rounded-2xl p-5 border border-[#E8DCCB] space-y-2 text-sm">
<div className="flex justify-between"><span>Payment Status</span><strong className={confirmedOrder.paymentStatus === 'Paid' ? 'text-emerald-800' : 'text-red-700'}>{confirmedOrder.paymentStatus}</strong></div>
<div className="flex justify-between"><span>Order Status</span><strong>{confirmedOrder.status}</strong></div>
<div className="flex justify-between"><span>Total Amount</span><strong>{formatINR(confirmedOrder.total)}</strong></div>
<div className="flex justify-between"><span>Estimated Delivery</span><strong>{confirmedOrder.estDelivery}</strong></div>
</div>
<div className="flex flex-wrap justify-center gap-3 mt-6">
<button onClick={() => window.print()} className="px-5 py-2.5 rounded-xl border border-[#5A1421] text-[#5A1421] text-xs font-bold uppercase inline-flex items-center gap-1.5">
<Printer className="w-4 h-4" /> Print Invoice
</button>
<button onClick={() => navigate('tracking', confirmedOrder.orderId)} className="px-6 py-2.5 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase">
Track Order
</button>
</div>
</div>
</div>
);
}
​const handleSaveAddr = async (e) => {
e.preventDefault();
if (!newAddr.fullName || !/^[6-9]\d{9}/.test(newAddr.mobile) \vert{}\vert{} !/^[1-9]\d{5}/.test(newAddr.pin) || !newAddr.house) {
return showToast('Please enter valid full name, 10-digit Indian mobile, address & 6-digit PIN.', 'warning');
}
const saved = await addAddress(newAddr);
if (saved) {
setSelAddrId(saved.id);
setShowNewForm(false);
}
};
​const activeAddress = addresses.find((a) => a.id === selAddrId) || (newAddr.fullName ? newAddr : null);
​const executePayment = async (simulateSuccess) => {
setProcessing(true);
await new Promise((r) => setTimeout(r, 900));
const order = await placeOrder({
address: activeAddress,
paymentMethod: payMethod.toUpperCase(),
paymentSuccess: simulateSuccess,
couponCode: appliedCoupon?.code || null
});
setProcessing(false);
setGatewayModal(false);
if (order) setConfirmedOrder(order);
};
​return (
<div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
<h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#420D17] mb-6">Secure Checkout</h1>
<div className="grid lg:grid-cols-12 gap-8">
<div className="lg:col-span-8 space-y-6">
<div className="flex items-center gap-3 text-xs font-bold uppercase tracking-wider flex-wrap">
{['1. Address', '2. Review', '3. Payment'].map((lbl, idx) => (
<button
key={lbl}
onClick={() => idx + 1 <= step && setStep(idx + 1)}
className={'px-3 py-1.5 rounded-full ' + (step === idx + 1 ? 'bg-[#5A1421] text-white' : step > idx + 1 ? 'bg-[#C6A15B]/30 text-[#420D17]' : 'bg-[#E8DCCB]/50 text-[#7D6C63]')}
>
{lbl}
</button>
))}
</div>
​{step === 1 && (
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-6 space-y-4">
<h2 className="font-serif text-2xl font-bold text-[#420D17]">Delivery Address</h2>
{addresses.map((a) => (
<label key={a.id} className={'block p-4 rounded-xl border cursor-pointer ' + (selAddrId === a.id ? 'border-[#5A1421] bg-[#FBF7F2]' : 'border-[#E8DCCB]')}>
<div className="flex items-start gap-3">
<input type="radio" checked={selAddrId === a.id} onChange={() => setSelAddrId(a.id)} className="mt-1 accent-[#5A1421]" />
<div className="text-sm">
<div className="font-bold text-[#420D17]">{a.fullName} • +91 {a.mobile}</div>
<div className="text-[#7D6C63]">{a.house}, {a.area}, {a.district}, {a.state} - {a.pin}</div>
</div>
</div>
</label>
))}
<button onClick={() => setShowNewForm((v) => !v)} className="text-xs font-bold text-[#5A1421] underline">
{showNewForm ? 'Hide Address Form' : '+ Add New Delivery Address'}
</button>
{showNewForm && (
<form onSubmit={handleSaveAddr} className="grid sm:grid-cols-2 gap-3 pt-2">
<input required placeholder="Full Name" value={newAddr.fullName} onChange={(e) => setNewAddr({ ...newAddr, fullName: e.target.value })} className="px-3 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<input required placeholder="10-digit Mobile (+91)" value={newAddr.mobile} onChange={(e) => setNewAddr({ ...newAddr, mobile: e.target.value.replace(/\D/g, '').slice(0, 10) })} className="px-3 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<input required placeholder="House No. & Street" value={newAddr.house} onChange={(e) => setNewAddr({ ...newAddr, house: e.target.value })} className="sm:col-span-2 px-3 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<input required placeholder="Area & City" value={newAddr.area} onChange={(e) => setNewAddr({ ...newAddr, area: e.target.value })} className="px-3 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<input required placeholder="District" value={newAddr.district} onChange={(e) => setNewAddr({ ...newAddr, district: e.target.value })} className="px-3 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<select value={newAddr.state} onChange={(e) => setNewAddr({ ...newAddr, state: e.target.value })} className="px-3 py-2.5 rounded-xl border border-[#D8C5AD] text-sm bg-white">
{INDIAN_STATES.map((s) => <option key={s}>{s}</option>)}
</select>
<input required placeholder="6-digit PIN Code" value={newAddr.pin} onChange={(e) => setNewAddr({ ...newAddr, pin: e.target.value.replace(/\D/g, '').slice(0, 6) })} className="px-3 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<input placeholder="Delivery Instructions (Optional)" value={newAddr.instructions} onChange={(e) => setNewAddr({ ...newAddr, instructions: e.target.value })} className="sm:col-span-2 px-3 py-2.5 rounded-xl border border-[#D8C5AD] text-sm" />
<button className="sm:col-span-2 py-2.5 rounded-xl bg-[#420D17] text-white text-xs font-bold uppercase">Save & Use Address</button>
</form>
)}
<div className="pt-2">
<button
onClick={() => {
if (!activeAddress?.fullName) return showToast('Please select or save a delivery address.', 'warning');
setStep(2);
}}
className="px-6 py-3 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase"
>
Continue to Review
</button>
</div>
</div>
)}
​{step === 2 && (
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-6 space-y-4">
<h2 className="font-serif text-2xl font-bold text-[#420D17]">Review Order</h2>
<div className="text-xs bg-[#FBF7F2] rounded-xl p-3 border border-[#E8DCCB]">
<strong>Delivering to:</strong> {activeAddress?.fullName} (+91 {activeAddress?.mobile}) — {activeAddress?.house}, {activeAddress?.area}, {activeAddress?.district}, {activeAddress?.state} - {activeAddress?.pin}
</div>
{cart.map((item) => (
<div key={item.key} className="flex items-center justify-between text-sm border-b border-[#F5EFE6] pb-3">
<div>
<div className="font-semibold">{item.name}</div>
<div className="text-xs text-[#7D6C63]">Qty {item.qty} • {item.color?.name} • {item.size}</div>
</div>
<div className="font-bold text-[#5A1421]">{formatINR(item.discountPrice * item.qty)}</div>
</div>
))}
<button onClick={() => setStep(3)} className="px-6 py-3 rounded-xl bg-[#5A1421] text-white text-xs font-bold uppercase">
Proceed to Payment
</button>
</div>
)}
​{step === 3 && (
<div className="bg-white rounded-2xl border border-[#E8DCCB] p-6 space-y-4">
<h2 className="font-serif text-2xl font-bold text-[#420D17]">Select Payment Method</h2>
<div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-900 flex items-start gap-2">
<ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" />
<span><strong>Razorpay Test / Sandbox Mode:</strong> Simulates payment authorization, transaction reference generation, and verification without charging real money. We never ask for or store UPI PINs or card CVVs.</span>
</div>
<div className="grid sm:grid-cols-2 gap-3">
{[
{ id: 'upi', label: 'Google Pay / UPI', sub: 'Instant VPA payment' },
{ id: 'phonepe', label: 'PhonePe / Paytm', sub: 'Mobile wallet & UPI' },
{ id: 'card', label: 'Debit / Credit Card', sub: 'Visa, Mastercard, RuPay' },
{ id: 'netbanking', label: 'Net Banking', sub: 'All major Indian banks' }
].map((m) => (
<button
key={m.id}
onClick={() => setPayMethod(m.id)}
className={'p-4 rounded-xl border text-left ' + (payMethod === m.id ? 'border-[#5A1421] bg-[#FBF7F2] ring-1 ring-[#C6A15B]' : 'border-[#E8DCCB]')}
>
<div className="font-bold text-sm text-[#420D17]">{m.label}</div>
<div className="text-[11px] text-[#7D6C63]">{m.sub}</div>
</button>
))}
</div>
{payMethod === 'upi' && (
<input
value={upiId}
onChange={(e) => setUpiId(e.target.value)}
placeholder="Enter UPI ID (e.g. name@okaxis)"
className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8C5AD] text-sm"
/>
)}
{payMethod === 'netbanking' && (
<select value={bank} onChange={(e) => setBank(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-[#D8C5AD] text-sm bg-white">
{['HDFC Bank', 'ICICI Bank', 'State Bank of India', 'Axis Bank', 'Kotak Mahindra Bank'].map((b) => <option key={b}>{b}</option>)}
</select>
)}
<button
onClick={() => setGatewayModal(true)}
className="w-full py-3.5 rounded-xl bg-[#5A1421] hover:bg-[#420D17] text-white text-xs font-bold uppercase tracking-wider shadow-lg"
>
Pay {formatINR(cartSummary.grandTotal)} via Razorpay Sandbox
</button>
</div>
)}
</div>
​<div className="lg:col-span-4 bg-white rounded-2xl border border-[#E8DCCB] p-5 h-fit space-y-3 text-sm">
<h3 className="font-serif text-xl font-bold text-[#420D17] border-b border-[#F5EFE6] pb-2">Price Details</h3>
<div className="flex justify-between"><span>Items ({cart.length})</span><span>{formatINR(cartSummary.subtotal)}</span></div>
{cartSummary.couponDiscount > 0 && <div className="flex justify-between text-emerald-800"><span>Coupon Discount</span><span>-{formatINR(cartSummary.couponDiscount)}</span></div>}
<div className="flex justify-between"><span>Delivery</span><span>{cartSummary.delivery === 0 ? 'FREE' : formatINR(cartSummary.delivery)}</span></div>
<div className="border-t border-[#E8DCCB] pt-3 flex justify-between text-base font-bold text-[#420D17]">
<span>Total Payable</span><span>{formatINR(cartSummary.grandTotal)}</span>
</div>
</div>
</div>
​{gatewayModal && (
<div className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
<div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl border border-[#C6A15B]/50">
<div className="bg-[#420D17] text-white p-5 flex items-center justify-between">
<div>
<div className="text-[10px] uppercase tracking-[0.2em] text-[#E5C158]">Razorpay Sandbox Gateway</div>
<div className="font-serif text-xl font-bold">SHIVANI DESIGNER STUDIO</div>
</div>
<div className="text-lg font-bold text-[#E5C158]">{formatINR(cartSummary.grandTotal)}</div>
</div>
<div className="p-6 space-y-4 text-sm">
<p className="text-[#7D6C63]">Choose a sandbox outcome to verify both paid confirmation and failed-order protection:</p>
<button
disabled={processing}
onClick={() => executePayment(true)}
className="w-full py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs uppercase tracking-wider disabled:opacity-50"
>
{processing ? 'Verifying with Gateway...' : 'Simulate Payment Success'}
</button>
<button
disabled={processing}
onClick={() => executePayment(false)}
className="w-full py-3 rounded-xl bg-red-700 hover:bg-red-800 text-white font-bold text-xs uppercase tracking-wider disabled:opacity-50"
>
Simulate Payment Failure
</button>
<button onClick={() => setGatewayModal(false)} className="w-full py-2 text-xs text-[#7D6C63] hover:underline">
Cancel
</button>
</div>
</div>
</div>
)}
</div>
);
};

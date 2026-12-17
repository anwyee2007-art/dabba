import React, { useState } from 'react';
import { CheckCircle2, Minus, Plus, Tag, Trash2 } from 'lucide-react';
import { DishVisual } from '../components/DishVisual';
import { useDabba } from '../context/DabbaContext';

export function CartPage() {
  const {
    cart,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    navigate,
    user,
    showToast,
  } = useDabba();

  const [deliveryDate, setDeliveryDate] = useState<string>(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState<'Lunch (12:00 – 1:15 PM)' | 'Dinner (7:30 – 8:45 PM)'>(
    'Lunch (12:00 – 1:15 PM)',
  );
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.savedAddress || '');
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(
    null,
  );
  const [orderReceipt, setOrderReceipt] = useState<{
    orderId: string;
    total: number;
    slot: string;
    date: string;
  } | null>(null);

  const deliveryFee = cartSubtotal >= 250 || cartSubtotal === 0 ? 0 : 25;
  const discountAmount = appliedCoupon ? appliedCoupon.discount : 0;
  const finalTotal = Math.max(0, cartSubtotal + deliveryFee - discountAmount);

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    if (code === 'GHARKA10') {
      const disc = Math.round(cartSubtotal * 0.1);
      setAppliedCoupon({ code, discount: disc });
      showToast('Applied GHARKA10 (10% off)');
    } else if (code === 'FIRSTDABBA') {
      const disc = Math.min(cartSubtotal, 50);
      setAppliedCoupon({ code, discount: disc });
      showToast('Applied FIRSTDABBA (₹50 off)');
    } else {
      showToast('Try coupon code GHARKA10 or FIRSTDABBA');
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const orderId = `DB-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderReceipt({
      orderId,
      total: finalTotal,
      slot: timeSlot,
      date: deliveryDate,
    });
    clearCart();
    setAppliedCoupon(null);
    showToast(`Order ${orderId} confirmed!`);
  };

  if (orderReceipt) {
    return (
      <div className="bg-[#FAF6EE] min-h-screen py-20 px-6 animate-page-enter">
        <div className="max-w-xl mx-auto bg-white rounded-3xl border border-[#1F1A16]/10 p-8 sm:p-10 text-center shadow-sm">
          <CheckCircle2 className="w-12 h-12 text-[#2D5A36] mx-auto" />
          <p className="mt-4 font-mono text-xs uppercase tracking-wider text-[#A62B21]">
            Order {orderReceipt.orderId} Confirmed
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#1F1A16]">
            Your steel dabba is scheduled!
          </h1>
          <p className="mt-3 text-sm text-[#5C5147] leading-relaxed">
            Our kitchen will prepare your fresh homemade meal for{' '}
            <span className="font-semibold text-[#1F1A16]">{orderReceipt.date}</span> during{' '}
            <span className="font-semibold text-[#1F1A16]">{orderReceipt.slot}</span>.
          </p>
          <div className="mt-6 py-4 px-5 rounded-2xl bg-[#FAF6EE] border border-[#1F1A16]/10 flex items-center justify-between text-sm">
            <span className="text-[#5C5147]">Total Paid / Payable on Delivery</span>
            <span className="font-mono tabular-nums text-lg font-bold text-[#1F1A16]">
              &#8377;{orderReceipt.total}
            </span>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              onClick={() => {
                setOrderReceipt(null);
                navigate('home');
              }}
              className="px-6 py-3 rounded-xl bg-[#A62B21] text-[#FAF6EE] text-sm font-semibold cursor-pointer"
            >
              Back to Home
            </button>
            <button
              onClick={() => {
                setOrderReceipt(null);
                navigate('menu');
              }}
              className="px-6 py-3 rounded-xl bg-[#F1EADF] text-[#1F1A16] text-sm font-semibold cursor-pointer"
            >
              Browse Menu
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF6EE] min-h-screen py-14 px-6 animate-page-enter">
      <div className="max-w-7xl mx-auto">
        <div className="pb-8 border-b border-[#1F1A16]/10">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#A62B21]">
            Tiffin Basket &amp; Delivery
          </p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold text-[#1F1A16]">
            Your Cart &amp; Checkout
          </h1>
        </div>

        {cart.length === 0 ? (
          <div className="mt-12 p-12 rounded-3xl bg-white border border-[#1F1A16]/10 text-center max-w-2xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-[#1F1A16]">
              Your tiffin basket is empty
            </h2>
            <p className="mt-2 text-sm text-[#5C5147]">
              Explore today&apos;s freshly cooked regional dishes or pick a daily, weekly, or monthly tiffin subscription.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => navigate('menu')}
                className="px-5 py-2.5 rounded-xl bg-[#A62B21] text-[#FAF6EE] text-sm font-semibold cursor-pointer"
              >
                Explore Menu
              </button>
              <button
                onClick={() => navigate('plans')}
                className="px-5 py-2.5 rounded-xl bg-[#F1EADF] text-[#1F1A16] text-sm font-semibold cursor-pointer"
              >
                Subscription Plans
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handlePlaceOrder}
            className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Left: Cart Items & Delivery Form */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-white rounded-2xl border border-[#1F1A16]/10 divide-y divide-[#1F1A16]/10">
                {cart.map((item) => (
                  <div key={item.id} className="p-5 flex items-center gap-4">
                    <div className="w-20 h-16 rounded-xl overflow-hidden bg-[#F1EADF] shrink-0">
                      <DishVisual
                        name={item.name}
                        image={item.image}
                        illustrationVariant={item.illustrationVariant}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-display text-base font-bold text-[#1F1A16] truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-[#5C5147] truncate">{item.subtitle}</p>
                      <p className="mt-1 font-mono tabular-nums text-sm font-semibold text-[#A62B21]">
                        &#8377;{item.unitPrice * item.quantity}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 bg-[#FAF6EE] border border-[#1F1A16]/10 rounded-xl p-1">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="p-1.5 rounded-lg hover:bg-white cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-6 text-center font-mono tabular-nums text-xs font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="p-1.5 rounded-lg hover:bg-white cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="p-2 rounded-lg text-[#5C5147] hover:text-[#A62B21] hover:bg-[#FAF6EE] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Delivery Details */}
              <div className="bg-white rounded-2xl border border-[#1F1A16]/10 p-6 space-y-4">
                <h2 className="font-display text-xl font-bold text-[#1F1A16]">
                  Delivery Date, Slot &amp; Address
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#5C5147] mb-1">
                      Delivery Date
                    </label>
                    <input
                      type="date"
                      required
                      value={deliveryDate}
                      onChange={(e) => setDeliveryDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#5C5147] mb-1">
                      Time Slot
                    </label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value as typeof timeSlot)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
                    >
                      <option value="Lunch (12:00 – 1:15 PM)">Lunch (12:00 – 1:15 PM)</option>
                      <option value="Dinner (7:30 – 8:45 PM)">Dinner (7:30 – 8:45 PM)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#5C5147] mb-1">
                      Recipient Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Full name"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#5C5147] mb-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98200 00000"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#5C5147] mb-1">
                    Complete Delivery Address
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Flat/Hostel/Office floor, Building, Street, Pincode"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF6EE] border border-[#1F1A16]/15 text-sm focus:outline-none focus:border-[#A62B21]"
                  />
                </div>
              </div>
            </div>

            {/* Right: Order Summary & Coupon */}
            <aside className="lg:col-span-5 bg-[#F1EADF] rounded-2xl border border-[#1F1A16]/12 p-6 sm:p-8 lg:sticky lg:top-24">
              <h2 className="font-display text-2xl font-bold text-[#1F1A16]">
                Order Summary
              </h2>

              <div className="mt-5">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-[#5C5147] mb-1.5">
                  <Tag className="w-3.5 h-3.5 text-[#A62B21]" />
                  Apply Coupon (try GHARKA10 or FIRSTDABBA)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Coupon code"
                    className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#1F1A16]/15 text-sm uppercase font-mono focus:outline-none focus:border-[#A62B21]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 rounded-xl bg-[#1F1A16] text-[#FAF6EE] text-xs font-semibold cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </div>

              <dl className="mt-6 space-y-3 text-sm border-y border-[#1F1A16]/12 py-5">
                <div className="flex justify-between">
                  <dt className="text-[#5C5147]">Meal Subtotal</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#1F1A16]">
                    &#8377;{cartSubtotal}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5C5147]">Thermal Tiffin Delivery</dt>
                  <dd className="font-mono tabular-nums font-semibold text-[#2D5A36]">
                    {deliveryFee === 0 ? 'Free' : `₹${deliveryFee}`}
                  </dd>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-[#2D5A36]">
                    <dt>Coupon ({appliedCoupon.code})</dt>
                    <dd className="font-mono tabular-nums font-semibold">
                      -&#8377;{appliedCoupon.discount}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="mt-5 flex items-baseline justify-between">
                <span className="text-base font-bold text-[#1F1A16]">Final Total</span>
                <span className="font-mono tabular-nums text-3xl font-bold text-[#1F1A16]">
                  &#8377;{finalTotal}
                </span>
              </div>

              <button
                type="submit"
                className="mt-6 w-full py-3.5 px-5 rounded-xl bg-[#A62B21] text-[#FAF6EE] text-sm font-semibold hover:bg-[#8D231A] transition-colors cursor-pointer"
              >
                Place Tiffin Order · &#8377;{finalTotal}
              </button>

              <p className="mt-3 text-xs text-center text-[#5C5147]">
                UPI / Cards / Cash on Delivery supported at doorstep
              </p>
            </aside>
          </form>
        )}
      </div>
    </div>
  );
}

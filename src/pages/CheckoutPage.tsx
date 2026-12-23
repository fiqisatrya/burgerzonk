  import React, { useState } from 'react';
import { CartItem, MenuItem, PageRoute } from '../types';

interface CheckoutPageProps {
  cart: CartItem[];
  onNavigate: (route: PageRoute) => void;
  onUpdateCartItemQty: (id: string, delta: number) => void;
  onRemoveCartItem: (id: string) => void;
  onClearCart: () => void;
  onAddToCart: (item: MenuItem, customPrice?: number, customSummary?: string) => void;
  onPlaceOrder: (orderDetails: {
    items: CartItem[];
    totalPrice: number;
    paymentMethod: string;
    address: string;
  }) => void;
  onShowToast: (message: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cart,
  onNavigate,
  onUpdateCartItemQty,
  onRemoveCartItem,
  onClearCart,
  onAddToCart,
  onPlaceOrder,
  onShowToast,
}) => {
  const [kitchenNotes, setKitchenNotes] = useState('');
  const [deliveryTiming, setDeliveryTiming] = useState<'asap' | 'scheduled'>('asap');
  const [isContactless, setIsContactless] = useState(true);
  const [selectedPayment, setSelectedPayment] = useState<string>('QRIS Instant Pay');
  const [promoCode, setPromoCode] = useState('ZONKFIRST10');
  const [promoApplied, setPromoApplied] = useState(true);
  const [currentAddress, setCurrentAddress] = useState(
    'Jl. Senopati No. 42, Tower B, Unit 1402, Kebayoran Baru, Jakarta Selatan, 12190'
  );
  const [isChangingPin, setIsChangingPin] = useState(false);

  // Financial calculations
  const totalItemCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const subtotal = cart.reduce((acc, curr) => acc + curr.totalPrice * curr.quantity, 0);
  const ecoPackaging = subtotal > 0 ? 3000 : 0;

  // 10% voucher discount if applied
  const voucherDiscount = promoApplied && subtotal > 0 ? Math.round(subtotal * 0.1) : 0;
  // 10% tax on net
  const tax = subtotal > 0 ? Math.round((subtotal - voucherDiscount) * 0.1) : 0;
  const standardDelivery = 0; // free delivery promotion
  const totalOrderPrice = subtotal - voucherDiscount + ecoPackaging + tax + standardDelivery;

  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'ZONKFIRST10' || promoCode.trim().toUpperCase() === 'MIDNIGHT20') {
      setPromoApplied(true);
      onShowToast(`Promo code ${promoCode.toUpperCase()} applied successfully!`);
    } else {
      onShowToast('Invalid secret pass code. Try ZONKFIRST10');
    }
  };

  const handleAddDip = (dipName: string, dipPrice: number, imageUrl: string) => {
    const dipItem: MenuItem = {
      id: `dip-${Date.now()}`,
      name: dipName,
      category: 'dips',
      price: dipPrice,
      description: 'House-made dipping sauce',
      imageUrl,
      calories: 120,
      rating: 5,
      reviewCount: 300,
      heatLevel: 'mild',
      isHalal: true,
      isCheeseHeavy: false,
      ingredients: ['House Recipe'],
    };
    onAddToCart(dipItem, dipPrice, 'Extra Sauce Dip');
    onShowToast(`Added 1x ${dipName} (+Rp 9k)`);
  };

  const handleCheckoutSubmit = () => {
    if (cart.length === 0) {
      onShowToast('Your bag is empty! Please pick a smash burger first.');
      onNavigate('menu-and-order');
      return;
    }
    onPlaceOrder({
      items: cart,
      totalPrice: totalOrderPrice,
      paymentMethod: selectedPayment,
      address: currentAddress,
    });
  };

  return (
    <div className="checkout-page w-full bg-surface min-h-screen text-on-surface">
      <div className="relative w-full max-w-[1280px] mx-auto px-margin py-space-lg">
        {/* Subtle Ambient Glow Orbs */}
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-primary-container/10 rounded-full blur-[120px] pointer-events-none -z-10"></div>
        <div className="absolute top-80 right-10 w-80 h-80 bg-secondary/10 rounded-full blur-[100px] pointer-events-none -z-10"></div>

        {/* Stepper / Breadcrumb Progress Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-sm mb-space-lg">
          <div className="flex items-center gap-space-sm">
            <button
              onClick={() => onNavigate('menu-and-order')}
              className="w-9 h-9 rounded-full bg-surface-container-high hover:bg-surface-container-highest flex items-center justify-center text-on-surface transition-colors shadow-sm"
            >
              <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            </button>
            <div className="flex flex-col">
              <div className="flex items-center gap-space-xs">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                  Step 2 of 2
                </span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-secondary"></span>
                <span className="font-label-sm text-label-sm text-outline">Express Checkout</span>
              </div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight font-extrabold">
                Review &amp; Sizzle Order
              </h1>
            </div>
          </div>

          {/* Live Guarantee Badge */}
          <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-low shadow-sm border border-surface-container-highest">
            <span
              className="material-symbols-outlined text-secondary text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              local_fire_department
            </span>
            <span className="font-label-sm text-label-sm text-on-surface font-medium">
              Hot Flat-Top Guarantee: Under 30 mins or free shake
            </span>
          </div>
        </div>

        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
          {/* LEFT COLUMN: Order Items, Add-ons, Delivery & Payment (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col gap-space-lg">
            {/* 1. Order Items Section */}
            <div className="rounded-xl bg-surface-container p-space-lg shadow-md flex flex-col gap-space-md border border-surface-container-highest/60">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-space-xs">
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">Bag Items</span>
                  <span className="px-space-xs py-0.5 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm font-bold">
                    {totalItemCount} {totalItemCount === 1 ? 'item' : 'items'}
                  </span>
                </div>
                {cart.length > 0 && (
                  <button
                    onClick={onClearCart}
                    className="font-label-sm text-label-sm text-outline hover:text-primary transition-colors flex items-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">clear_all</span>
                    <span>Clear Cart</span>
                  </button>
                )}
              </div>

              {/* Items Stack */}
              {cart.length === 0 ? (
                <div className="p-8 text-center bg-surface-container-low rounded-xl flex flex-col items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-[36px] text-outline">lunch_dining</span>
                  <p className="font-body-md text-on-surface">No burgers in your cart yet.</p>
                  <button
                    onClick={() => onNavigate('menu-and-order')}
                    className="mt-2 px-space-md py-2 rounded-full bg-secondary text-on-secondary font-label-md text-label-md font-bold"
                  >
                    Go to Menu
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-space-md">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="checkout-cart-item flex flex-col sm:flex-row items-start sm:items-center justify-between gap-space-md p-space-md rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-colors shadow-sm border border-surface-container-highest/50"
                    >
                      <div className="checkout-cart-item__main flex items-start gap-space-md min-w-0 w-full sm:w-auto sm:flex-1">
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="checkout-cart-item__image w-20 h-20 rounded-lg object-cover flex-shrink-0 shadow-sm"
                        />
                        <div className="checkout-cart-item__copy flex flex-col min-w-0 flex-1">
                          <div className="checkout-cart-item__tags flex items-center gap-space-xs">
                            <span className="px-1.5 py-0.5 rounded bg-surface-container-highest text-secondary font-label-sm text-label-sm font-semibold">
                              {item.categoryTag || 'Signature'}
                            </span>
                            <span className="font-label-sm text-label-sm text-outline">Smash Patty</span>
                          </div>
                          <h3 className="checkout-cart-item__name font-headline-sm text-headline-sm text-on-surface mt-0.5 font-bold">
                            {item.name}
                          </h3>
                          {item.optionsSummary && (
                            <p className="checkout-cart-item__options font-body-sm text-body-sm text-outline">{item.optionsSummary}</p>
                          )}
                          <span className="font-label-lg text-label-lg text-secondary mt-1 font-bold">
                            Rp {(item.totalPrice * item.quantity).toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-space-sm">
                        <button
                          onClick={() => onRemoveCartItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="w-8 h-8 rounded-full bg-surface-container-highest hover:bg-error-container text-outline hover:text-on-error-container flex items-center justify-center transition-colors"
                        >
                          <span className="material-symbols-outlined text-[18px]">delete</span>
                        </button>

                        {/* Stepper */}
                        <div className="flex items-center bg-surface-container-highest rounded-full px-1 py-0.5">
                          <button
                            onClick={() => onUpdateCartItemQty(item.id, -1)}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container text-body-md transition-transform active:scale-90"
                          >
                            -
                          </button>
                          <span className="w-7 text-center font-label-md text-label-md text-on-surface font-bold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateCartItemQty(item.id, 1)}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-container text-body-md transition-transform active:scale-90"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Kitchen Cooking Notes Field */}
              <div className="flex flex-col gap-space-xs pt-space-xs">
                <label className="flex items-center gap-space-xs font-label-md text-label-md text-on-surface font-bold">
                  <span className="material-symbols-outlined text-secondary text-[18px]">edit_note</span>
                  <span>Special Kitchen Instructions</span>
                </label>
                <div className="relative w-full">
                  <input
                    className="w-full bg-surface-container-low px-space-md py-space-sm rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:bg-surface-container-high transition-colors shadow-sm border border-surface-container-highest"
                    placeholder="e.g. Extra napkins, sauce on the side, cut burger in half..."
                    type="text"
                    maxLength={100}
                    value={kitchenNotes}
                    onChange={(e) => setKitchenNotes(e.target.value)}
                  />
                  <span className="absolute right-3 top-2.5 font-label-sm text-label-sm text-outline">
                    {100 - kitchenNotes.length} left
                  </span>
                </div>
              </div>

              {/* Add-on Dipping Sauce Upsells Horizontal Rail */}
              <div className="flex flex-col gap-space-xs pt-space-sm">
                <span className="font-label-md text-label-md text-on-surface uppercase tracking-wide font-bold">
                  Level Up Your Dip (+Rp 9.000 each)
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-sm">
                  {/* Sauce 1 */}
                  <div
                    onClick={() =>
                      handleAddDip(
                        'Ghost Pepper Sizzle Dip',
                        9000,
                        'https://lh3.googleusercontent.com/aida-public/AB6AXuDaOOA2bzbQ9HCdHGjEqFHac0S2gUZNRHp7WNS4oPiwLdEr1RM8IW0GUH8QrPl8uiRKk_HJxqex7htVAMRxcUz3n_4kqqv0HfAqtrWD65J9z-uOkTyQ-Iby8vJnUnqhMFSNpwvbZ5LvN93fZJhcCdTWIyjHzXek4FALby0JsAb8kEUGuZmmyajW_CNCCFY-aVdW36miQIJ3ruX1abuHciv5adTDEa7X17uWdJVwXnklExSzs71zlvqg'
                      )
                    }
                    className="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors cursor-pointer group border border-surface-container-highest"
                  >
                    <div className="flex items-center gap-space-xs">
                      <span className="w-8 h-8 rounded-full bg-primary-container/20 flex items-center justify-center text-primary-container">
                        <span className="material-symbols-outlined text-[18px]">local_fire_department</span>
                      </span>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface font-bold">
                          Ghost Pepper Sizzle
                        </span>
                        <span className="font-body-sm text-body-sm text-secondary">+Rp 9k</span>
                      </div>
                    </div>
                    <button className="w-6 h-6 rounded-full bg-surface-container-highest group-hover:bg-primary-container text-on-surface group-hover:text-on-primary-container flex items-center justify-center transition-colors">
                      <span className="material-symbols-outlined text-[14px]">add</span>
                    </button>
                  </div>

                  {/* Sauce 2 */}
                  <div
                    onClick={() =>
                      handleAddDip(
                        'Smoked Truffle Mayo',
                        9000,
                        'https://lh3.googleusercontent.com/aida-public/AB6AXuBqdRqS6h0Sk7MTUxesmfhPSSLilfH73hcVbgTi9-nZ9uzxReBHVmRz5ongYhmylyrzTBbE-fp8p10nQlgz2kxlRPXdaBPAZgerv-lUib2CvLFuDtjKlSVTHpIfaTM2qjzUyxWuEgr6XffkuDCFQ9EJtfrrgK2ysmsUx0r6z3OABZSanEjVIYOvifeOo7ny6-Juech1BY0HcnVP29DfUR8qNOMLsSKVkkGsbCNXWNudtRkhQZfdOOaJ'
                      )
                    }
                    className="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors cursor-pointer group border border-surface-container-highest"
                  >
                    <div className="flex items-center gap-space-xs">
                      <span className="w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
                        <span className="material-symbols-outlined text-[18px]">restaurant</span>
                      </span>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface font-bold">
                          Smoked Truffle Mayo
                        </span>
                        <span className="font-body-sm text-body-sm text-secondary">+Rp 9k</span>
                      </div>
                    </div>
                    <button className="w-6 h-6 rounded-full bg-surface-container-highest group-hover:bg-primary-container text-on-surface group-hover:text-on-primary-container flex items-center justify-center transition-colors">
                      <span className="material-symbols-outlined text-[14px]">add</span>
                    </button>
                  </div>

                  {/* Sauce 3 */}
                  <div
                    onClick={() =>
                      handleAddDip(
                        'Molten Cheddar Dip',
                        9000,
                        'https://lh3.googleusercontent.com/aida-public/AB6AXuBw3XrERlp8l9JM5h0mr8VPz7bTtKp8ptFpLgAckkRIV1MFvRU8_l55lP5n3PhEwwnDsgpCvd0qJ0e8wNZasl7A4VLSZfNGiyJNtIHk26fekdYAuwwvPAIgmk0C0m0jDqddGlWf-gYGoAmGqkyU-tutJ43p-hbqgzJDIAZqhmfeavt5YTTmDuFi7AGerFmLijkPLAoCGmoL1c48TT3mK97EETZysmNQChtywVekVeSTbaE7AfZ_7o48'
                      )
                    }
                    className="flex items-center justify-between p-space-sm rounded-lg bg-surface-container-low hover:bg-surface-container-high transition-colors cursor-pointer group border border-surface-container-highest"
                  >
                    <div className="flex items-center gap-space-xs">
                      <span className="w-8 h-8 rounded-full bg-tertiary/20 flex items-center justify-center text-tertiary">
                        <span className="material-symbols-outlined text-[18px]">lunch_dining</span>
                      </span>
                      <div className="flex flex-col">
                        <span className="font-label-sm text-label-sm text-on-surface font-bold">
                          Molten Cheddar Dip
                        </span>
                        <span className="font-body-sm text-body-sm text-secondary">+Rp 9k</span>
                      </div>
                    </div>
                    <button className="w-6 h-6 rounded-full bg-surface-container-highest group-hover:bg-primary-container text-on-surface group-hover:text-on-primary-container flex items-center justify-center transition-colors">
                      <span className="material-symbols-outlined text-[14px]">add</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Delivery & Contact Details Section */}
            <div className="rounded-xl bg-surface-container p-space-lg shadow-md flex flex-col gap-space-md border border-surface-container-highest/60">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-space-xs font-bold">
                  <span className="material-symbols-outlined text-secondary text-[22px]">pin_drop</span>
                  <span>Delivery Address &amp; Logistics</span>
                </h2>
                <button
                  onClick={() => setIsChangingPin(!isChangingPin)}
                  className="font-label-sm text-label-sm text-secondary hover:underline font-bold"
                >
                  {isChangingPin ? 'Done' : 'Change Pin'}
                </button>
              </div>

              {/* Location Selector Card */}
              <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-2 shadow-sm border border-surface-container-highest">
                <div className="flex items-start justify-between gap-space-md">
                  <div className="flex items-start gap-space-md">
                    <div className="w-10 h-10 rounded-lg bg-secondary/15 flex items-center justify-center text-secondary flex-shrink-0">
                      <span className="material-symbols-outlined text-[24px]">home</span>
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-space-xs">
                        <span className="font-label-lg text-label-lg text-on-surface font-bold">
                          Home (Apartment Senopati)
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-surface-container-highest text-secondary font-label-sm text-label-sm font-semibold">
                          Primary
                        </span>
                      </div>
                      <p className="font-body-md text-body-md text-on-surface mt-0.5">{currentAddress}</p>
                      <span className="font-body-sm text-body-sm text-secondary mt-1">
                        Note: Call front reception upon arrival
                      </span>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-secondary text-[24px]">check_circle</span>
                </div>

                {isChangingPin && (
                  <div className="mt-2 pt-2 border-t border-surface-container-highest flex flex-col gap-2">
                    <input
                      type="text"
                      value={currentAddress}
                      onChange={(e) => setCurrentAddress(e.target.value)}
                      placeholder="Enter new delivery address in Jakarta or Bali..."
                      className="w-full bg-surface-container-high px-3 py-2 rounded-lg font-body-sm text-body-sm text-on-surface outline-none border border-secondary"
                    />
                  </div>
                )}
              </div>

              {/* Delivery Speed / Schedule Switcher */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm pt-space-xs">
                {/* Fast ASAP */}
                <label
                  onClick={() => setDeliveryTiming('asap')}
                  className="cursor-pointer"
                >
                  <div
                    className={`p-space-md rounded-xl transition-colors flex items-center gap-space-md border ${
                      deliveryTiming === 'asap'
                        ? 'bg-surface-container-high border-secondary shadow-sm'
                        : 'bg-surface-container-low border-surface-container-highest'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center flex-shrink-0 shadow-sm">
                      <span className="material-symbols-outlined text-[20px]">bolt</span>
                    </div>
                    <div className="flex flex-col">
                      <div className="flex items-center gap-space-xs">
                        <span className="font-label-md text-label-md text-on-surface font-bold">ASAP Delivery</span>
                        <span className="px-1.5 py-0.5 rounded-full bg-primary-container/20 text-primary-container font-label-sm text-label-sm font-bold">
                          Hot &amp; Fast
                        </span>
                      </div>
                      <span className="font-body-sm text-body-sm text-secondary font-medium">Est. 20 - 28 mins</span>
                    </div>
                  </div>
                </label>

                {/* Scheduled Slot */}
                <label
                  onClick={() => setDeliveryTiming('scheduled')}
                  className="cursor-pointer"
                >
                  <div
                    className={`p-space-md rounded-xl transition-colors flex items-center gap-space-md border ${
                      deliveryTiming === 'scheduled'
                        ? 'bg-surface-container-high border-secondary shadow-sm'
                        : 'bg-surface-container-low border-surface-container-highest'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-full bg-surface-container-highest text-outline flex items-center justify-center flex-shrink-0">
                      <span className="material-symbols-outlined text-[20px]">schedule</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md text-on-surface font-bold">Schedule for Later</span>
                      <span className="font-body-sm text-body-sm text-outline">Select evening slot (20:00 - 23:00)</span>
                    </div>
                  </div>
                </label>
              </div>

              {/* Contactless Drop-off Toggle */}
              <div className="flex items-center justify-between p-space-md rounded-xl bg-surface-container-low shadow-sm border border-surface-container-highest">
                <div className="flex items-center gap-space-sm">
                  <span className="material-symbols-outlined text-secondary text-[22px]">door_front</span>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface font-bold">
                      Contactless Door Drop-off
                    </span>
                    <span className="font-body-sm text-body-sm text-outline">
                      Driver will place food at your door &amp; ring bell
                    </span>
                  </div>
                </div>

                {/* Custom Styled Toggle Switch */}
                <button
                  type="button"
                  onClick={() => setIsContactless(!isContactless)}
                  className={`w-11 h-6 rounded-full transition-colors relative focus:outline-none ${
                    isContactless ? 'bg-secondary' : 'bg-surface-container-highest'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-on-surface absolute top-0.5 transition-transform ${
                      isContactless ? 'right-0.5' : 'left-0.5'
                    }`}
                  ></span>
                </button>
              </div>
            </div>

            {/* 3. Payment Method Selection */}
            <div className="rounded-xl bg-surface-container p-space-lg shadow-md flex flex-col gap-space-md border border-surface-container-highest/60">
              <div className="flex items-center justify-between">
                <h2 className="font-headline-sm text-headline-sm text-on-surface flex items-center gap-space-xs font-bold">
                  <span className="material-symbols-outlined text-secondary text-[22px]">account_balance_wallet</span>
                  <span>Payment Method</span>
                </h2>
                <div className="flex items-center gap-1 text-outline font-label-sm text-label-sm">
                  <span className="material-symbols-outlined text-[16px] text-secondary">verified_user</span>
                  <span>256-Bit SSL Encrypted</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm">
                {/* QRIS */}
                <button
                  type="button"
                  onClick={() => setSelectedPayment('QRIS Instant Pay')}
                  className={`p-space-md rounded-xl transition-all flex items-center justify-between shadow-sm border text-left ${
                    selectedPayment === 'QRIS Instant Pay'
                      ? 'bg-surface-container-high border-secondary'
                      : 'bg-surface-container-low border-surface-container-highest'
                  }`}
                >
                  <div className="flex items-center gap-space-sm">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center font-label-md text-label-md text-secondary font-bold">
                      QRIS
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md text-on-surface font-bold">QRIS Instant Pay</span>
                      <span className="font-body-sm text-body-sm text-outline">BCA, Mandiri, Any e-Wallet</span>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      selectedPayment === 'QRIS Instant Pay' ? 'text-secondary' : 'text-outline'
                    }`}
                  >
                    {selectedPayment === 'QRIS Instant Pay' ? 'radio_button_checked' : 'radio_button_unchecked'}
                  </span>
                </button>

                {/* GoPay */}
                <button
                  type="button"
                  onClick={() => setSelectedPayment('GoPay Balance')}
                  className={`p-space-md rounded-xl transition-all flex items-center justify-between shadow-sm border text-left ${
                    selectedPayment === 'GoPay Balance'
                      ? 'bg-surface-container-high border-secondary'
                      : 'bg-surface-container-low border-surface-container-highest'
                  }`}
                >
                  <div className="flex items-center gap-space-sm">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center font-label-md text-label-md text-primary font-bold">
                      GoPay
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md text-on-surface font-bold">GoPay Balance</span>
                      <span className="font-body-sm text-body-sm text-secondary">Rp 420.500 linked</span>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      selectedPayment === 'GoPay Balance' ? 'text-secondary' : 'text-outline'
                    }`}
                  >
                    {selectedPayment === 'GoPay Balance' ? 'radio_button_checked' : 'radio_button_unchecked'}
                  </span>
                </button>

                {/* OVO */}
                <button
                  type="button"
                  onClick={() => setSelectedPayment('OVO Wallet')}
                  className={`p-space-md rounded-xl transition-all flex items-center justify-between shadow-sm border text-left ${
                    selectedPayment === 'OVO Wallet'
                      ? 'bg-surface-container-high border-secondary'
                      : 'bg-surface-container-low border-surface-container-highest'
                  }`}
                >
                  <div className="flex items-center gap-space-sm">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center font-label-md text-label-md text-on-surface font-bold">
                      OVO
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md text-on-surface font-bold">OVO Wallet</span>
                      <span className="font-body-sm text-body-sm text-outline">Direct 1-tap PIN</span>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      selectedPayment === 'OVO Wallet' ? 'text-secondary' : 'text-outline'
                    }`}
                  >
                    {selectedPayment === 'OVO Wallet' ? 'radio_button_checked' : 'radio_button_unchecked'}
                  </span>
                </button>

                {/* Credit / Debit Card */}
                <button
                  type="button"
                  onClick={() => setSelectedPayment('Card / Virtual Acct')}
                  className={`p-space-md rounded-xl transition-all flex items-center justify-between shadow-sm border text-left ${
                    selectedPayment === 'Card / Virtual Acct'
                      ? 'bg-surface-container-high border-secondary'
                      : 'bg-surface-container-low border-surface-container-highest'
                  }`}
                >
                  <div className="flex items-center gap-space-sm">
                    <div className="w-10 h-10 rounded-lg bg-surface-container-highest flex items-center justify-center text-secondary">
                      <span className="material-symbols-outlined text-[22px]">credit_card</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="font-label-md text-label-md text-on-surface font-bold">Card / Virtual Acct</span>
                      <span className="font-body-sm text-body-sm text-outline">Visa, Mastercard, JCB</span>
                    </div>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      selectedPayment === 'Card / Virtual Acct' ? 'text-secondary' : 'text-outline'
                    }`}
                  >
                    {selectedPayment === 'Card / Virtual Acct' ? 'radio_button_checked' : 'radio_button_unchecked'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky Order Summary, Live ETA & Place Order Button (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-space-lg lg:sticky lg:top-24">
            {/* 1. Live ETA & Kitchen Readiness Card */}
            <div className="rounded-xl bg-surface-container p-space-lg shadow-md flex flex-col gap-space-md border border-surface-container-highest/60">
              <div className="flex items-center justify-between">
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary flex items-center gap-1 font-bold">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                  <span>Live Grill Queue</span>
                </span>
                <span className="font-label-sm text-label-sm text-outline">Store: Senopati Flagship</span>
              </div>

              <div className="flex items-center justify-between bg-surface-container-low p-space-md rounded-lg shadow-sm border border-surface-container-highest">
                <div className="flex flex-col">
                  <span className="font-body-sm text-body-sm text-outline">Estimated Delivery ETA</span>
                  <span className="font-headline-lg text-headline-lg text-on-surface mt-0.5 font-bold">
                    25 - 32 <span className="font-headline-sm text-headline-sm text-secondary">mins</span>
                  </span>
                  <span className="font-body-sm text-body-sm text-on-surface-variant flex items-center gap-1 mt-1">
                    <span className="material-symbols-outlined text-[16px] text-secondary">moped</span>
                    <span>Courier batch dispatched</span>
                  </span>
                </div>

                {/* Progress Ring Visual */}
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-surface-container-highest"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3.5"
                    ></path>
                    <path
                      className="text-secondary"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeDasharray="75, 100"
                      strokeLinecap="round"
                      strokeWidth="3.5"
                    ></path>
                  </svg>
                  <span className="absolute font-label-sm text-label-sm text-secondary font-bold">75%</span>
                </div>
              </div>

              {/* Free Delivery Bar */}
              <div className="flex flex-col gap-1.5 pt-space-xs">
                <div className="flex justify-between items-center font-label-sm text-label-sm">
                  <span className="text-on-surface">
                    You unlocked <strong className="text-secondary">FREE delivery</strong>!
                  </span>
                  <span className="text-secondary font-bold">Rp 0 (Saved Rp 14.000)</span>
                </div>
                <div className="w-full bg-surface-container-highest rounded-full h-2 overflow-hidden">
                  <div className="bg-gradient-to-r from-secondary to-primary-container h-2 rounded-full w-full"></div>
                </div>
              </div>
            </div>

            {/* 2. Promo / Voucher Redemption Input */}
            <div className="rounded-xl bg-surface-container p-space-lg shadow-md flex flex-col gap-space-sm border border-surface-container-highest/60">
              <label className="font-label-md text-label-md text-on-surface flex items-center gap-space-xs font-bold">
                <span className="material-symbols-outlined text-secondary text-[18px]">confirmation_number</span>
                <span>Promo Code / Secret Pass</span>
              </label>
              <div className="flex items-center gap-space-xs">
                <div className="relative flex-1">
                  <input
                    className="w-full bg-surface-container-low px-space-md py-space-sm rounded-lg font-label-md text-label-md text-on-surface uppercase tracking-wider focus:outline-none border border-surface-container-highest"
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                  />
                  {promoApplied && (
                    <span className="absolute right-3 top-2.5 material-symbols-outlined text-secondary text-[20px]">
                      check_circle
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="bg-surface-container-highest hover:bg-secondary text-on-surface hover:text-on-secondary font-label-md text-label-md px-space-md py-space-sm rounded-lg transition-colors shadow-sm font-bold"
                >
                  {promoApplied ? 'Applied' : 'Apply'}
                </button>
              </div>

              {/* Active Promo Alert */}
              {promoApplied && (
                <div className="p-space-sm rounded-lg bg-surface-container-low flex items-center justify-between text-secondary border border-surface-container-highest">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-[18px]">verified</span>
                    <span className="font-label-sm text-label-sm font-semibold">10% Off First Street Bite activated!</span>
                  </div>
                  <button
                    onClick={() => {
                      setPromoApplied(false);
                      onShowToast('Promo code removed.');
                    }}
                    className="font-label-sm text-label-sm text-outline hover:text-on-surface underline"
                  >
                    Remove
                  </button>
                </div>
              )}
            </div>

            {/* 3. Price Breakdown & Final Checkout Trigger */}
            <div className="rounded-xl bg-surface-container p-space-lg shadow-xl flex flex-col gap-space-md border border-surface-container-highest">
              <h2 className="font-headline-sm text-headline-sm text-on-surface font-bold">Payment Summary</h2>

              <div className="flex flex-col gap-space-sm font-body-md text-body-md">
                <div className="flex justify-between items-center text-outline">
                  <span>Subtotal ({totalItemCount} items)</span>
                  <span className="text-on-surface font-label-md text-label-md font-bold">
                    Rp {subtotal.toLocaleString('id-ID')}
                  </span>
                </div>

                <div className="flex justify-between items-center text-outline">
                  <span className="flex items-center gap-1">
                    Standard Delivery
                    <span className="material-symbols-outlined text-[14px]">info</span>
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="line-through text-outline font-body-sm text-body-sm">Rp 14.000</span>
                    <span className="text-secondary font-label-md text-label-md font-bold">FREE</span>
                  </div>
                </div>

                <div className="flex justify-between items-center text-outline">
                  <span className="flex items-center gap-1">
                    Eco Thermal Packaging
                    <span className="material-symbols-outlined text-[14px]">compost</span>
                  </span>
                  <span className="text-on-surface font-label-md text-label-md">
                    Rp {ecoPackaging.toLocaleString('id-ID')}
                  </span>
                </div>

                {promoApplied && (
                  <div className="flex justify-between items-center text-secondary">
                    <span className="flex items-center gap-1 font-semibold">
                      Voucher Discount ({promoCode.toUpperCase()})
                      <span className="material-symbols-outlined text-[16px]">stars</span>
                    </span>
                    <span className="font-label-md text-label-md font-bold">
                      - Rp {voucherDiscount.toLocaleString('id-ID')}
                    </span>
                  </div>
                )}

                <div className="flex justify-between items-center text-outline">
                  <span>Service &amp; Restaurant Tax (10%)</span>
                  <span className="text-on-surface font-label-md text-label-md">
                    Rp {tax.toLocaleString('id-ID')}
                  </span>
                </div>

                <div className="h-0.5 bg-surface-container-highest my-space-xs rounded-full"></div>

                <div className="checkout-total flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
                  <div className="flex flex-col">
                    <span className="font-label-lg text-label-lg text-on-surface font-bold uppercase tracking-wide">
                      Total Order Price
                    </span>
                    <span className="font-body-sm text-body-sm text-outline">Including all street taxes &amp; tips</span>
                  </div>
                  <div className="checkout-total__price flex flex-col items-start sm:items-end">
                    <span className="font-display-hero-mobile text-display-hero-mobile text-secondary font-extrabold tracking-tight">
                      Rp {totalOrderPrice.toLocaleString('id-ID')}
                    </span>
                    {voucherDiscount > 0 && (
                      <span className="font-label-sm text-label-sm text-primary font-bold">
                        Saved Rp {(voucherDiscount + 14000).toLocaleString('id-ID')} today
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Primary Place Order Button */}
              <button
                disabled={cart.length === 0}
                onClick={handleCheckoutSubmit}
                className="checkout-place-order w-full mt-space-xs py-4 px-space-lg rounded-full bg-primary-container hover:bg-secondary text-on-primary-container hover:text-on-secondary disabled:opacity-50 font-headline-sm text-headline-sm transition-all transform active:scale-[0.98] shadow-lg flex items-center justify-center gap-space-sm group font-bold"
              >
                <span>Place Order &amp; Pay Now (Rp {totalOrderPrice.toLocaleString('id-ID')})</span>
                <span className="material-symbols-outlined text-[24px] group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </button>

              {/* Satisfaction Perks */}
              <div className="flex items-center justify-center gap-space-sm text-outline font-label-sm text-label-sm pt-space-xs">
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-secondary">restaurant</span>
                  <span>Fresh flat-top smashed</span>
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-secondary">speed</span>
                  <span>Live GPS tracking</span>
                </span>
              </div>
            </div>

            {/* Need Help / Store Contact Fast Call */}
            <div className="p-space-md rounded-xl bg-surface-container-low flex items-center justify-between text-outline border border-surface-container-highest">
              <div className="flex items-center gap-space-xs">
                <span className="material-symbols-outlined text-secondary text-[20px]">support_agent</span>
                <span className="font-body-sm text-body-sm text-on-surface">
                  Questions regarding allergies or order adjustments?
                </span>
              </div>
              <button
                onClick={() => onShowToast('Calling Senopati flagship kitchen: +62 21 555-ZONK')}
                className="font-label-sm text-label-sm text-secondary hover:underline whitespace-nowrap font-bold"
              >
                Call Kitchen
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

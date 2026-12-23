import React, { useState, useEffect } from 'react';
import { PageRoute, CartItem, MenuItem } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CustomizerModal } from './components/CustomizerModal';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { Toast } from './components/Toast';

import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { AboutPage } from './pages/AboutPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { SpecialCombosPage } from './pages/SpecialCombosPage';
import { ReviewsPage } from './pages/ReviewsPage';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>('home');
  const [deliveryLocation, setDeliveryLocation] = useState<string>('Jakarta Selatan');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Cart initialized with the 3 items shown in the user's screenshots
  const [cart, setCart] = useState<CartItem[]>([
    {
      id: 'cart-init-1',
      menuItemId: 'quadruple-zonk-smash',
      name: 'The Quadruple Zonk Smash',
      basePrice: 115000,
      totalPrice: 115000,
      quantity: 1,
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuB629gEm7Y0fVXwdjAqD3snhP2OAVzVFiBqsjqxVVhVx3MRiTdRDeg4VFDchKnQFC3o1gtGL_aEN4R-JFJ5cyKDEG37FZD0WalKA37tXonJw909I_72I0SV4OMXB_arirgvnfQtGXPWwV_jEEsNIuHOfkjvqk38f8ut6tFpoLfIcb-eSVrVji6JUNsAPFbxIFF2HUwX80iKUi27ZwNdlStS978aulPGzV_55TlRSODaOPUb8eeNDGC1',
      categoryTag: 'Secret Drop',
      optionsSummary: 'Brioche • 4x Patty • Cheddar & Jack • Jalapeños',
    },
    {
      id: 'cart-init-2',
      menuItemId: 'truffle-zonk-dirty-fries',
      name: 'Truffle Zonk Dirty Fries',
      basePrice: 38000,
      totalPrice: 38000,
      quantity: 1,
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAft68EoKQIXuFACp51ihzhswunTkHKdJsL_Ey0XPEiyr7b5LuezNrYWSqv_d9d3Ndv1ki27jieP9D_HqoxVQxT2SBYGuRyaUW1udz_pcVoT5SsPMd0h_-YicEYb5-YgGvsj2Pft85GUDJf4-sh-Z_027fnCD4_vYqNsg-bAP3OqVyrZ6VNgS33RIStAnM6FTHFG6_mwNB2fIqoFkslyUv7qAR-pzQpeMo7bYsZNVSi2FeAS9a0J6Nh',
      categoryTag: 'Loaded Side',
      optionsSummary: 'Regular cut • Truffle garlic mayo on side',
    },
    {
      id: 'cart-init-3',
      menuItemId: 'salted-caramel-pretzel-shake',
      name: 'Salted Caramel Pretzel Shake',
      basePrice: 45000,
      totalPrice: 45000,
      quantity: 1,
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAt8q0aJMB1xq8Mum9Rrllc61g-QYpWHvMy607132Yi2c5q9BzC7s7baMHvej6dcp6egnYI1mrSSpU37oNMHy8KrqMlIkwEFrNvvdYehPNP5_8YKRPhM7utKQGN295rVNzzF1K_sLWrhKxpMqRoWlRL_yN9Bn17ACSjEINWKBawTYQPzPfPylZGdMdG5bCedz9KCjsvNWoQSzHf6_skcs7yUr46LjQwlR6kYj1kmp-cmTq_3RXpBmgN',
      categoryTag: 'Dessert Shake',
      optionsSummary: 'Madagascar vanilla cream, fleur de sel caramel swirl',
    },
  ]);

  // Modal states
  const [customizerItem, setCustomizerItem] = useState<MenuItem | null>(null);
  const [orderSuccessDetails, setOrderSuccessDetails] = useState<{
    orderNumber: string;
    items: CartItem[];
    totalPrice: number;
    paymentMethod: string;
    address: string;
  } | null>(null);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentRoute]);

  const totalCartCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);

  // Cart operations
  const handleAddToCart = (
    item: MenuItem,
    customPrice?: number,
    customSummary?: string,
    instructions?: string,
    quantity: number = 1
  ) => {
    const finalPrice = customPrice !== undefined ? customPrice : item.price;
    setCart((prev) => {
      // Check if identical uncustomized item exists
      const existingIndex = prev.findIndex(
        (ci) => ci.menuItemId === item.id && ci.optionsSummary === (customSummary || '')
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }

      const newItem: CartItem = {
        id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        menuItemId: item.id,
        name: item.name,
        basePrice: item.price,
        totalPrice: finalPrice,
        quantity: quantity,
        imageUrl: item.imageUrl,
        categoryTag: item.badge || item.category,
        optionsSummary: customSummary || (item.ingredients ? item.ingredients.slice(0, 3).join(' • ') : ''),
        specialInstructions: instructions,
      };

      return [...prev, newItem];
    });
  };

  const handleUpdateCartItemQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return nextQty > 0 ? { ...item, quantity: nextQty } : null;
          }
          return item;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    setToastMessage('Item removed from tray.');
  };

  const handleClearCart = () => {
    setCart([]);
    setToastMessage('Tray cleared.');
  };

  const handlePlaceOrder = (details: {
    items: CartItem[];
    totalPrice: number;
    paymentMethod: string;
    address: string;
  }) => {
    const generatedOrderNum = `BZ-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderSuccessDetails({
      orderNumber: generatedOrderNum,
      items: details.items,
      totalPrice: details.totalPrice,
      paymentMethod: details.paymentMethod,
      address: details.address,
    });
    setCart([]); // Clear cart upon placing order
  };

  return (
    <div className="bg-surface font-body-md text-body-md text-on-surface antialiased min-h-screen flex flex-col selection:bg-secondary selection:text-on-secondary">
      {/* Sticky Global Top Header */}
      <Navbar
        currentRoute={currentRoute}
        onNavigate={setCurrentRoute}
        cartCount={totalCartCount}
        deliveryLocation={deliveryLocation}
        onChangeLocation={(loc) => {
          setDeliveryLocation(loc);
          setToastMessage(`Switched delivery kitchen to ${loc}`);
        }}
        onSearch={(query) => {
          setSearchQuery(query);
          if (query.trim()) {
            setCurrentRoute('menu-and-order');
          }
        }}
      />

      {/* Main Content Page Container with top padding for fixed header */}
      <main className="w-full pt-[76px] md:pt-[76px] bg-surface flex-1">
        {currentRoute === 'home' && (
          <HomePage
            onNavigate={setCurrentRoute}
            onAddToCart={handleAddToCart}
            onOpenCustomizer={(item) => setCustomizerItem(item)}
            onShowToast={setToastMessage}
          />
        )}

        {currentRoute === 'menu-and-order' && (
          <MenuPage
            onNavigate={setCurrentRoute}
            cart={cart}
            onAddToCart={handleAddToCart}
            onUpdateCartItemQty={handleUpdateCartItemQty}
            onRemoveCartItem={handleRemoveCartItem}
            onOpenCustomizer={(item) => setCustomizerItem(item)}
            onShowToast={setToastMessage}
            searchFilter={searchQuery}
          />
        )}

        {currentRoute === 'special-combos' && (
          <SpecialCombosPage
            onNavigate={setCurrentRoute}
            onAddToCart={handleAddToCart}
            onShowToast={setToastMessage}
          />
        )}

        {currentRoute === 'about-us' && (
          <AboutPage onNavigate={setCurrentRoute} onShowToast={setToastMessage} />
        )}

        {currentRoute === 'reviews' && (
          <ReviewsPage onNavigate={setCurrentRoute} onShowToast={setToastMessage} />
        )}

        {currentRoute === 'cart-checkout' && (
          <CheckoutPage
            cart={cart}
            onNavigate={setCurrentRoute}
            onUpdateCartItemQty={handleUpdateCartItemQty}
            onRemoveCartItem={handleRemoveCartItem}
            onClearCart={handleClearCart}
            onAddToCart={handleAddToCart}
            onPlaceOrder={handlePlaceOrder}
            onShowToast={setToastMessage}
          />
        )}
      </main>

      {/* Shared Global Footer */}
      <Footer onShowToast={setToastMessage} />

      {/* Customizer Modal */}
      <CustomizerModal
        item={customizerItem}
        isOpen={Boolean(customizerItem)}
        onClose={() => setCustomizerItem(null)}
        onAddToCart={(item, customPrice, customSummary, instructions) => {
          handleAddToCart(item, customPrice, customSummary, instructions, 1);
          setToastMessage(`Added customized ${item.name} to tray!`);
        }}
      />

      {/* Order Success & Live Grill Tracker Modal */}
      {orderSuccessDetails && (
        <OrderSuccessModal
          isOpen={Boolean(orderSuccessDetails)}
          onClose={() => setOrderSuccessDetails(null)}
          orderNumber={orderSuccessDetails.orderNumber}
          items={orderSuccessDetails.items}
          totalPrice={orderSuccessDetails.totalPrice}
          paymentMethod={orderSuccessDetails.paymentMethod}
          deliveryAddress={orderSuccessDetails.address}
        />
      )}

      {/* Notification Toast */}
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
    </div>
  );
}

import React, { useState, useMemo } from 'react';
import { CartItem, MenuItem, PageRoute } from '../types';
import { HERO_SECRET_DROP, MENU_ITEMS } from '../data/menuData';

interface MenuPageProps {
  onNavigate: (route: PageRoute) => void;
  cart: CartItem[];
  onAddToCart: (item: MenuItem, customPrice?: number, customSummary?: string, instructions?: string, quantity?: number) => void;
  onUpdateCartItemQty: (cartItemId: string, delta: number) => void;
  onRemoveCartItem: (cartItemId: string) => void;
  onOpenCustomizer: (item: MenuItem) => void;
  onShowToast: (message: string) => void;
  searchFilter?: string;
}

export const MenuPage: React.FC<MenuPageProps> = ({
  onNavigate,
  cart,
  onAddToCart,
  onUpdateCartItemQty,
  onRemoveCartItem,
  onOpenCustomizer,
  onShowToast,
  searchFilter = '',
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [heatFilter, setHeatFilter] = useState<'all' | 'mild' | 'spicy' | 'inferno'>('all');
  const [filterHalalOnly, setFilterHalalOnly] = useState(false);
  const [filterCheeseOnly, setFilterCheeseOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'price-asc' | 'price-desc' | 'heat'>('popular');

  // Quantity stepper local state per item before adding
  const [itemQuantities, setItemQuantities] = useState<Record<string, number>>({});

  const getItemQuantity = (id: string) => itemQuantities[id] || 1;

  const setItemQuantity = (id: string, delta: number) => {
    setItemQuantities((prev) => {
      const current = prev[id] || 1;
      const next = Math.max(1, current + delta);
      return { ...prev, [id]: next };
    });
  };

  // Filter items
  const filteredItems = useMemo(() => {
    let items = [...MENU_ITEMS];

    // Search query filter
    if (searchFilter.trim()) {
      const q = searchFilter.toLowerCase();
      items = items.filter(
        (it) =>
          it.name.toLowerCase().includes(q) ||
          it.description.toLowerCase().includes(q) ||
          it.ingredients.some((ing) => ing.toLowerCase().includes(q))
      );
    }

    // Category
    if (activeCategory === 'smash') {
      items = items.filter((it) => it.category === 'smash');
    } else if (activeCategory === 'combos') {
      items = items.filter((it) => it.category === 'combos');
    } else if (activeCategory === 'sides') {
      items = items.filter((it) => it.category === 'sides');
    } else if (activeCategory === 'shakes') {
      items = items.filter((it) => it.category === 'shakes');
    } else if (activeCategory === 'dips') {
      items = items.filter((it) => it.category === 'dips');
    }

    // Heat
    if (heatFilter !== 'all') {
      items = items.filter((it) => it.heatLevel === heatFilter);
    }

    // Dietary
    if (filterHalalOnly) {
      items = items.filter((it) => it.isHalal);
    }
    if (filterCheeseOnly) {
      items = items.filter((it) => it.isCheeseHeavy);
    }

    // Sort
    if (sortBy === 'price-asc') {
      items.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      items.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'heat') {
      const heatScores = { none: 0, mild: 1, spicy: 2, inferno: 3 };
      items.sort((a, b) => heatScores[b.heatLevel] - heatScores[a.heatLevel]);
    } else {
      items.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return items;
  }, [activeCategory, heatFilter, filterHalalOnly, filterCheeseOnly, sortBy, searchFilter]);

  // Cart financial calculations
  const totalItemsCount = cart.reduce((acc, curr) => acc + curr.quantity, 0);
  const cartSubtotal = cart.reduce((acc, curr) => acc + curr.totalPrice * curr.quantity, 0);
  const freeDeliveryThreshold = 150000;
  const amountToFreeDelivery = Math.max(0, freeDeliveryThreshold - cartSubtotal);
  const isFreeDelivery = cartSubtotal >= freeDeliveryThreshold;
  const estimatedDelivery = cartSubtotal === 0 ? 0 : isFreeDelivery ? 0 : 12000;
  const kitchenSurcharge = cartSubtotal === 0 ? 0 : 2000;
  const grandTotal = cartSubtotal + estimatedDelivery + kitchenSurcharge;

  return (
    <div className="flex flex-col w-full text-on-surface">
      <div className="relative w-full overflow-hidden">
        {/* Subtle Ambient Glow Backdrop */}
        <div className="absolute -top-40 right-10 w-[500px] h-[500px] rounded-full bg-primary-container/10 blur-[130px] pointer-events-none -z-10"></div>
        <div className="absolute top-96 left-1/4 w-[420px] h-[420px] rounded-full bg-secondary-container/10 blur-[140px] pointer-events-none -z-10"></div>

        <div className="max-w-[1280px] mx-auto px-margin py-space-md">
          {/* HERO BANNER: Chef Maya's Special of the Week */}
          <section className="relative rounded-2xl overflow-hidden bg-surface-container-high shadow-2xl mb-space-xl border border-surface-container-highest">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-space-lg p-space-lg lg:p-space-xl relative z-10">
              <div className="lg:col-span-7 flex flex-col items-start gap-space-sm">
                <div className="flex items-center gap-space-xs px-space-sm py-1 rounded-full bg-surface-container-highest text-secondary shadow-sm">
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    local_fire_department
                  </span>
                  <span className="font-label-sm text-label-sm uppercase tracking-wider font-bold">
                    {HERO_SECRET_DROP.categoryLabel}
                  </span>
                </div>

                <h1 className="font-headline-lg text-headline-lg text-on-surface tracking-tight leading-tight">
                  The Quadruple <span className="text-primary-container">Zonk Smash</span>
                </h1>

                <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                  {HERO_SECRET_DROP.description}
                </p>

                {/* Specs Bar */}
                <div className="flex flex-wrap items-center gap-space-md my-space-xs text-outline">
                  <div className="flex items-center gap-1.5 font-label-md text-label-md text-on-surface">
                    <span className="material-symbols-outlined text-secondary text-[20px]">timer</span>
                    <span>Prep: {HERO_SECRET_DROP.prepTime}</span>
                  </div>
                  <div className="w-1 h-1 rounded-full bg-surface-bright"></div>
                  <div className="flex items-center gap-1.5 font-label-md text-label-md text-on-surface">
                    <span className="material-symbols-outlined text-primary-container text-[20px]">whatshot</span>
                    <span>{HERO_SECRET_DROP.calories} kcal</span>
                  </div>
                  <div className="w-1 h-1 rounded-full bg-surface-bright"></div>
                  <div className="flex items-center gap-1 font-label-md text-label-md text-secondary">
                    <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="text-on-surface font-bold">{HERO_SECRET_DROP.rating}</span>
                    <span className="text-outline font-normal">({HERO_SECRET_DROP.reviewCount}+ rated)</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                  <div className="flex flex-col">
                    <span className="font-label-sm text-label-sm uppercase text-outline">Limited Night Drop</span>
                    <div className="flex items-baseline gap-space-xs">
                      <span className="font-headline-md text-headline-md text-secondary font-bold">
                        Rp {HERO_SECRET_DROP.price.toLocaleString('id-ID')}
                      </span>
                      {HERO_SECRET_DROP.originalPrice && (
                        <span className="font-body-sm text-body-sm line-through text-outline">
                          Rp {HERO_SECRET_DROP.originalPrice.toLocaleString('id-ID')}
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => onOpenCustomizer(HERO_SECRET_DROP)}
                    className="flex items-center gap-space-xs px-space-lg py-space-sm rounded-full bg-primary-container text-on-primary-container font-label-lg text-label-lg hover:bg-secondary hover:text-on-secondary transition-all shadow-[0_6px_20px_rgba(252,89,58,0.4)] active:scale-95"
                  >
                    <span className="material-symbols-outlined text-[20px]">tune</span>
                    <span>Customize &amp; Grab</span>
                  </button>

                  <button
                    onClick={() => {
                      onAddToCart(HERO_SECRET_DROP);
                      onShowToast('Added 1x The Quadruple Zonk Smash to your tray!');
                    }}
                    className="px-space-md py-space-sm rounded-full bg-surface-container-highest text-on-surface font-label-md text-label-md hover:bg-surface-bright transition-colors active:scale-95"
                  >
                    Quick 1-Tap Add
                  </button>
                </div>
              </div>

              {/* Hero Graphic with Radial Flame Backing */}
              <div className="lg:col-span-5 relative flex justify-center items-center">
                <div className="absolute inset-0 bg-radial from-secondary/20 via-primary-container/10 to-transparent blur-2xl rounded-full scale-110"></div>
                <div className="relative w-full max-w-[380px] aspect-square rounded-2xl overflow-hidden shadow-2xl bg-surface-container-lowest">
                  <img
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
                    alt={HERO_SECRET_DROP.name}
                    src={HERO_SECRET_DROP.imageUrl}
                  />
                  <div className="absolute top-3 right-3 px-space-sm py-1 rounded-full bg-primary-container text-on-primary-container font-label-sm text-label-sm uppercase tracking-wider font-bold shadow-md">
                    Chef Pick 🔥
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* FILTER & CONTROLS RAIL */}
          <section className="flex flex-col gap-space-md mb-space-lg">
            {/* Category Nav Pill Rail */}
            <div className="flex items-center gap-space-xs overflow-x-auto pb-space-xs scrollbar-none">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-space-md py-space-xs rounded-full font-label-md text-label-md whitespace-nowrap transition-transform active:scale-95 ${
                  activeCategory === 'all'
                    ? 'bg-secondary text-on-secondary shadow-sm font-bold'
                    : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'
                }`}
              >
                All Creations ({MENU_ITEMS.length})
              </button>
              <button
                onClick={() => setActiveCategory('smash')}
                className={`px-space-md py-space-xs rounded-full font-label-md text-label-md whitespace-nowrap transition-transform active:scale-95 ${
                  activeCategory === 'smash'
                    ? 'bg-secondary text-on-secondary shadow-sm font-bold'
                    : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'
                }`}
              >
                🔥 Smash Specials
              </button>
              <button
                onClick={() => setActiveCategory('combos')}
                className={`px-space-md py-space-xs rounded-full font-label-md text-label-md whitespace-nowrap transition-transform active:scale-95 ${
                  activeCategory === 'combos'
                    ? 'bg-secondary text-on-secondary shadow-sm font-bold'
                    : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'
                }`}
              >
                ⚡ Zonk Combos
              </button>
              <button
                onClick={() => setActiveCategory('sides')}
                className={`px-space-md py-space-xs rounded-full font-label-md text-label-md whitespace-nowrap transition-transform active:scale-95 ${
                  activeCategory === 'sides'
                    ? 'bg-secondary text-on-secondary shadow-sm font-bold'
                    : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'
                }`}
              >
                🍟 Loaded Fries &amp; Sides
              </button>
              <button
                onClick={() => setActiveCategory('shakes')}
                className={`px-space-md py-space-xs rounded-full font-label-md text-label-md whitespace-nowrap transition-transform active:scale-95 ${
                  activeCategory === 'shakes'
                    ? 'bg-secondary text-on-secondary shadow-sm font-bold'
                    : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'
                }`}
              >
                🥤 Craft Shakes &amp; Tonics
              </button>
              <button
                onClick={() => setActiveCategory('dips')}
                className={`px-space-md py-space-xs rounded-full font-label-md text-label-md whitespace-nowrap transition-transform active:scale-95 ${
                  activeCategory === 'dips'
                    ? 'bg-secondary text-on-secondary shadow-sm font-bold'
                    : 'bg-surface-container-high text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest'
                }`}
              >
                🥫 Signature Dips
              </button>
            </div>

            {/* Secondary Filter: Spice Scale + Dietary + Sort */}
            <div className="flex flex-wrap items-center justify-between gap-space-md bg-surface-container-low p-space-sm rounded-xl border border-surface-container-highest/60">
              <div className="flex flex-wrap items-center gap-space-sm">
                <span className="font-label-sm text-label-sm uppercase text-outline flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-primary-container">thermostat</span>
                  Heat Level:
                </span>
                <div className="flex items-center gap-1 bg-surface-container-high rounded-full p-1">
                  <button
                    onClick={() => setHeatFilter('all')}
                    className={`px-space-sm py-0.5 rounded-full font-label-sm text-label-sm ${
                      heatFilter === 'all'
                        ? 'bg-secondary text-on-secondary font-bold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    All
                  </button>
                  <button
                    onClick={() => setHeatFilter('mild')}
                    className={`px-space-sm py-0.5 rounded-full font-label-sm text-label-sm ${
                      heatFilter === 'mild'
                        ? 'bg-secondary text-on-secondary font-bold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Mild
                  </button>
                  <button
                    onClick={() => setHeatFilter('spicy')}
                    className={`px-space-sm py-0.5 rounded-full font-label-sm text-label-sm ${
                      heatFilter === 'spicy'
                        ? 'bg-secondary text-on-secondary font-bold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Spicy 🌶️
                  </button>
                  <button
                    onClick={() => setHeatFilter('inferno')}
                    className={`px-space-sm py-0.5 rounded-full font-label-sm text-label-sm ${
                      heatFilter === 'inferno'
                        ? 'bg-secondary text-on-secondary font-bold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Inferno 💀
                  </button>
                </div>

                <div className="hidden sm:flex items-center gap-1 bg-surface-container-high rounded-full p-1">
                  <button
                    onClick={() => setFilterHalalOnly(!filterHalalOnly)}
                    className={`px-space-sm py-0.5 rounded-full font-label-sm text-label-sm transition-colors ${
                      filterHalalOnly
                        ? 'bg-secondary text-on-secondary font-bold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Halal Certified
                  </button>
                  <button
                    onClick={() => setFilterCheeseOnly(!filterCheeseOnly)}
                    className={`px-space-sm py-0.5 rounded-full font-label-sm text-label-sm transition-colors ${
                      filterCheeseOnly
                        ? 'bg-secondary text-on-secondary font-bold'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    Cheese Overload
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-space-sm w-full sm:w-auto">
                <div className="flex items-center gap-space-xs bg-surface-container-high px-space-md py-1.5 rounded-full w-full sm:w-64 border border-surface-container-highest">
                  <span className="material-symbols-outlined text-outline text-[18px]">tune</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-transparent text-on-surface font-label-sm text-label-sm outline-none w-full cursor-pointer"
                  >
                    <option className="bg-surface-container" value="popular">Sort: Most Craved</option>
                    <option className="bg-surface-container" value="price-asc">Price: Low to High</option>
                    <option className="bg-surface-container" value="price-desc">Price: High to Low</option>
                    <option className="bg-surface-container" value="heat">Heat Level Rating</option>
                  </select>
                </div>
              </div>
            </div>
          </section>

          {/* MAIN LAYOUT: Catalog Grid (8 Cols) + Sticky Cart Tray (4 Cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start">
            {/* CATALOG GRID (8 Columns) */}
            <main className="lg:col-span-8 flex flex-col gap-space-lg">
              {filteredItems.length === 0 ? (
                <div className="bg-surface-container p-space-xl rounded-2xl text-center flex flex-col items-center gap-space-md">
                  <span className="material-symbols-outlined text-outline text-[48px]">search_off</span>
                  <h3 className="font-headline-sm text-headline-sm">No Burgers Found</h3>
                  <p className="font-body-md text-outline">Try clearing your search query or adjusting heat filters.</p>
                  <button
                    onClick={() => {
                      setActiveCategory('all');
                      setHeatFilter('all');
                      setFilterHalalOnly(false);
                      setFilterCheeseOnly(false);
                    }}
                    className="px-space-md py-2 rounded-full bg-secondary text-on-secondary font-label-md text-label-md"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-space-md">
                  {filteredItems.map((item) => {
                    const qty = getItemQuantity(item.id);
                    return (
                      <article
                        key={item.id}
                        className="flex flex-col bg-surface-container rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group border border-surface-container-high/40"
                      >
                        <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-container-lowest">
                          <img
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            alt={item.name}
                            src={item.imageUrl}
                          />
                          {item.badge && (
                            <div className="absolute top-2.5 left-2.5 flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-surface-container-highest/90 backdrop-blur-md text-secondary font-label-sm text-label-sm font-bold">
                              <span>{item.badge}</span>
                            </div>
                          )}
                          <div className="absolute top-2.5 right-2.5 flex items-center gap-1 px-space-xs py-0.5 rounded-full bg-surface-container-lowest/80 backdrop-blur-md text-outline font-label-sm text-label-sm">
                            <span className="material-symbols-outlined text-[14px]">whatshot</span>
                            <span>{item.calories} kcal</span>
                          </div>
                        </div>

                        <div className="p-space-md flex flex-col flex-1 justify-between gap-space-sm">
                          <div>
                            <div className="flex items-start justify-between gap-space-xs mb-1">
                              <h3 className="font-headline-sm text-headline-sm text-on-surface">{item.name}</h3>
                              <span className="font-headline-sm text-headline-sm text-secondary whitespace-nowrap">
                                Rp {item.price.toLocaleString('id-ID')}
                              </span>
                            </div>
                            <p className="font-body-sm text-body-sm text-outline line-clamp-2">
                              {item.description}
                            </p>
                          </div>

                          {/* Ingredient Pills */}
                          <div className="flex flex-wrap gap-1 py-1 font-label-sm text-label-sm text-outline">
                            {item.ingredients.map((ing, idx) => (
                              <span
                                key={idx}
                                className="px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant"
                              >
                                {ing}
                              </span>
                            ))}
                          </div>

                          {/* Action Foot: Stepper + Add */}
                          <div className="flex items-center justify-between pt-space-xs border-t border-surface-container-high/40">
                            <button
                              onClick={() => onOpenCustomizer(item)}
                              className="font-label-sm text-label-sm text-secondary hover:text-primary transition-colors flex items-center gap-0.5"
                            >
                              <span className="material-symbols-outlined text-[16px]">tune</span>
                              <span>{item.category === 'smash' ? 'Customize' : 'Options'}</span>
                            </button>

                            <div className="flex items-center gap-space-xs">
                              <div className="flex items-center bg-surface-container-highest rounded-full p-0.5">
                                <button
                                  onClick={() => setItemQuantity(item.id, -1)}
                                  className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-bright active:scale-90 transition-transform"
                                >
                                  −
                                </button>
                                <span className="px-2 font-label-md text-label-md text-on-surface">
                                  {qty}
                                </span>
                                <button
                                  onClick={() => setItemQuantity(item.id, 1)}
                                  className="w-7 h-7 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-bright active:scale-90 transition-transform"
                                >
                                  +
                                </button>
                              </div>

                              <button
                                onClick={() => {
                                  onAddToCart(item, undefined, undefined, undefined, qty);
                                  onShowToast(`Added ${qty}x ${item.name} to tray!`);
                                }}
                                title="Add to Tray"
                                className="w-9 h-9 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors shadow-sm active:scale-95"
                              >
                                <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}

              {/* Bottom Live Sizzle Banner */}
              <div className="bg-surface-container-low rounded-xl p-space-md flex flex-col sm:flex-row items-center justify-between gap-space-md mt-space-sm border border-surface-container-highest/60">
                <div className="flex items-center gap-space-md">
                  <div className="w-12 h-12 rounded-full bg-surface-container-high flex items-center justify-center text-secondary">
                    <span className="material-symbols-outlined text-[28px]">skillet</span>
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-headline-sm text-headline-sm text-on-surface">
                      Need a custom catering or late night party drop?
                    </h4>
                    <p className="font-body-sm text-body-sm text-outline">
                      Box of 12+ burgers with custom temperature packaging &amp; dedicated courier dispatch.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => onShowToast('Catering inquiry submitted! Chef Maya will call within 15 mins.')}
                  className="px-space-md py-space-xs rounded-full bg-surface-container-high hover:bg-surface-container-highest text-secondary font-label-md text-label-md whitespace-nowrap transition-colors"
                >
                  Party Pre-order
                </button>
              </div>
            </main>

            {/* STICKY ORDER TRAY SIDEBAR (4 Columns) */}
            <aside className="lg:col-span-4 sticky top-24 flex flex-col gap-space-md">
              <div className="bg-surface-container rounded-2xl p-space-md shadow-xl flex flex-col gap-space-md border border-surface-container-highest">
                {/* Tray Header */}
                <div className="flex items-center justify-between pb-space-xs">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[22px]">shopping_bag</span>
                    <h2 className="font-headline-sm text-headline-sm text-on-surface">Your Midnight Tray</h2>
                  </div>
                  <span className="px-space-xs py-0.5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm font-bold">
                    {totalItemsCount} {totalItemsCount === 1 ? 'Item' : 'Items'}
                  </span>
                </div>

                {/* Free Delivery Progress Bar */}
                <div className="bg-surface-container-low rounded-lg p-space-sm flex flex-col gap-1.5 border border-surface-container-high/40">
                  <div className="flex justify-between items-center text-outline font-label-sm text-label-sm">
                    <span>Free Delivery Progress</span>
                    <span className="text-secondary font-bold">
                      {isFreeDelivery
                        ? 'Free Delivery Unlocked!'
                        : `Rp ${amountToFreeDelivery.toLocaleString('id-ID')} away`}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-secondary to-primary-container h-full transition-all duration-500 rounded-full"
                      style={{
                        width: `${Math.min(100, Math.round((cartSubtotal / freeDeliveryThreshold) * 100))}%`,
                      }}
                    ></div>
                  </div>
                  <div className="flex items-center gap-1 text-on-surface-variant font-label-sm text-label-sm pt-0.5">
                    <span className="material-symbols-outlined text-secondary text-[14px]">bolt</span>
                    <span>Fast express delivery active (<strong className="text-on-surface">~22 mins</strong>)</span>
                  </div>
                </div>

                {/* Tray Item List */}
                {cart.length === 0 ? (
                  <div className="py-8 text-center flex flex-col items-center justify-center text-outline gap-2">
                    <span className="material-symbols-outlined text-[36px]">lunch_dining</span>
                    <p className="font-body-sm text-body-sm">Your midnight tray is empty.</p>
                    <p className="font-label-sm text-label-sm text-secondary">
                      Pick a burger to fire up the grill!
                    </p>
                  </div>
                ) : (
                  <div className="flex flex-col gap-space-sm divide-y divide-surface-container-highest/40 max-h-72 overflow-y-auto pr-1">
                    {cart.map((cartItem) => (
                      <div key={cartItem.id} className="flex items-start justify-between gap-space-sm pt-space-xs first:pt-0">
                        <div className="flex flex-col flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="font-label-lg text-label-lg text-on-surface font-bold truncate">
                              {cartItem.name}
                            </span>
                            <span className="font-label-md text-label-md text-secondary ml-2 whitespace-nowrap">
                              Rp {(cartItem.totalPrice * cartItem.quantity).toLocaleString('id-ID')}
                            </span>
                          </div>
                          {cartItem.optionsSummary && (
                            <span className="font-body-sm text-body-sm text-outline mt-0.5 line-clamp-1">
                              {cartItem.optionsSummary}
                            </span>
                          )}
                          <div className="flex items-center gap-space-md mt-space-xs">
                            <button
                              onClick={() => {
                                const found = MENU_ITEMS.find((m) => m.id === cartItem.menuItemId);
                                if (found) onOpenCustomizer(found);
                              }}
                              className="font-label-sm text-label-sm text-primary hover:underline"
                            >
                              Edit
                            </button>
                            <span className="text-outline text-xs">•</span>
                            <button
                              onClick={() => onRemoveCartItem(cartItem.id)}
                              className="font-label-sm text-label-sm text-outline hover:text-error transition-colors"
                            >
                              Remove
                            </button>
                          </div>
                        </div>

                        {/* Stepper */}
                        <div className="flex items-center bg-surface-container-highest rounded-full p-0.5 ml-2">
                          <button
                            onClick={() => onUpdateCartItemQty(cartItem.id, -1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-bright text-xs"
                          >
                            −
                          </button>
                          <span className="px-2 font-label-sm text-label-sm text-on-surface font-bold">
                            {cartItem.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateCartItemQty(cartItem.id, 1)}
                            className="w-6 h-6 rounded-full flex items-center justify-center text-on-surface hover:bg-surface-bright text-xs"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Up-Sell Addon Strip */}
                <div className="bg-surface-container-low p-space-sm rounded-lg flex items-center justify-between gap-space-xs border border-surface-container-high/40">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary text-[20px]">local_drink</span>
                    <div className="flex flex-col">
                      <span className="font-label-sm text-label-sm text-on-surface font-bold">
                        Add Smoked PB Shake?
                      </span>
                      <span className="font-body-sm text-body-sm text-outline">Pairs well with burgers</span>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      const pbShake = MENU_ITEMS.find((i) => i.id === 'smoked-caramel-pb-shake');
                      if (pbShake) {
                        onAddToCart(pbShake);
                        onShowToast('Added Smoked Caramel PB Shake to tray!');
                      }
                    }}
                    className="px-space-sm py-1 rounded-full bg-surface-container-high hover:bg-surface-bright text-secondary font-label-sm text-label-sm font-bold transition-colors whitespace-nowrap"
                  >
                    + Rp 36k
                  </button>
                </div>

                {/* Calculation Stack */}
                <div className="flex flex-col gap-space-xs pt-space-xs text-on-surface-variant font-body-sm text-body-sm border-t border-surface-container-highest/60">
                  <div className="flex justify-between">
                    <span>Subtotal ({totalItemsCount} items)</span>
                    <span className="text-on-surface font-medium">Rp {cartSubtotal.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Delivery (South JKT)</span>
                    <span className="text-secondary font-medium">
                      {isFreeDelivery ? 'FREE' : `Rp ${estimatedDelivery.toLocaleString('id-ID')}`}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Late-night Kitchen Surcharge</span>
                    <span className="text-on-surface font-medium">Rp {kitchenSurcharge.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between pt-space-xs items-baseline border-t border-surface-container-highest/40">
                    <span className="font-headline-sm text-headline-sm text-on-surface">Total</span>
                    <div className="flex flex-col items-end">
                      <span className="font-headline-md text-headline-md text-secondary font-bold">
                        Rp {grandTotal.toLocaleString('id-ID')}
                      </span>
                      <span className="font-label-sm text-label-sm text-outline">Incl. 10% PB1 tax</span>
                    </div>
                  </div>
                </div>

                {/* Checkout Action Trigger */}
                <button
                  disabled={cart.length === 0}
                  onClick={() => onNavigate('cart-checkout')}
                  className="w-full py-space-sm px-space-md rounded-full bg-primary-container text-on-primary-container hover:bg-secondary hover:text-on-secondary disabled:opacity-50 disabled:pointer-events-none font-label-lg text-label-lg flex items-center justify-center gap-space-xs transition-all shadow-[0_6px_20px_rgba(252,89,58,0.35)] active:scale-95 font-bold"
                >
                  <span>Checkout Order</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </button>

                {/* Dispatch Guarantee */}
                <div className="flex items-center justify-center gap-space-md pt-space-xs text-outline font-label-sm text-label-sm">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-secondary">verified_user</span>
                    <span>Contactless</span>
                  </div>
                  <div className="w-1 h-1 rounded-full bg-surface-bright"></div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[16px] text-secondary">local_shipping</span>
                    <span>Thermal Pack</span>
                  </div>
                </div>
              </div>

              {/* Customer Loyalty Snippet */}
              <div className="bg-surface-container-low rounded-xl p-space-md flex items-center gap-space-sm border border-surface-container-highest/60">
                <div className="w-10 h-10 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-[22px]">stars</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-md text-label-md text-on-surface font-bold">
                    Earned 150 Zonk Points
                  </span>
                  <span className="font-body-sm text-body-sm text-outline">
                    1 more order to unlock Free Secret Fries.
                  </span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};

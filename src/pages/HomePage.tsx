import React, { useState } from 'react';
import { MenuItem, PageRoute } from '../types';
import { MENU_ITEMS } from '../data/menuData';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onAddToCart: (item: MenuItem) => void;
  onOpenCustomizer: (item: MenuItem) => void;
  onShowToast: (message: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onAddToCart,
  onOpenCustomizer,
  onShowToast,
}) => {
  const [bestsellerFilter, setBestsellerFilter] = useState<'all' | 'beef' | 'chicken'>('all');
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  // Filter 4 spotlight burgers
  const spotlightItems = MENU_ITEMS.filter((item) =>
    ['the-zonk-volcano', 'truffle-beast-smash', 'smokey-baconator', 'spicy-diablo-crisp'].includes(
      item.id
    )
  ).filter((item) => {
    if (bestsellerFilter === 'beef') return !item.name.toLowerCase().includes('chicken');
    if (bestsellerFilter === 'chicken') return item.name.toLowerCase().includes('chicken');
    return true;
  });

  const hotspotDetails: Record<string, { title: string; desc: string }> = {
    cheddar: {
      title: 'Double Smoked Cheddar',
      desc: 'Layered between scalding hot patties so it melts deep into the porous caramelized beef surface.',
    },
    edges: {
      title: 'Lacy Smashed Edges',
      desc: 'Pressed with 2.5kg steel masher on 450°F cast iron to yield razor-crisp Maillard perfection.',
    },
    glaze: {
      title: 'Signature Zonk Glaze',
      desc: '14-day lacto-fermented bird’s eye chili blended with Kewpie, smoked garlic, and shallot relish.',
    },
  };

  return (
    <div className="flex flex-col w-full text-on-surface">
      {/* HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-gradient-to-b from-surface-dim via-surface-container-lowest to-surface">
        {/* Ambient Ember & Radial Glow Background */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[720px] bg-secondary-container/15 blur-[140px] pointer-events-none rounded-full"></div>
        <div className="absolute top-1/4 right-10 w-[420px] h-[420px] bg-primary-container/20 blur-[120px] pointer-events-none rounded-full"></div>

        <div className="max-w-[1280px] mx-auto px-margin py-space-xl lg:py-24 relative z-10">
          {/* Flash Delivery Guarantee Pill */}
          <div className="flex items-center justify-start mb-space-lg">
            <div className="inline-flex items-center gap-space-xs bg-surface-container-high/80 backdrop-blur-md px-space-md py-space-xs rounded-full shadow-lg">
              <span className="flex h-2.5 w-2.5 rounded-full bg-secondary animate-ping"></span>
              <span className="material-symbols-outlined text-secondary text-[18px]">bolt</span>
              <span className="font-label-md text-label-md text-secondary tracking-wide uppercase font-bold">
                25 Mins Flash Delivery Guarantee
              </span>
              <span className="hidden sm:inline text-outline text-[13px]">
                • Free delivery on orders over Rp 150k
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            {/* Hero Text & Conversions */}
            <div className="lg:col-span-7 flex flex-col gap-space-md">
              <div className="inline-flex items-center gap-space-xs text-primary font-label-md text-label-md tracking-widest uppercase">
                <span className="h-px w-8 bg-primary"></span>
                <span>Unmatched Gourmet Street Sizzle</span>
              </div>
              <h1 className="font-display-hero text-display-hero lg:text-[62px] lg:leading-[68px] font-extrabold uppercase tracking-tight text-on-surface">
                The Ultimate{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary via-primary-container to-secondary">
                  Smash Sensation
                </span>{' '}
                That Will Blow Your Tastebuds.
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                100% Wagyu Angus smash patties seared on screaming 450° cast-iron, pillowy golden artisan
                brioche buns, dripping with our house-crafted secret zonk sauce.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
                <button
                  onClick={() => onNavigate('menu-and-order')}
                  className="inline-flex items-center justify-center gap-space-xs px-space-xl py-space-md bg-primary-container text-on-primary-container font-label-lg text-label-lg rounded-full hover:bg-secondary hover:text-on-secondary transition-all shadow-[0_10px_28px_rgba(252,89,58,0.35)] hover:scale-105 active:scale-95"
                >
                  <span className="material-symbols-outlined text-[20px]">local_fire_department</span>
                  <span>Order Now • Deliver Fast</span>
                </button>
                <button
                  onClick={() => onNavigate('special-combos')}
                  className="inline-flex items-center justify-center gap-space-xs px-space-lg py-space-md bg-surface-container-high/90 text-on-surface font-label-lg text-label-lg rounded-full hover:bg-surface-container-highest transition-colors"
                >
                  <span className="material-symbols-outlined text-secondary text-[20px]">lock_open_right</span>
                  <span>Explore Secret Menu</span>
                </button>
              </div>

              {/* Micro Proof Stats in Hero */}
              <div className="grid grid-cols-3 gap-space-md pt-space-lg max-w-lg">
                <div className="flex flex-col">
                  <span className="font-headline-md text-headline-md text-secondary font-black tracking-tight">
                    4.9 / 5
                  </span>
                  <span className="font-label-sm text-label-sm text-outline">12,000+ Foodies</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-md text-headline-md text-primary font-black tracking-tight">
                    100%
                  </span>
                  <span className="font-label-sm text-label-sm text-outline">Wagyu Angus Beef</span>
                </div>
                <div className="flex flex-col">
                  <span className="font-headline-md text-headline-md text-tertiary font-black tracking-tight">
                    &lt; 25m
                  </span>
                  <span className="font-label-sm text-label-sm text-outline">Piping Hot Arrival</span>
                </div>
              </div>
            </div>

            {/* 3D Burger Showcase with Interactive Badges */}
            <div className="lg:col-span-5 relative flex items-center justify-center py-space-md lg:py-0">
              <div className="relative w-full max-w-[480px] aspect-square flex items-center justify-center group">
                {/* Radiant Background Glow behind Burger */}
                <div className="absolute inset-4 rounded-full bg-gradient-to-tr from-secondary-container/40 via-primary-container/25 to-transparent blur-3xl group-hover:scale-110 transition-transform duration-700"></div>

                {/* Floating Hero Burger Render */}
                <img
                  alt="Hero Double Wagyu Smash Burgerzonk"
                  className="relative z-10 w-full h-full object-contain filter drop-shadow-[0_25px_35px_rgba(0,0,0,0.85)] animate-[bounce_5s_ease-in-out_infinite]"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBTICoiRqZpFjp4myGQNqVDGceiGTruRUNkRdnYEkisCQSAAqunDu8VO_jpCZ-VBMEhZYDBrJd5fz5eKZPBkDb6GdButRQDUx0Q7snVcWTaSC6HUUSHWAC4RXYSoNwRM-4_BfRXKQ-FtVjZ-ma041a-7hMYIGydywszrKlsinMv_8WjrKckTlaI8DFmvaRKdhB0uMKKLgs_KRQFoqrq_eqZH4Kr20XCBAQVcC_7wv_wtVO5fnAuEj6E"
                />

                {/* Micro Hotspot 1: Double Smoked Cheddar */}
                <button
                  onClick={() => setActiveHotspot(activeHotspot === 'cheddar' ? null : 'cheddar')}
                  className="absolute top-12 left-0 z-20 hidden sm:flex items-center gap-space-xs bg-surface-container-highest/95 backdrop-blur-md px-space-sm py-1.5 rounded-full shadow-2xl hover:scale-105 transition-transform cursor-pointer"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-secondary"></span>
                  <span className="font-label-sm text-label-sm text-on-surface font-semibold tracking-wide">
                    Double Smoked Cheddar
                  </span>
                  <span className="material-symbols-outlined text-[16px] text-secondary">expand_more</span>
                </button>

                {/* Micro Hotspot 2: Crispy Edge */}
                <button
                  onClick={() => setActiveHotspot(activeHotspot === 'edges' ? null : 'edges')}
                  className="absolute bottom-16 -left-4 z-20 hidden sm:flex items-center gap-space-xs bg-surface-container-highest/95 backdrop-blur-md px-space-sm py-1.5 rounded-full shadow-2xl hover:scale-105 transition-transform cursor-pointer"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-primary-container"></span>
                  <span className="font-label-sm text-label-sm text-on-surface font-semibold tracking-wide">
                    Lacy Smashed Edges
                  </span>
                </button>

                {/* Micro Hotspot 3: Signature Glaze */}
                <button
                  onClick={() => setActiveHotspot(activeHotspot === 'glaze' ? null : 'glaze')}
                  className="absolute top-1/3 -right-2 z-20 hidden sm:flex items-center gap-space-xs bg-surface-container-highest/95 backdrop-blur-md px-space-sm py-1.5 rounded-full shadow-2xl hover:scale-105 transition-transform cursor-pointer"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-tertiary"></span>
                  <span className="font-label-sm text-label-sm text-on-surface font-semibold tracking-wide">
                    Signature Zonk Glaze
                  </span>
                </button>

                {/* Hotspot Info Bubble */}
                {activeHotspot && (
                  <div className="absolute bottom-2 left-4 right-4 z-30 p-3 bg-surface-container-high/95 backdrop-blur-md rounded-xl border border-secondary/30 shadow-2xl animate-in zoom-in-95">
                    <div className="flex items-center justify-between">
                      <span className="font-label-md text-label-md text-secondary font-bold">
                        {hotspotDetails[activeHotspot].title}
                      </span>
                      <button
                        onClick={() => setActiveHotspot(null)}
                        className="text-outline hover:text-on-surface"
                      >
                        <span className="material-symbols-outlined text-[16px]">close</span>
                      </button>
                    </div>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-1">
                      {hotspotDetails[activeHotspot].desc}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LIVE SIZZLE METRIC BAR & TICKER */}
      <section className="w-full bg-surface-container-low py-space-sm overflow-hidden border-y border-surface-container-highest/50">
        <div className="max-w-[1280px] mx-auto px-margin flex items-center justify-between gap-gutter overflow-x-auto whitespace-nowrap py-1">
          <div className="flex items-center gap-space-xs text-secondary">
            <span className="material-symbols-outlined text-[18px]">skillet</span>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface font-semibold">
              Cast-Iron Seared at 450°F
            </span>
          </div>
          <div className="h-4 w-px bg-surface-container-highest"></div>
          <div className="flex items-center gap-space-xs text-primary">
            <span className="material-symbols-outlined text-[18px]">verified</span>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface font-semibold">
              100% Halal Certified Wagyu
            </span>
          </div>
          <div className="h-4 w-px bg-surface-container-highest"></div>
          <div className="flex items-center gap-space-xs text-tertiary">
            <span className="material-symbols-outlined text-[18px]">bakery_dining</span>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface font-semibold">
              Baked Daily Brioche Buns
            </span>
          </div>
          <div className="h-4 w-px bg-surface-container-highest"></div>
          <div className="flex items-center gap-space-xs text-secondary">
            <span className="material-symbols-outlined text-[18px]">local_shipping</span>
            <span className="font-label-sm text-label-sm uppercase tracking-wider text-on-surface font-semibold">
              Direct Ghost-Kitchen Hubs
            </span>
          </div>
        </div>
      </section>

      {/* BESTSELLER SPOTLIGHT GRID */}
      <section className="w-full max-w-[1280px] mx-auto px-margin py-space-xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <div className="inline-flex items-center gap-space-xs text-secondary font-label-md text-label-md tracking-wider uppercase mb-space-xs">
              <span className="material-symbols-outlined text-[18px]">stars</span>
              <span>Crowd Favorites</span>
            </div>
            <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface uppercase tracking-tight">
              Bestseller Spotlight
            </h2>
            <p className="font-body-md text-body-md text-outline mt-1 max-w-lg">
              Mastercrafted smash patties engineered with golden caramelized borders, rich umami blends, and fresh house pickles.
            </p>
          </div>

          {/* Quick Filter Pills */}
          <div className="flex items-center gap-space-xs p-1 bg-surface-container-high rounded-full self-start md:self-auto">
            <button
              onClick={() => setBestsellerFilter('all')}
              className={`px-space-md py-space-xs rounded-full font-label-md text-label-md font-bold transition-all ${
                bestsellerFilter === 'all'
                  ? 'bg-secondary text-on-secondary shadow'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              All Smashes
            </button>
            <button
              onClick={() => setBestsellerFilter('beef')}
              className={`px-space-md py-space-xs rounded-full font-label-md text-label-md transition-all ${
                bestsellerFilter === 'beef'
                  ? 'bg-secondary text-on-secondary font-bold shadow'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Double Beef
            </button>
            <button
              onClick={() => setBestsellerFilter('chicken')}
              className={`px-space-md py-space-xs rounded-full font-label-md text-label-md transition-all ${
                bestsellerFilter === 'chicken'
                  ? 'bg-secondary text-on-secondary font-bold shadow'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Crispy Chicken
            </button>
          </div>
        </div>

        {/* 4 SIGNATURE BURGER CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {spotlightItems.map((item) => (
            <div
              key={item.id}
              className="group relative flex flex-col justify-between bg-surface-container-low rounded-xl p-space-md shadow-md hover:shadow-[0_16px_36px_-8px_rgba(252,89,58,0.25)] transition-all duration-300 border border-surface-container-high/40 hover:border-secondary/40"
            >
              <div>
                {/* Badge and Spice Meter */}
                <div className="flex items-center justify-between mb-space-sm">
                  <span
                    className={`px-space-xs py-0.5 rounded-full font-label-sm text-label-sm font-bold ${
                      item.badgeType === 'error'
                        ? 'bg-error-container text-on-error-container'
                        : item.badgeType === 'primary'
                        ? 'bg-primary-container text-on-primary-container'
                        : item.badgeType === 'tertiary'
                        ? 'bg-surface-container-highest text-tertiary'
                        : 'bg-surface-container-highest text-secondary'
                    }`}
                  >
                    {item.badge}
                  </span>
                  <div
                    className="flex items-center text-primary-container"
                    title={`Heat level: ${item.heatLevel}`}
                  >
                    <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                    {item.heatLevel !== 'mild' && (
                      <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                    )}
                    {item.heatLevel === 'inferno' && (
                      <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                    )}
                  </div>
                </div>

                {/* Product Image */}
                <div className="relative w-full h-48 rounded-lg overflow-hidden flex items-center justify-center bg-surface-container mb-space-md">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={item.name}
                    src={item.imageUrl}
                  />
                  <button
                    onClick={() => onOpenCustomizer(item)}
                    className="absolute bottom-2 right-2 px-2.5 py-1 rounded-full bg-surface-dim/85 backdrop-blur-sm text-secondary hover:text-on-surface font-label-sm text-label-sm flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <span className="material-symbols-outlined text-[14px]">tune</span>
                    <span>Customize</span>
                  </button>
                </div>

                <div className="flex items-center gap-1 text-tertiary mb-1">
                  <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  <span className="font-label-sm text-label-sm font-bold text-on-surface">{item.rating}</span>
                  <span className="font-body-sm text-body-sm text-outline">({item.reviewCount} reviews)</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold uppercase tracking-tight">
                  {item.name}
                </h3>
                <p className="font-body-sm text-body-sm text-outline mt-1 line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="pt-space-md flex items-center justify-between mt-space-sm border-t border-surface-container-high/40">
                <div>
                  <span className="font-label-sm text-label-sm text-outline">Price</span>
                  <p className="font-headline-sm text-headline-sm text-secondary font-extrabold">
                    Rp {item.price.toLocaleString('id-ID')}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => onOpenCustomizer(item)}
                    aria-label="Customize"
                    title="Customize Patty & Bun"
                    className="w-10 h-10 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-secondary flex items-center justify-center transition-colors"
                  >
                    <span className="material-symbols-outlined text-[18px]">tune</span>
                  </button>
                  <button
                    onClick={() => {
                      onAddToCart(item);
                      onShowToast(`Added 1x ${item.name} to your tray!`);
                    }}
                    aria-label={`Add ${item.name} to order`}
                    className="flex items-center justify-center w-11 h-11 rounded-full bg-primary-container text-on-primary-container hover:bg-secondary hover:text-on-secondary transition-all shadow-md active:scale-90"
                  >
                    <span className="material-symbols-outlined text-[20px]">add_shopping_cart</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY BURGERZONK: 3 VALUE PROPOSITION PILLARS */}
      <section className="w-full bg-surface-container-low py-space-xl my-space-lg border-y border-surface-container-highest/40">
        <div className="max-w-[1280px] mx-auto px-margin">
          <div className="text-center max-w-2xl mx-auto mb-space-xl">
            <span className="font-label-md text-label-md text-primary uppercase tracking-widest font-bold">
              The Sizzle Standard
            </span>
            <h2 className="font-headline-lg text-headline-lg font-extrabold text-on-surface uppercase tracking-tight mt-space-xs">
              Why burgerzonk Dominates the Game
            </h2>
            <p className="font-body-md text-body-md text-outline mt-space-xs">
              No frozen mystery meat. No soggy buns. Just pure culinary grit, searing cast-iron heat, and unapologetic attitude.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Pillar 1 */}
            <div className="bg-surface-container rounded-xl p-space-lg flex flex-col gap-space-sm relative overflow-hidden group hover:bg-surface-container-high transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-space-xs">
                <span className="material-symbols-outlined text-[32px]">workspace_premium</span>
              </div>
              <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">
                01 // Quality Cut
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold uppercase">
                100% Australian Wagyu Beef
              </h3>
              <p className="font-body-sm text-body-sm text-outline">
                Ethically raised, grain-fed Angus &amp; Wagyu blend ground fresh every morning. Zero fillers, no preservatives, strictly prime marbling.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="bg-surface-container rounded-xl p-space-lg flex flex-col gap-space-sm relative overflow-hidden group hover:bg-surface-container-high transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-primary-container/10 flex items-center justify-center text-primary-container mb-space-xs">
                <span className="material-symbols-outlined text-[32px]">science</span>
              </div>
              <span className="font-label-sm text-label-sm text-primary font-bold tracking-wider uppercase">
                02 // Flavor Engineering
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold uppercase">
                Secret 14-Spice Dry Rub
              </h3>
              <p className="font-body-sm text-body-sm text-outline">
                A proprietary seasoning cascade combining smoked paprika, roasted garlic, black peppercorn, and umami yeast that triggers instant addiction.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="bg-surface-container rounded-xl p-space-lg flex flex-col gap-space-sm relative overflow-hidden group hover:bg-surface-container-high transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-tertiary/10 flex items-center justify-center text-tertiary mb-space-xs">
                <span className="material-symbols-outlined text-[32px]">flatware</span>
              </div>
              <span className="font-label-sm text-label-sm text-tertiary font-bold tracking-wider uppercase">
                03 // Precision Technique
              </span>
              <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold uppercase">
                Smashed-To-Order Freshness
              </h3>
              <p className="font-body-sm text-body-sm text-outline">
                Pressed with steel irons onto blazing chrome surfaces. This locks in hyper-concentrated juices while creating the hallmark crispy lace skirt.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER REVIEWS & SOCIAL PROOF */}
      <section className="w-full max-w-[1280px] mx-auto px-margin py-space-xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-space-lg mb-space-lg">
          <div>
            <span className="font-label-md text-label-md text-secondary uppercase font-bold tracking-wider">
              Social Proof
            </span>
            <h2 className="font-headline-lg text-headline-lg font-extrabold text-on-surface uppercase tracking-tight mt-1">
              Loved by 12,000+ Sizzle Fanatics
            </h2>
          </div>

          {/* Trust Badges Summary */}
          <div className="flex items-center gap-space-md bg-surface-container-high px-space-md py-space-sm rounded-2xl">
            <div className="flex -space-x-2">
              <img
                className="w-9 h-9 rounded-full object-cover ring-2 ring-surface"
                alt="Avatar"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTcsNNNGsBsUShNacTmLe1vt6OITKTwEcJSQ_oH6zfdSESXERSMcfqSzkxigeezGNAY1tJMipspEzm-IVJPJ60cZkRRXy2rzXx_iHGWqkmmOJvZAISg8xF5I03MmZ9iYRGlhqB9XPjSgkyxUYCLmiI3935zrTKwXAft8xZmbR3gchiI63kPtAXDGCWtxG7UTG2j1w2za7fIfsvnUskZ5SMBKQIZ_x6sEj2W2ogYoODpsnew3LXq0GR"
              />
              <img
                className="w-9 h-9 rounded-full object-cover ring-2 ring-surface"
                alt="Avatar"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCORgskj46d3yUyJ6LIOGnTFf8zg4oikzYIElgqqkjYK2z6UkALBdmLnoIkRSiRN6AAnnTvr3WJS5_ZCTidTUbO4JbwYFeuEL9xnx9EwggO0ZcLGNMA6hdepfN7nfcdU0hckGJBCFq4yWIg5s4Z0ZAJ33k4p9Y4-zi-XBRL3Zn83LCkouGj6DoC7PvAASL5PrOzkFfXAxX4p8rk2HXCz4X8GFpNeve-PftLLd7SuZdPFG0Gp53n9_9F"
              />
              <img
                className="w-9 h-9 rounded-full object-cover ring-2 ring-surface"
                alt="Avatar"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCr95nfvPm8WAXqlxu1Rmhw969jSehWoQTXD5ic3QnqYH-9x3NyQ5oI-f_f_b_LQrROmC9-UsXhLhzIpobZR-aYubmycIA8sx-mBOkfUzxBRZeRhoTMwRuAKBf8ckNc2K_JKFpS4Go26kp6fp6w-8tt6wAcyd35kLGXGkuOPhLwo27v6ChpcLXlOkgPdGE6XE8Xq0skE6kCrniJ6gvwAyUBfl1FCmci1__DqbgXsVQj_QHq6tIJ_47Y"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center text-tertiary text-xs">
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
              </div>
              <span className="font-label-sm text-label-sm text-on-surface font-semibold">
                4.9/5 Overall Rating (Google &amp; GoFood)
              </span>
            </div>
          </div>
        </div>

        {/* Review Cards Rail */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-space-sm">
                <div className="flex text-tertiary">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                </div>
                <span className="font-label-sm text-label-sm text-outline">2 days ago</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant italic">
                “Hands down the crunchiest lacy smash edges in the entire city. The Zonk Volcano genuinely cleared my sinuses and satisfied every craving. Delivered in 18 minutes flat.”
              </p>
            </div>
            <div className="flex items-center gap-space-sm pt-space-md mt-space-sm">
              <div className="w-10 h-10 rounded-full bg-secondary-container text-on-secondary font-headline-sm text-headline-sm flex items-center justify-center font-bold">
                R
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-label-md text-on-surface font-bold">Rangga Pratama</span>
                <span className="font-label-sm text-label-sm text-outline">Verified Eater • Senopati</span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-space-sm">
                <div className="flex text-tertiary">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                </div>
                <span className="font-label-sm text-label-sm text-outline">Yesterday</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant italic">
                “The Truffle Beast Smash ruined all other burgers for me. The balance between the earthy truffle aioli and the buttery brioche bun is pure perfection. Late night order arrived piping hot!”
              </p>
            </div>
            <div className="flex items-center gap-space-sm pt-space-md mt-space-sm">
              <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container font-headline-sm text-headline-sm flex items-center justify-center font-bold">
                A
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-label-md text-on-surface font-bold">Alya Wardhani</span>
                <span className="font-label-sm text-label-sm text-outline">Food Stylist • Kemang</span>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-space-lg flex flex-col justify-between shadow-sm">
            <div>
              <div className="flex items-center justify-between mb-space-sm">
                <div className="flex text-tertiary">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                  ))}
                </div>
                <span className="font-label-sm text-label-sm text-outline">4 days ago</span>
              </div>
              <p className="font-body-md text-body-md text-on-surface-variant italic">
                “The Smokey Baconator is gigantic. That caramelized beef bacon ribbon combined with the smash patty was absurdly juicy. Packaging kept everything intact without getting soggy!”
              </p>
            </div>
            <div className="flex items-center gap-space-sm pt-space-md mt-space-sm">
              <div className="w-10 h-10 rounded-full bg-tertiary-container text-on-tertiary-container font-headline-sm text-headline-sm flex items-center justify-center font-bold">
                B
              </div>
              <div className="flex flex-col">
                <span className="font-label-md text-label-md text-on-surface font-bold">Bimo Santoso</span>
                <span className="font-label-sm text-label-sm text-outline">Burger Reviewer • SCBD</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER: APP DOWNLOAD & ZONK CLUB REWARDS */}
      <section className="w-full max-w-[1280px] mx-auto px-margin pb-space-xl">
        <div className="relative bg-gradient-to-r from-surface-container-high via-surface-container to-surface-container-low rounded-2xl p-space-lg md:p-space-xl overflow-hidden shadow-2xl border border-surface-container-highest">
          <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-primary-container/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center relative z-10">
            <div className="lg:col-span-8 flex flex-col gap-space-sm">
              <div className="inline-flex items-center gap-space-xs text-secondary font-label-sm text-label-sm font-bold uppercase tracking-wider">
                <span className="material-symbols-outlined text-[18px]">loyalty</span>
                <span>Join the burgerzonk VIP Club</span>
              </div>
              <h2 className="font-headline-lg text-headline-lg font-black uppercase text-on-surface tracking-tight">
                Get 20% Off Your First Midnight Sizzle Order
              </h2>
              <p className="font-body-md text-body-md text-outline max-w-xl">
                Download our app to unlock private secret drops, earn free smash burgers on every 5th checkout, and track real-time delivery scooters on a live heat map.
              </p>
              <div className="flex flex-wrap items-center gap-space-md pt-space-sm">
                <button
                  onClick={() => onShowToast('iOS App Store link copied: burgerzonk app v2.4')}
                  className="inline-flex items-center gap-space-sm bg-surface-container-lowest px-space-md py-space-sm rounded-xl hover:bg-surface-dim transition-colors shadow"
                >
                  <span className="material-symbols-outlined text-[28px] text-on-surface">phone_iphone</span>
                  <div className="flex flex-col text-left">
                    <span className="font-label-sm text-label-sm text-outline leading-tight">Download on the</span>
                    <span className="font-label-md text-label-md text-on-surface font-bold leading-tight">Apple App Store</span>
                  </div>
                </button>
                <button
                  onClick={() => onShowToast('Google Play Store link: burgerzonk mobile')}
                  className="inline-flex items-center gap-space-sm bg-surface-container-lowest px-space-md py-space-sm rounded-xl hover:bg-surface-dim transition-colors shadow"
                >
                  <span className="material-symbols-outlined text-[28px] text-on-surface">shop</span>
                  <div className="flex flex-col text-left">
                    <span className="font-label-sm text-label-sm text-outline leading-tight">Get it on</span>
                    <span className="font-label-md text-label-md text-on-surface font-bold leading-tight">Google Play</span>
                  </div>
                </button>
              </div>
            </div>

            {/* QR Code and Mobile Card Showcase */}
            <div className="lg:col-span-4 flex items-center justify-center lg:justify-end">
              <div
                onClick={() => onShowToast('QR Code scanned! App downloaded.')}
                className="bg-surface-container-highest/80 backdrop-blur-md p-space-md rounded-2xl flex items-center gap-space-md shadow-xl cursor-pointer hover:scale-105 transition-transform"
              >
                <div className="w-24 h-24 bg-on-surface p-2 rounded-lg flex items-center justify-center">
                  <svg className="w-full h-full text-surface" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M2 2h8v8H2V2zm2 2v4h4V4H4zm10-2h8v8h-8V2zm2 2v4h4V4h-4zM2 14h8v8H2v-8zm2 2v4h4v-4H4zm14 2h2v4h-2v-4zm-4-2h2v2h-2v-2zm4-2h4v2h-4v-2zm-2 4h2v2h-2v-2zm-2 2h2v2h-2v-2z"></path>
                  </svg>
                </div>
                <div className="flex flex-col">
                  <span className="font-label-sm text-label-sm text-secondary font-bold uppercase">Scan with camera</span>
                  <span className="font-headline-sm text-headline-sm text-on-surface font-bold">Fast Order</span>
                  <span className="font-body-sm text-body-sm text-outline">Direct delivery route</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

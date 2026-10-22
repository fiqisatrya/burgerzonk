import React from 'react';
import { MenuItem, PageRoute } from '../types';

interface SpecialCombosPageProps {
  onNavigate: (route: PageRoute) => void;
  onAddToCart: (item: MenuItem) => void;
  onShowToast: (message: string) => void;
}

export const SpecialCombosPage: React.FC<SpecialCombosPageProps> = ({
  onNavigate,
  onAddToCart,
  onShowToast,
}) => {
  const combos: MenuItem[] = [
    {
      id: 'combo-midnight-zonk',
      name: 'Midnight Zonk Combo Box',
      category: 'combos',
      price: 102000,
      originalPrice: 128000,
      description:
        'Double Smash Butter Bun + Seasoned Cajun Fries + 2 Signature Dips + Cold Brew Lemon Tea in signature black street food box.',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBvIoyOlBph7_NdOMR1A0ef2MDCh8Gshc2rmmidIbqDD1OhOKQTt_GqH7eNO9gpePW2OXWoIlofXNo_07KDitSzPuYxcQPN_no31ZBfRq38bMdqFf64k65pBW-9DUJ4mHFFUxTUZ_H4Ho4r81f4z18-JAml8HxEySH_dGTffhMjCG126GD8INC0MV3dbQH2bp-a19EynlIIIN948IHZmXSl7TBlP6-fJWX_FhLD5ClcPf2vsM9Kq2UA',
      badge: 'POPULAR COMBO',
      badgeType: 'primary',
      calories: 1340,
      rating: 4.97,
      reviewCount: 1530,
      heatLevel: 'mild',
      isHalal: true,
      isCheeseHeavy: true,
      ingredients: ['Double Smash Bun', 'Cajun Fries', '2x Dips', 'Lemon Tea'],
    },
    {
      id: 'combo-alleyway-duo',
      name: 'The Alleyway Duo Pack',
      category: 'combos',
      price: 165000,
      originalPrice: 195000,
      description:
        '2x The Zonk Volcano Burgers, 1x Truffle Zonk Dirty Fries, 2x Salted Caramel PB Shakes. Perfect late-night feast for two.',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDO7KUrOjHSL3CYpvM49B8qgfKeDIKQ9anVTsVQ26Nslf8ZOQd-GP_mMIDqgx-2bCWhyS-OEYiCq8olyAPGKxdNSw_CWu2qjtHQPnTWTsZsHwPHMQSJmaoZY1Ox8CIDRfz8EqDLjrNWJo82CZmrLiYqxryPL12wSzEWvg5Hx4pei8DK1WVxBdolgoQqzNEcBQIaYxBbs1B_3fGGpkhdL99CRv5e3GkaIGsOEmuO0WJzP5Z5dcmTJ8HP',
      badge: 'DUO VALUE',
      badgeType: 'secondary',
      calories: 2200,
      rating: 4.99,
      reviewCount: 890,
      heatLevel: 'spicy',
      isHalal: true,
      isCheeseHeavy: true,
      ingredients: ['2x Volcano Burgers', 'Truffle Fries', '2x PB Shakes'],
    },
    {
      id: 'combo-truffle-carnivore',
      name: 'The Truffle Carnivore Set',
      category: 'combos',
      price: 139000,
      originalPrice: 160000,
      description:
        'Truffle Beast Smash + Extra Smoked Beef Bacon + Truffle Dirty Fries + Smoked Truffle Mayo side + Cold Brew Cola.',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuABZMND_DvRqxhPi0k3L3WtNWQGQMyg5efhOwq0LP6ahwMsYPrOdbALVjIv4CZnxtg1iT35bkCxKrWelZ6_sFX-oVFaH50A0t5A4rEvxIaYQolEJyC3-XUyS2EJ7OZ_KwYNHHtubyY-md4jTtPcwiWqT9G2PtJJqMpUxhWI10Iq0XIpxkPJ5dK7NznbVPs3p4UoNdvuvlWNTofDzk6ejD4c0PEGf25M35c7XekMhwTZYsLygPL5qi8a',
      badge: 'GOURMET DROP',
      badgeType: 'tertiary',
      calories: 1490,
      rating: 4.95,
      reviewCount: 620,
      heatLevel: 'mild',
      isHalal: true,
      isCheeseHeavy: true,
      ingredients: ['Truffle Beast Smash', 'Bacon Weave', 'Truffle Mayo', 'Cold Drink'],
    },
    {
      id: 'combo-ghost-pepper-challenge',
      name: 'Ghost Pepper Challenge Box',
      category: 'combos',
      price: 119000,
      originalPrice: 140000,
      description:
        'Flaming Truffle Inferno + Level 3 Ghost Relish + Firecracker Mac Bites + Chilled Madagascar Vanilla Shake (survival fire extinguisher).',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuDq6daOPQSbQTVm51cxJiji6roPUubKD3ge_36ln7yVknFObKI9jO84XSboyCE9oco5JbiWkrVV5sjDHz7WIQ300tapDB3CuHqTzJprmnLNI0dvHRcTHSpntBFxPu8ZOifX1EF_MDdsLRJ8BXE4SilkPV_ZbgtLjkc0wSOqWWQaG71g2uLRNaOmbeo0Pa8HTyxgGwKjN0udtEJbcRQNQrBCH1kY95o-p61gofl_w0i4Y42NsPuqlRKm',
      badge: 'EXTREME HEAT 💀',
      badgeType: 'error',
      calories: 1580,
      rating: 4.88,
      reviewCount: 430,
      heatLevel: 'inferno',
      isHalal: true,
      isCheeseHeavy: true,
      ingredients: ['Inferno Burger', 'Firecracker Bites', 'Ghost Relish', 'Milk Shake'],
    },
  ];

  return (
    <div className="w-full bg-surface min-h-screen text-on-surface py-space-xl">
      <div className="max-w-[1280px] mx-auto px-margin">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
          <div>
            <div className="inline-flex items-center gap-space-xs text-secondary font-label-md text-label-md uppercase tracking-wider mb-space-xs font-bold">
              <span className="material-symbols-outlined text-[18px]">lock_open_right</span>
              <span>Limited Full Moon &amp; Midnight Sets</span>
            </div>
            <h1 className="font-headline-lg text-headline-lg font-extrabold uppercase text-on-surface tracking-tight">
              Special Combos &amp; Secret Boxes
            </h1>
            <p className="font-body-md text-body-md text-outline mt-1 max-w-xl">
              Engineered bundle configurations curated for studio sessions, late night hunger attacks, and flavor purists.
            </p>
          </div>

          <button
            onClick={() => onNavigate('menu-and-order')}
            className="px-space-lg py-2.5 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-md text-label-md transition-colors flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">restaurant_menu</span>
            <span>View Full Menu</span>
          </button>
        </div>

        {/* Combo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mb-space-xl">
          {combos.map((combo) => (
            <div
              key={combo.id}
              className="rounded-2xl bg-surface-container overflow-hidden shadow-xl border border-surface-container-highest/60 hover:border-secondary/40 transition-all flex flex-col justify-between"
            >
              <div className="relative w-full h-64 overflow-hidden bg-surface-container-lowest">
                <img
                  src={combo.imageUrl}
                  alt={combo.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
                <span
                  className={`absolute top-3 left-3 px-3 py-1 rounded-full font-label-sm text-label-sm font-bold shadow-md ${
                    combo.badgeType === 'error'
                      ? 'bg-error-container text-on-error-container'
                      : combo.badgeType === 'tertiary'
                      ? 'bg-tertiary text-on-tertiary'
                      : 'bg-primary-container text-on-primary-container'
                  }`}
                >
                  {combo.badge}
                </span>

                <div className="absolute top-3 right-3 bg-surface-dim/80 backdrop-blur-md px-2.5 py-1 rounded-full text-outline font-label-sm text-label-sm flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">whatshot</span>
                  <span>{combo.calories} kcal</span>
                </div>
              </div>

              <div className="p-space-lg flex flex-col flex-1 justify-between gap-space-md">
                <div>
                  <div className="flex items-start justify-between gap-space-sm mb-1">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">{combo.name}</h3>
                    <div className="flex flex-col items-end">
                      <span className="font-headline-sm text-headline-sm text-secondary font-extrabold whitespace-nowrap">
                        Rp {combo.price.toLocaleString('id-ID')}
                      </span>
                      {combo.originalPrice && (
                        <span className="font-body-sm text-body-sm line-through text-outline">
                          Rp {combo.originalPrice.toLocaleString('id-ID')}
                        </span>
                      )}
                    </div>
                  </div>

                  <p className="font-body-md text-body-md text-outline mt-1">{combo.description}</p>

                  <div className="flex flex-wrap gap-1.5 mt-space-md">
                    {combo.ingredients.map((ing, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-md bg-surface-container-high text-on-surface font-label-sm text-label-sm"
                      >
                        ✓ {ing}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-space-md flex items-center justify-between border-t border-surface-container-high/60">
                  <div className="flex items-center gap-1 text-tertiary">
                    <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="font-label-sm text-label-sm text-on-surface font-bold">{combo.rating}</span>
                    <span className="font-body-sm text-body-sm text-outline">({combo.reviewCount}+ ordered)</span>
                  </div>

                  <button
                    onClick={() => {
                      onAddToCart(combo);
                      onShowToast(`Added 1x ${combo.name} to tray!`);
                    }}
                    className="px-space-lg py-2.5 rounded-full bg-primary-container text-on-primary-container hover:bg-secondary hover:text-on-secondary font-label-md text-label-md transition-all shadow-md active:scale-95 font-bold flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-[18px]">add_shopping_cart</span>
                    <span>Grab Combo Box</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

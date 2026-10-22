import React, { useState } from 'react';
import { PageRoute } from '../types';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  deliveryLocation: string;
  onChangeLocation: (loc: string) => void;
  onSearch: (query: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  cartCount,
  deliveryLocation,
  onChangeLocation,
  onSearch,
}) => {
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const locations = [
    'Jakarta Selatan',
    'Senopati Flagship',
    'Kemang Smash Lab',
    'PIK Seaside Hub',
    'Canggu Sunset Bar (Bali)',
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      onSearch(searchValue.trim());
      if (currentRoute !== 'menu-and-order') {
        onNavigate('menu-and-order');
      }
    }
  };

  const navLinks: { route: PageRoute; label: string }[] = [
    { route: 'home', label: 'Home' },
    { route: 'menu-and-order', label: 'Menu & Order' },
    { route: 'special-combos', label: 'Special Combos' },
    { route: 'about-us', label: 'About Us' },
    { route: 'reviews', label: 'Reviews' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-surface/90 backdrop-blur-xl shadow-[0_4px_20px_rgba(0,0,0,0.45)] border-b border-surface-container-high/60">
      <div className="h-20 max-w-[1280px] mx-auto px-margin flex items-center justify-between gap-gutter">
        {/* Brand & Delivery Location Zone */}
        <div className="flex items-center gap-space-lg">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-space-sm text-left group focus:outline-none -ml-30"
          >
            <img
              alt="burgerzonk Logo"
              className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCv386V_yGZxyklRuPYsW0eBiUL_a5aAHM1dZXxQdAi39bPfwx1J23JSE0FWwumebzY3ZAu6NY4iKLYDnKJZyVCSizAirf81rwEzQq2zUig7J0B4YLKM3jjOBjF6kRH8D1hHVhJfkceEftTZKXYTu77YvvFU7ep0I0WGDRprdbOJiMmH96oudfmbQWPqU0gR1iuu1me8VcOx_o9WbpkdqntA37AAvt4827n9OHJL4Jx7fJiKihSoUiL"
            />
            <span className="font-headline-sm text-headline-sm uppercase tracking-tight text-primary-fixed">
              burgerzonk
            </span>
          </button>

          {/* Deliver to Selector */}
          <div className="relative hidden xl:block">
            <button
              onClick={() => setShowLocationDropdown(!showLocationDropdown)}
              className="flex items-center gap-space-xs px-space-sm py-space-xs rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant transition-colors"
            >
              <span className="material-symbols-outlined text-secondary text-[18px]">location_on</span>
              <div className="flex flex-col text-left">
                <span className="font-label-sm text-label-sm text-secondary">Deliver to:</span>
                <span className="font-label-md text-label-md text-on-surface truncate max-w-[120px]">
                  {deliveryLocation}
                </span>
              </div>
              <span className="material-symbols-outlined text-[16px] text-on-surface-variant">
                keyboard_arrow_down
              </span>
            </button>

            {showLocationDropdown && (
              <div className="absolute left-0 mt-2 w-56 rounded-xl bg-surface-container shadow-2xl border border-surface-container-highest p-1.5 z-50">
                <div className="px-3 py-1.5 font-label-sm text-label-sm text-outline uppercase tracking-wider">
                  Select Kitchen Hub
                </div>
                {locations.map((loc) => (
                  <button
                    key={loc}
                    onClick={() => {
                      onChangeLocation(loc);
                      setShowLocationDropdown(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg font-body-sm text-body-sm transition-colors flex items-center justify-between ${
                      deliveryLocation === loc
                        ? 'bg-secondary/20 text-secondary font-bold'
                        : 'text-on-surface hover:bg-surface-container-high'
                    }`}
                  >
                    <span>{loc}</span>
                    {deliveryLocation === loc && (
                      <span className="material-symbols-outlined text-secondary text-[16px]">check</span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Center Navigation Links */}
        <nav className="hidden lg:flex items-center gap-space-xs bg-surface-container-low p-1.5 rounded-full">
          {navLinks.map((link) => {
            const isActive = currentRoute === link.route;
            return (
              <button
                key={link.route}
                onClick={() => onNavigate(link.route)}
                className={`px-space-md py-space-xs rounded-full font-label-md text-label-md transition-all ${
                  isActive
                    ? 'bg-primary-container text-on-primary-container shadow-sm font-bold'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Search + Cart Tray + Chef Profile */}
        <div className="flex items-center gap-space-md">
          {/* Search Box */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex items-center bg-surface-container-high rounded-full px-space-md py-space-xs w-48 focus-within:w-60 focus-within:ring-1 focus-within:ring-secondary transition-all"
          >
            <span className="material-symbols-outlined text-outline text-[20px] mr-space-xs">search</span>
            <input
              type="text"
              value={searchValue}
              onChange={(e) => {
                setSearchValue(e.target.value);
                onSearch(e.target.value);
              }}
              placeholder="Search burgers..."
              className="bg-transparent border-0 outline-none w-full font-body-sm text-body-sm text-on-surface placeholder:text-outline"
            />
          </form>

          {/* Cart Bag Icon with Live Badge Counter */}
          <button
            onClick={() => onNavigate('cart-checkout')}
            aria-label="View shopping bag"
            className="relative flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-high hover:bg-surface-container-highest transition-colors active:scale-95"
          >
            <span className="material-symbols-outlined text-on-surface text-[22px]">local_mall</span>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-secondary text-on-secondary font-label-sm text-label-sm flex items-center justify-center font-bold shadow-md animate-in fade-in zoom-in duration-200">
                {cartCount}
              </span>
            )}
          </button>

          {/* Chef Maya Profile Lockup */}
          <div
            onClick={() => onNavigate('about-us')}
            title="Chef Maya - Kitchen Mastermind"
            className="hidden sm:flex items-center gap-space-xs pl-space-xs cursor-pointer group"
          >
            <img
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover ring-2 ring-primary-container group-hover:scale-105 transition-transform"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUPEbDjzworxx50YNu-Ub388wiwce78YeTJNzjTsUZpW2pReD3hcmBRL01b3hykPEOkF0Fs2b6_OqPzT31iz5qVMwmvawW28B72hc5xSBlR7ljiNlJ4w9heMXkfxoFsv02Ocs5y1kBwCAtsoaV-BDc9zcK43q8fhbdW6OrE20Xm7wTrZ-Cn1YmRszGDJuoc9y11j_Z6kS55hH5ahAOb_krwnvqQm57g_BS8PSpGATEpM_Ni0iU13YI"
            />
            <span className="hidden xl:block font-label-md text-label-md text-on-surface group-hover:text-secondary transition-colors">
              Chef Maya
            </span>
          </div>

          {/* Mobile Navigation Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface"
          >
            <span className="material-symbols-outlined text-[22px]">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-b border-surface-container-highest px-margin py-space-md flex flex-col gap-space-sm animate-in slide-in-from-top-3">
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="flex items-center bg-surface-container-high rounded-full px-space-md py-2 mb-2">
            <span className="material-symbols-outlined text-outline text-[20px] mr-space-xs">search</span>
            <input
              type="text"
              value={searchValue}
              onChange={(e) => {
                setSearchValue(e.target.value);
                onSearch(e.target.value);
              }}
              placeholder="Search burgers, combos, sides..."
              className="bg-transparent border-0 outline-none w-full font-body-sm text-body-sm text-on-surface"
            />
          </form>

          {/* Links */}
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.route}
                onClick={() => {
                  onNavigate(link.route);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-4 py-2.5 rounded-xl font-label-md text-label-md flex items-center justify-between ${
                  currentRoute === link.route
                    ? 'bg-primary-container text-on-primary-container font-bold'
                    : 'text-on-surface-variant hover:bg-surface-container-high'
                }`}
              >
                <span>{link.label}</span>
                <span className="material-symbols-outlined text-[16px]">chevron_right</span>
              </button>
            ))}
            <button
              onClick={() => {
                onNavigate('cart-checkout');
                setMobileMenuOpen(false);
              }}
              className="text-left px-4 py-2.5 rounded-xl font-label-md text-label-md text-secondary hover:bg-surface-container-high flex items-center justify-between"
            >
              <span>Review & Checkout ({cartCount} items)</span>
              <span className="material-symbols-outlined text-[16px]">shopping_bag</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

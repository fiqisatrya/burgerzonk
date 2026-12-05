import React, { useState } from 'react';
import { ChevronDown, MapPin, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { PageRoute } from '../types';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  deliveryLocation: string;
  onChangeLocation: (loc: string) => void;
  onSearch: (query: string) => void;
}

const navLinks: { route: PageRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'menu-and-order', label: 'Menu' },
  { route: 'special-combos', label: 'Secret menu' },
  { route: 'about-us', label: 'Our story' },
  { route: 'reviews', label: 'Reviews' },
];

const locations = [
  'Jakarta Selatan',
  'Senopati Flagship',
  'Kemang Smash Lab',
  'PIK Seaside Hub',
  'Canggu Sunset Bar (Bali)',
];

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  cartCount,
  deliveryLocation,
  onChangeLocation,
  onSearch,
}) => {
  const [searchValue, setSearchValue] = useState('');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchValue.trim();
    if (!query) return;
    onSearch(query);
    setMobileMenuOpen(false);
  };

  const navigate = (route: PageRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <button className="site-brand" onClick={() => navigate('home')} aria-label="Burgerzonk home">
          <span className="site-brand__mark">b<span>.</span></span>
          <span className="site-brand__word">burgerzonk</span>
        </button>

        <nav className="site-nav" aria-label="Main navigation">
          {navLinks.map(({ route, label }) => (
            <button
              aria-current={currentRoute === route ? 'page' : undefined}
              className={currentRoute === route ? 'is-active' : ''}
              key={route}
              onClick={() => navigate(route)}
            >
              {label}
            </button>
          ))}
        </nav>

        <div className="site-header__actions">
          <div className="site-location">
            <button
              aria-expanded={showLocationDropdown}
              className="site-location__trigger"
              onClick={() => setShowLocationDropdown((open) => !open)}
            >
              <MapPin size={16} />
              <span>{deliveryLocation}</span>
              <ChevronDown size={14} />
            </button>
            {showLocationDropdown && (
              <div className="site-location__menu">
                <p>Choose your kitchen</p>
                {locations.map((location) => (
                  <button
                    className={deliveryLocation === location ? 'is-selected' : ''}
                    key={location}
                    onClick={() => {
                      onChangeLocation(location);
                      setShowLocationDropdown(false);
                    }}
                  >
                    {location}
                  </button>
                ))}
              </div>
            )}
          </div>

          <form className="site-search" onSubmit={submitSearch} role="search">
            <Search size={16} aria-hidden="true" />
            <input
              aria-label="Search the menu"
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Find your fix"
              value={searchValue}
            />
          </form>

          <button
            aria-label={`View bag, ${cartCount} items`}
            className="site-bag"
            onClick={() => navigate('cart-checkout')}
          >
            <ShoppingBag size={19} />
            <span>Bag</span>
            {cartCount > 0 && <span className="site-bag__count">{cartCount}</span>}
          </button>

          <button
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="site-menu-toggle"
            onClick={() => setMobileMenuOpen((open) => !open)}
          >
            {mobileMenuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="site-mobile-menu">
          <form className="site-search site-search--mobile" onSubmit={submitSearch} role="search">
            <Search size={16} aria-hidden="true" />
            <input
              aria-label="Search the menu"
              onChange={(event) => setSearchValue(event.target.value)}
              placeholder="Find your fix"
              value={searchValue}
            />
          </form>
          <nav aria-label="Mobile navigation">
            {navLinks.map(({ route, label }) => (
              <button
                aria-current={currentRoute === route ? 'page' : undefined}
                key={route}
                onClick={() => navigate(route)}
              >
                {label}
              </button>
            ))}
            <button onClick={() => navigate('cart-checkout')}>Your bag · {cartCount} items</button>
          </nav>
          <div className="site-mobile-location">
            <MapPin size={16} />
            <span>Delivering to</span>
            <select
              aria-label="Delivery kitchen"
              onChange={(event) => onChangeLocation(event.target.value)}
              value={deliveryLocation}
            >
              {locations.map((location) => <option key={location}>{location}</option>)}
            </select>
          </div>
        </div>
      )}
    </header>
  );
};

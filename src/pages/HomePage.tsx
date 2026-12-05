import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight, Clock3, Flame, Plus, Star } from 'lucide-react';
import { MenuItem, PageRoute } from '../types';
import { MENU_ITEMS } from '../data/menuData';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onAddToCart: (item: MenuItem) => void;
  onOpenCustomizer: (item: MenuItem) => void;
  onShowToast: (message: string) => void;
}

const spotlightIds = [
  'the-zonk-volcano',
  'truffle-beast-smash',
  'smokey-baconator',
  'spicy-diablo-crisp',
];

const currency = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  maximumFractionDigits: 0,
});

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onAddToCart,
  onOpenCustomizer,
  onShowToast,
}) => {
  const [bestsellerFilter, setBestsellerFilter] = useState<'all' | 'beef' | 'chicken'>('all');
  const heroItem = MENU_ITEMS.find((item) => item.id === 'double-smash-butter-bun') ?? MENU_ITEMS[0];
  const spotlightItems = MENU_ITEMS.filter((item) => spotlightIds.includes(item.id)).filter((item) => {
    if (bestsellerFilter === 'beef') return !item.name.toLowerCase().includes('chicken');
    if (bestsellerFilter === 'chicken') return item.name.toLowerCase().includes('chicken');
    return true;
  });

  const addItem = (item: MenuItem) => {
    onAddToCart(item);
    onShowToast(`${item.name} added to your bag.`);
  };

  return (
    <div className="home-page">
      <section className="home-hero">
        <div className="home-hero__inner home-wrap">
          <div className="home-hero__copy">
            <p className="home-eyebrow">Jakarta's late-night smash house</p>
            <h1>Good food.<br /><em>Bad</em> decisions.</h1>
            <p className="home-hero__intro">
              A proper smash, a little extra sauce, and absolutely no plans to share. Made fresh,
              then at your door in 25 minutes.
            </p>
            <div className="home-hero__actions">
              <button className="home-button home-button--primary" onClick={() => onNavigate('menu-and-order')}>
                Get into the menu <ArrowRight size={17} />
              </button>
              <button className="home-link-button" onClick={() => onNavigate('about-us')}>
                Our kind of kitchen <ArrowDownRight size={17} />
              </button>
            </div>
            <div className="home-hero__proof">
              <div className="home-rating"><Star size={15} fill="currentColor" /> 4.9</div>
              <span>12,000+ happy cravings</span>
              <span className="home-proof-divider" />
              <span><Clock3 size={15} /> 25 min delivery</span>
            </div>
          </div>

          <div className="home-hero__visual">
            <div className="home-hero__image-wrap">
              <img src={heroItem.imageUrl} alt="Double smash burger with melted cheese and fresh toppings" />
            </div>
            <div className="home-hero__image-note">
              <span>01 / THE HOUSE FAVORITE</span>
              <strong>Double Smash<br />Butter Bun</strong>
              <button onClick={() => addItem(heroItem)} aria-label={`Add ${heroItem.name} to bag`}>
                <Plus size={19} />
              </button>
            </div>
            <div className="home-stamp" aria-label="Smashed fresh, never frozen">
              <span>SMASHED</span><strong>FRESH</strong><span>NEVER FROZEN</span>
            </div>
          </div>
        </div>
        <div className="home-hero__bottom home-wrap">
          <span>01 — 04</span>
          <div className="home-hero__rule" />
          <span>Real beef. Real heat. Real good.</span>
        </div>
      </section>

      <div className="home-ticker" aria-label="Burgerzonk kitchen standards">
        <div className="home-ticker__track">
          {Array.from({ length: 2 }).map((_, index) => (
            <span className="home-ticker__group" key={index}>
              CAST-IRON SMASHED <i>✳</i> 100% HALAL BEEF <i>✳</i> BUNS BAKED DAILY <i>✳</i>
              SAUCE MADE IN-HOUSE <i>✳</i>
            </span>
          ))}
        </div>
      </div>

      <section className="home-favorites home-wrap" id="fan-favorites">
        <div className="home-section-heading">
          <div>
            <p className="home-eyebrow"> The people have spoken</p>
            <h2>Not to brag.<br /><em>But you love these.</em></h2>
          </div>
          <div className="home-favorites__aside">
            <p>Four of the usual suspects. Hand-smashed to order and gone before the last episode.</p>
            <button className="home-text-link" onClick={() => onNavigate('menu-and-order')}>
              See everything <ArrowRight size={16} />
            </button>
          </div>
        </div>

        <div className="home-filter" role="group" aria-label="Filter crowd favorites">
          {([
            ['all', 'All favorites'],
            ['beef', 'Beef'],
            ['chicken', 'Chicken'],
          ] as const).map(([filter, label]) => (
            <button
              aria-pressed={bestsellerFilter === filter}
              className={bestsellerFilter === filter ? 'is-active' : ''}
              key={filter}
              onClick={() => setBestsellerFilter(filter)}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="home-product-grid">
          {spotlightItems.map((item, index) => (
            <article className="home-product" key={item.id}>
              <div className="home-product__image">
                <img src={item.imageUrl} alt={item.name} loading="lazy" />
                <span className="home-product__index">0{index + 1}</span>
                <button
                  aria-label={`Customize ${item.name}`}
                  className="home-product__customize"
                  onClick={() => onOpenCustomizer(item)}
                >
                  Customize
                </button>
              </div>
              <div className="home-product__details">
                <div>
                  <p className="home-product__tag">
                    {item.heatLevel === 'mild' ? 'Crowd favorite' : <><Flame size={13} /> A little heat</>}
                  </p>
                  <h3>{item.name}</h3>
                  <p className="home-product__description">{item.description}</p>
                </div>
                <div className="home-product__buy">
                  <strong>{currency.format(item.price)}</strong>
                  <button aria-label={`Add ${item.name} to bag`} onClick={() => addItem(item)}>
                    <Plus size={18} />
                  </button>
                </div>
              </div>
            </article>
          ))}
          {spotlightItems.length === 0 && (
            <p className="home-empty-filter">More chicken favorites are cooking. Check back soon.</p>
          )}
        </div>
      </section>

      <section className="home-story">
        <div className="home-story__image">
          <img
            src={MENU_ITEMS.find((item) => item.id === 'truffle-beast-smash')?.imageUrl ?? heroItem.imageUrl}
            alt="Freshly made burger ready to be served"
            loading="lazy"
          />
          <span>GOOD THINGS TAKE A HOT GRILL.</span>
        </div>
        <div className="home-story__copy">
          <p className="home-eyebrow"> A little about the sizzle</p>
          <h2>Heat. Pressure.<br /><em>Happy place.</em></h2>
          <p>
            We press every patty hard and fast on a blazing-hot grill. Those crispy, caramelized
            edges? That's the whole point. No shortcuts, no sad burgers.
          </p>
          <button className="home-button home-button--outline" onClick={() => onNavigate('about-us')}>
            Meet the kitchen <ArrowRight size={17} />
          </button>
          <div className="home-story__note">
            <span>01</span><span>Freshly ground</span><span>02</span><span>Smashed to order</span>
          </div>
        </div>
      </section>

      <section className="home-quote home-wrap">
        <div className="home-quote__stars" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, index) => <Star key={index} size={16} fill="currentColor" />)}
        </div>
        <blockquote>“The kind of burger that makes you cancel your dinner plans.”</blockquote>
        <div className="home-quote__byline"> Alya W.  verified burger enthusiast</div>
        <button className="home-text-link" onClick={() => onNavigate('reviews')}>
          Read the love notes <ArrowRight size={16} />
        </button>
      </section>

      <section className="home-last-call">
        <div className="home-last-call__inner home-wrap">
          <div>
            <p className="home-eyebrow"> The secret's out (sort of)</p>
            <h2>Your next favorite<br />is <em>one tap away.</em></h2>
          </div>
          <button className="home-button home-button--light" onClick={() => onNavigate('special-combos')}>
            Find the secret menu <ArrowRight size={17} />
          </button>
        </div>
        <span className="home-last-call__scribble" aria-hidden="true">ZONK!</span>
      </section>
    </div>
  );
};

import React, { useState } from 'react';
import { PageRoute } from '../types';
import { STORE_LOCATIONS } from '../data/locationsData';

interface AboutPageProps {
  onNavigate: (route: PageRoute) => void;
  onShowToast: (message: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onShowToast }) => {
  const [selectedCity, setSelectedCity] = useState<'all' | 'jakarta' | 'bali'>('all');
  const [bookedStore, setBookedStore] = useState<string | null>(null);

  const filteredStores = STORE_LOCATIONS.filter((store) => {
    if (selectedCity === 'all') return true;
    return store.city === selectedCity;
  });

  const handleBookTable = (storeName: string) => {
    setBookedStore(storeName);
    onShowToast(`Table reservation confirmed for ${storeName}! Check your WhatsApp.`);
  };

  const handleDirections = (query: string) => {
    onShowToast(`Navigating to Google Maps for ${query}...`);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`, '_blank');
  };

  return (
    <div className="flex flex-col w-full text-on-surface">
      {/* Immersive Story Hero bleeding under header space */}
      <section className="relative w-full -mt-20 overflow-hidden bg-surface-container-lowest">
        {/* Ambient Grille Glow */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-primary-container/20 blur-[130px] rounded-full pointer-events-none"></div>
        <div className="absolute top-1/2 right-0 w-[450px] h-[450px] bg-secondary-container/15 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-[1280px] mx-auto px-margin pt-36 pb-space-xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter items-center">
            {/* Story Copy */}
            <div className="lg:col-span-7 flex flex-col gap-space-md">
              <div className="inline-flex items-center gap-space-xs px-space-md py-space-xs rounded-full bg-surface-container-high w-fit shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container animate-pulse"></span>
                <span className="font-label-sm text-label-sm uppercase tracking-wider text-secondary font-bold">
                  The burgerzonk Manifesto • Est. 2021
                </span>
              </div>

              <h1 className="font-display-hero text-display-hero uppercase tracking-tighter text-on-surface">
                BORN ON THE <span className="text-secondary">STREETS</span>,<br />
                ELEVATED BY <span className="text-primary-container">OBSESSION</span>.
              </h1>

              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                We started with a beat-up 1984 food truck parked along a dimly lit midnight alleyway in
                Jakarta. No flashy neon, no investors—just a red-hot seasoned cast-iron flat-top, whole cuts of
                dry-aged brisket, and a refusal to serve soggy fast food.
              </p>

              <div className="flex flex-wrap items-center gap-space-md pt-space-xs">
                <a
                  href="#four-pillars"
                  className="inline-flex items-center gap-space-xs px-space-lg py-3 rounded-full bg-primary-container text-on-primary-container font-label-lg text-label-lg hover:bg-secondary hover:text-on-secondary transition-all shadow-lg shadow-primary-container/30 active:scale-95"
                >
                  <span>Explore The Craft</span>
                  <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
                </a>
                <a
                  href="#store-locator"
                  className="inline-flex items-center gap-space-xs px-space-lg py-3 rounded-full bg-surface-container-high text-on-surface font-label-lg text-label-lg hover:bg-surface-container-highest transition-colors"
                >
                  <span className="material-symbols-outlined text-secondary text-[20px]">storefront</span>
                  <span>Locate Kitchens</span>
                </a>
              </div>

              {/* Micro Badge Bar */}
              <div className="grid grid-cols-3 gap-space-sm pt-space-md border-t border-surface-container-high/40">
                <div className="p-space-sm rounded-xl bg-surface-container-low flex flex-col border border-surface-container-highest">
                  <span className="font-display-hero text-headline-md text-secondary">450°F</span>
                  <span className="font-label-sm text-label-sm text-outline uppercase font-semibold">
                    Hard Flat-Top Sear
                  </span>
                </div>
                <div className="p-space-sm rounded-xl bg-surface-container-low flex flex-col border border-surface-container-highest">
                  <span className="font-display-hero text-headline-md text-primary">100%</span>
                  <span className="font-label-sm text-label-sm text-outline uppercase font-semibold">
                    Grass-Fed Prime Beef
                  </span>
                </div>
                <div className="p-space-sm rounded-xl bg-surface-container-low flex flex-col border border-surface-container-highest">
                  <span className="font-display-hero text-headline-md text-tertiary">0%</span>
                  <span className="font-label-sm text-label-sm text-outline uppercase font-semibold">
                    Frozen Patties Ever
                  </span>
                </div>
              </div>
            </div>

            {/* Hero Visual Display Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden bg-surface-container p-space-xs shadow-2xl border border-surface-container-highest">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-surface-container-lowest">
                  <img
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                    alt="Signature Double Smash Burger"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBw3XrERlp8l9JM5h0mr8VPz7bTtKp8ptFpLgAckkRIV1MFvRU8_l55lP5n3PhEwwnDsgpCvd0qJ0e8wNZasl7A4VLSZfNGiyJNtIHk26fekdYAuwwvPAIgmk0C0m0jDqddGlWf-gYGoAmGqkyU-tutJ43p-hbqgzJDIAZqhmfeavt5YTTmDuFi7AGerFmLijkPLAoCGmoL1c48TT3mK97EETZysmNQChtywVekVeSTbaE7AfZ_7o48"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-dim via-transparent to-transparent"></div>

                  {/* Floating Stamp */}
                  <div className="absolute top-4 right-4 bg-surface-dim/80 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-md border border-secondary/30">
                    <span className="material-symbols-outlined text-secondary text-[16px]">local_fire_department</span>
                    <span className="font-label-sm text-label-sm text-on-surface uppercase tracking-wide font-bold">
                      Signature Double Smash
                    </span>
                  </div>

                  {/* Cutout Caption */}
                  <div className="absolute bottom-4 left-4 right-4 bg-surface-container-high/90 backdrop-blur-md p-space-md rounded-xl border border-surface-container-highest">
                    <p className="font-label-lg text-label-lg text-secondary">&quot;The Crust is Sacred&quot;</p>
                    <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                      Every burgerzonk patty is smashed paper-thin on custom cast steel to unlock peak Maillard
                      caramelization.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Story Timeline: Midnight Alley to Culinary Culture */}
      <section className="w-full py-space-xl bg-surface-container-low border-b border-surface-container-highest/60">
        <div className="max-w-[1280px] mx-auto px-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-lg">
            <div>
              <span className="font-label-md text-label-md text-secondary uppercase tracking-widest font-bold">
                Evolution
              </span>
              <h2 className="font-headline-lg text-headline-lg uppercase text-on-surface mt-space-xs">
                From Midnight Truck to Cult Sensation
              </h2>
            </div>
            <p className="font-body-md text-body-md text-outline max-w-md">
              How four culinary misfits obsessed over meat cuts, butter emulsions, and late-night street energy
              turned into a nationwide movement.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {/* Milestone 1 */}
            <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col justify-between hover:bg-surface-container-high transition-colors shadow-sm border border-surface-container-highest/50">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <span className="font-headline-md text-headline-md text-primary-container font-extrabold">2021</span>
                  <span className="material-symbols-outlined text-outline">directions_car</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">The Alleyway Guerilla</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Armed with one flat top in an unpaved Senopati parking lot. Serving only 80 burgers each night
                  starting at 11 PM until sold out in under 35 minutes.
                </p>
              </div>
              <div className="mt-space-md pt-space-sm flex items-center justify-between text-outline font-label-sm text-label-sm border-t border-surface-container-high">
                <span>Senopati, JKT</span>
                <span className="text-secondary font-bold">Sold out nightly</span>
              </div>
            </div>

            {/* Milestone 2 */}
            <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col justify-between hover:bg-surface-container-high transition-colors shadow-sm border border-surface-container-highest/50">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <span className="font-headline-md text-headline-md text-secondary font-extrabold">2023</span>
                  <span className="material-symbols-outlined text-outline">local_dining</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">The Lab &amp; Flagship</h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Engineered our proprietary Hokkaido bun and opened the Kemang smash lab. Integrated house chili
                  relish fermentation and custom meat aging chambers.
                </p>
              </div>
              <div className="mt-space-md pt-space-sm flex items-center justify-between text-outline font-label-sm text-label-sm border-t border-surface-container-high">
                <span>Kemang flagship</span>
                <span className="text-secondary font-bold">15,000+ patrons/mo</span>
              </div>
            </div>

            {/* Milestone 3 */}
            <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col justify-between hover:bg-surface-container-high transition-colors shadow-sm border border-surface-container-highest/50">
              <div className="flex flex-col gap-space-sm">
                <div className="flex items-center justify-between">
                  <span className="font-headline-md text-headline-md text-tertiary font-extrabold">Today</span>
                  <span className="material-symbols-outlined text-outline">bolt</span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">
                  Street Culture Epicenter
                </h3>
                <p className="font-body-sm text-body-sm text-on-surface-variant">
                  Four flagship kitchen spots across Jakarta and Bali, secret drop burgers every full moon, and zero
                  shortcuts on the artisanal flat-top craft.
                </p>
              </div>
              <div className="mt-space-md pt-space-sm flex items-center justify-between text-outline font-label-sm text-label-sm border-t border-surface-container-high">
                <span>Jakarta • Bali</span>
                <span className="text-secondary font-bold">Late-night delivery</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The 4 Sacred Pillars (Craft Deep-Dive) */}
      <section className="w-full py-space-xl bg-surface" id="four-pillars">
        <div className="max-w-[1280px] mx-auto px-margin">
          <div className="text-center max-w-2xl mx-auto mb-space-xl">
            <span className="font-label-md text-label-md text-secondary uppercase tracking-widest font-bold">
              No Shortcuts • Pure Craft
            </span>
            <h2 className="font-headline-lg text-headline-lg uppercase text-on-surface mt-space-xs font-bold">
              The 4 Sacred Pillars of burgerzonk
            </h2>
            <p className="font-body-md text-body-md text-outline mt-space-xs">
              Fast food made you forget what real meat, real crust, and fresh bakery craftsmanship taste like. Here is
              our alchemy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {/* Pillar 1: The Grind */}
            <div className="p-space-md rounded-2xl bg-surface-container-low flex flex-col justify-between group hover:bg-surface-container transition-all shadow-md border border-surface-container-high">
              <div className="flex flex-col">
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high mb-space-md relative">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt="The 80/20 Grind"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBqdRqS6h0Sk7MTUxesmfhPSSLilfH73hcVbgTi9-nZ9uzxReBHVmRz5ongYhmylyrzTBbE-fp8p10nQlgz2kxlRPXdaBPAZgerv-lUib2CvLFuDtjKlSVTHpIfaTM2qjzUyxWuEgr6XffkuDCFQ9EJtfrrgK2ysmsUx0r6z3OABZSanEjVIYOvifeOo7ny6-Juech1BY0HcnVP29DfUR8qNOMLsSKVkkGsbCNXWNudtRkhQZfdOOaJ"
                  />
                  <span className="absolute top-2 left-2 bg-surface-dim/90 font-label-sm text-label-sm text-secondary px-2.5 py-1 rounded-full font-bold">
                    Pillar 01
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">The 80/20 Grind</h3>
                <p className="font-body-sm text-body-sm text-outline mt-space-xs">
                  Never pre-packaged mince. We grind whole cuts of prime chuck and marbled point brisket daily. Coarsely
                  cut to keep internal juices bursting upon impact.
                </p>
              </div>
              <div className="mt-space-md pt-space-xs flex items-center gap-space-xs text-secondary font-label-sm text-label-sm font-semibold">
                <span className="material-symbols-outlined text-[16px]">verified</span>
                <span>Chuck + Point Brisket Ratio</span>
              </div>
            </div>

            {/* Pillar 2: The Smash */}
            <div className="p-space-md rounded-2xl bg-surface-container-low flex flex-col justify-between group hover:bg-surface-container transition-all shadow-md border border-surface-container-high">
              <div className="flex flex-col">
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high mb-space-md relative">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt="The 450F Smash"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDMQz75-7_kwloJzZkZBulqnJJqDy90mu5XyXNFEbAyqOb3zTVK8gD0_sxAMJTMwj6YQp9NuUnYDqo3Zl9gOO99wU9hCe1HBPLMNRx4XDYYsTZeS4_KpsfZ0AXYX6hB2Wp9zJpDsAKqbNHeWAvJf19mfOyWFadRkFqs0tbI7Kps2UBCHfmZ26RnEsRIdRJoJ8cEjfj71SKLPyB7PuJrZbXi7pFI7MhWqwfhUBtLkld81Ud-U28PGs96"
                  />
                  <span className="absolute top-2 left-2 bg-surface-dim/90 font-label-sm text-label-sm text-primary-container px-2.5 py-1 rounded-full font-bold">
                    Pillar 02
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">The 450°F Smash</h3>
                <p className="font-body-sm text-body-sm text-outline mt-space-xs">
                  Hand-pressed with a custom 2.5kg hardened steel masher onto smoking cast iron. This triggers the
                  explosive Maillard reaction—yielding lacy, razor-crisp charred edges.
                </p>
              </div>
              <div className="mt-space-md pt-space-xs flex items-center gap-space-xs text-primary-container font-label-sm text-label-sm font-semibold">
                <span className="material-symbols-outlined text-[16px]">local_fire_department</span>
                <span>Uncompromising Maillard Crust</span>
              </div>
            </div>

            {/* Pillar 3: The Bun */}
            <div className="p-space-md rounded-2xl bg-surface-container-low flex flex-col justify-between group hover:bg-surface-container transition-all shadow-md border border-surface-container-high">
              <div className="flex flex-col">
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high mb-space-md relative">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt="Hokkaido Milk Bun"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB3-RMa6b5Y9IYsI2KwYiOui3SLfnuW32v-5bGc23wwvov6tfTi4AJLuJrx1VTs6vnbHySbTzPIQKxG66Z3YybvLqxVUV9K2Qu_fSTc12GHlnOc8St--OCTqwhI7aIdOCIHguBtfEhGP8UTCJLX8iAnHHfU9CL-_RPCal_5tL3r2BQB5nKBRsTnTX_5d9l-ASiU_mNg3K0p9ASIQSYrik0Ghf7BPMXGwLq1jMyFysFIYbd6wozjsU8S"
                  />
                  <span className="absolute top-2 left-2 bg-surface-dim/90 font-label-sm text-label-sm text-tertiary px-2.5 py-1 rounded-full font-bold">
                    Pillar 03
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Hokkaido Milk Bun</h3>
                <p className="font-body-sm text-body-sm text-outline mt-space-xs">
                  Baked fresh at dawn using the Tangzhong roux method. Featherlight, pillowy, and toasted on clarified
                  garlic-infused tallow so it never collapses under heavy juices.
                </p>
              </div>
              <div className="mt-space-md pt-space-xs flex items-center gap-space-xs text-tertiary font-label-sm text-label-sm font-semibold">
                <span className="material-symbols-outlined text-[16px]">bakery_dining</span>
                <span>Tangzhong Roux Method</span>
              </div>
            </div>

            {/* Pillar 4: The Sauce */}
            <div className="p-space-md rounded-2xl bg-surface-container-low flex flex-col justify-between group hover:bg-surface-container transition-all shadow-md border border-surface-container-high">
              <div className="flex flex-col">
                <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-high mb-space-md relative">
                  <img
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt="Fermented Relish"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDaOOA2bzbQ9HCdHGjEqFHac0S2gUZNRHp7WNS4oPiwLdEr1RM8IW0GUH8QrPl8uiRKk_HJxqex7htVAMRxcUz3n_4kqqv0HfAqtrWD65J9z-uOkTyQ-Iby8vJnUnqhMFSNpwvbZ5LvN93fZJhcCdTWIyjHzXek4FALby0JsAb8kEUGuZmmyajW_CNCCFY-aVdW36miQIJ3ruX1abuHciv5adTDEa7X17uWdJVwXnklExSzs71zlvqg"
                  />
                  <span className="absolute top-2 left-2 bg-surface-dim/90 font-label-sm text-label-sm text-secondary px-2.5 py-1 rounded-full font-bold">
                    Pillar 04
                  </span>
                </div>
                <h3 className="font-headline-sm text-headline-sm text-on-surface font-bold">Fermented Relish</h3>
                <p className="font-body-sm text-body-sm text-outline mt-space-xs">
                  A 14-day lacto-fermented local bird&apos;s eye chili &amp; smoked shallot blend, whipped with Kewpie,
                  smoked paprika, and dill pickles for high-acid bite balance.
                </p>
              </div>
              <div className="mt-space-md pt-space-xs flex items-center gap-space-xs text-secondary font-label-sm text-label-sm font-semibold">
                <span className="material-symbols-outlined text-[16px]">soup_kitchen</span>
                <span>14-Day Barrel Fermented</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Behind the Scenes & Kitchen Metrics Bento */}
      <section className="w-full py-space-xl bg-surface-container-lowest border-y border-surface-container-highest/60">
        <div className="max-w-[1280px] mx-auto px-margin">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter">
            {/* Big Kitchen Philosophy Callout */}
            <div className="lg:col-span-7 bg-surface-container p-space-xl rounded-3xl flex flex-col justify-between relative overflow-hidden border border-surface-container-highest">
              <div className="relative z-10">
                <div className="flex items-center gap-space-xs mb-space-sm">
                  <span className="material-symbols-outlined text-secondary">precision_manufacturing</span>
                  <span className="font-label-md text-label-md uppercase tracking-wider text-secondary font-bold">
                    The Engine Room
                  </span>
                </div>
                <h2 className="font-headline-lg text-headline-lg uppercase text-on-surface max-w-lg leading-tight font-extrabold">
                  A KITCHEN RUN LIKE A FORMULA PIT STOP.
                </h2>
                <p className="font-body-md text-body-md text-on-surface-variant mt-space-sm max-w-md">
                  From ticket call to wrapper fold, our cook line runs at an average of 4 minutes 12 seconds per
                  smash order—delivering scalding heat and maximum crispness right to your hands or rider bag.
                </p>
              </div>

              {/* Inline Searing Efficiency Gauge */}
              <div className="mt-space-xl p-space-md rounded-2xl bg-surface-container-low relative z-10 border border-surface-container-high">
                <div className="flex items-center justify-between mb-space-xs">
                  <span className="font-label-sm text-label-sm uppercase text-outline">
                    Grill Heat Searing Efficiency
                  </span>
                  <span className="font-label-md text-label-md text-secondary font-bold">450°F Optimum</span>
                </div>
                <div className="w-full h-3 bg-surface-container-highest rounded-full overflow-hidden flex">
                  <div className="h-full bg-gradient-to-r from-secondary to-primary-container rounded-full w-[94%]"></div>
                </div>
                <div className="flex justify-between items-center text-outline font-label-sm text-label-sm mt-1">
                  <span>Warm Up (300°F)</span>
                  <span className="text-secondary font-bold">Maillard Sweet Spot (440-460°F)</span>
                  <span>Flash Point</span>
                </div>
              </div>
            </div>

            {/* Metric Grid */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-space-md">
              <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col justify-center border border-surface-container-highest/60 shadow-sm">
                <span className="material-symbols-outlined text-primary-container text-[32px] mb-space-xs">
                  lunch_dining
                </span>
                <div className="font-display-hero text-headline-lg text-on-surface font-extrabold">1,240,000+</div>
                <p className="font-label-md text-label-md text-outline uppercase mt-0.5">Burgers Smashed To Date</p>
              </div>

              <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col justify-center border border-surface-container-highest/60 shadow-sm">
                <span className="material-symbols-outlined text-secondary text-[32px] mb-space-xs">star</span>
                <div className="font-display-hero text-headline-lg text-secondary font-extrabold">99.8%</div>
                <p className="font-label-md text-label-md text-outline uppercase mt-0.5">Customer Craving Index</p>
              </div>

              <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col justify-center border border-surface-container-highest/60 shadow-sm">
                <span className="material-symbols-outlined text-tertiary text-[32px] mb-space-xs">
                  location_city
                </span>
                <div className="font-display-hero text-headline-lg text-on-surface font-extrabold">45+</div>
                <p className="font-label-md text-label-md text-outline uppercase mt-0.5">Pop-ups &amp; Night Markets</p>
              </div>

              <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col justify-center border border-surface-container-highest/60 shadow-sm">
                <span className="material-symbols-outlined text-primary text-[32px] mb-space-xs">schedule</span>
                <div className="font-display-hero text-headline-lg text-primary font-extrabold">03:00 AM</div>
                <p className="font-label-md text-label-md text-outline uppercase mt-0.5">Late-Night Friday Deliveries</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Store Location Finder */}
      <section className="w-full py-space-xl bg-surface" id="store-locator">
        <div className="max-w-[1280px] mx-auto px-margin">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-space-md mb-space-xl">
            <div>
              <span className="font-label-md text-label-md text-secondary uppercase tracking-widest font-bold">
                Flagship Havens
              </span>
              <h2 className="font-headline-lg text-headline-lg uppercase text-on-surface mt-space-xs font-bold">
                Visit Our Brick &amp; Mortar Joints
              </h2>
            </div>

            {/* City Tabs */}
            <div className="flex items-center gap-space-xs bg-surface-container-high p-1 rounded-full overflow-x-auto border border-surface-container-highest">
              <button
                onClick={() => setSelectedCity('all')}
                className={`px-space-md py-1.5 rounded-full font-label-md text-label-md transition-all font-bold ${
                  selectedCity === 'all'
                    ? 'bg-secondary text-on-secondary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                All (4)
              </button>
              <button
                onClick={() => setSelectedCity('jakarta')}
                className={`px-space-md py-1.5 rounded-full font-label-md text-label-md transition-all font-bold ${
                  selectedCity === 'jakarta'
                    ? 'bg-secondary text-on-secondary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Jakarta
              </button>
              <button
                onClick={() => setSelectedCity('bali')}
                className={`px-space-md py-1.5 rounded-full font-label-md text-label-md transition-all font-bold ${
                  selectedCity === 'bali'
                    ? 'bg-secondary text-on-secondary shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                Bali
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter">
            {filteredStores.map((store) => (
              <div
                key={store.id}
                className="rounded-2xl bg-surface-container p-space-md flex flex-col justify-between shadow-lg border border-surface-container-highest/60 hover:border-secondary/40 transition-colors"
              >
                <div className="flex flex-col">
                  <div className="w-full h-44 rounded-xl overflow-hidden bg-surface-container-highest relative mb-space-md">
                    <img className="w-full h-full object-cover" alt={store.name} src={store.imageUrl} />
                    <span
                      className={`absolute top-2 right-2 px-2.5 py-1 rounded-full font-label-sm text-label-sm font-bold shadow-sm ${
                        store.tagColor === 'tertiary'
                          ? 'bg-tertiary text-on-tertiary'
                          : store.tagColor === 'secondary'
                          ? 'bg-secondary text-on-secondary'
                          : 'bg-surface-dim/80 text-on-surface'
                      }`}
                    >
                      {store.tag}
                    </span>
                  </div>

                  <div className="flex items-center justify-between mb-space-xs">
                    <h3 className="font-headline-sm text-headline-sm text-on-surface">{store.name}</h3>
                    <span className="w-2.5 h-2.5 rounded-full bg-secondary-container animate-pulse" title="Open Now"></span>
                  </div>

                  <p className="font-body-sm text-body-sm text-outline flex items-center gap-1 mb-space-sm">
                    <span className="material-symbols-outlined text-[16px] text-secondary">pin_drop</span>
                    <span>{store.address}</span>
                  </p>

                  <div className="p-space-sm rounded-lg bg-surface-container-low mb-space-sm flex flex-col gap-1 font-body-sm text-body-sm text-on-surface-variant">
                    <div className="flex justify-between">
                      <span>Hours</span>
                      <span className="text-secondary font-medium">{store.hours}</span>
                    </div>
                    <div className="flex justify-between text-outline text-label-sm">
                      <span>Seats</span>
                      <span>{store.seats}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-space-xs mt-space-sm">
                  <button
                    onClick={() => handleDirections(store.mapQuery)}
                    className="flex-1 py-2 rounded-full bg-surface-container-high hover:bg-surface-container-highest text-on-surface font-label-sm text-label-sm transition-colors flex items-center justify-center gap-1"
                  >
                    <span className="material-symbols-outlined text-[16px]">directions</span>
                    <span>Directions</span>
                  </button>
                  <button
                    onClick={() => handleBookTable(store.name)}
                    className={`flex-1 py-2 rounded-full font-label-sm text-label-sm transition-colors flex items-center justify-center gap-1 shadow-sm ${
                      bookedStore === store.name
                        ? 'bg-secondary text-on-secondary font-bold'
                        : 'bg-primary-container text-on-primary-container hover:bg-secondary hover:text-on-secondary'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[16px]">book_online</span>
                    <span>{bookedStore === store.name ? 'Booked ✓' : 'Dine-In'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Mentions & Street Culture Feedback Section */}
      <section className="w-full py-space-xl bg-surface-container-low border-b border-surface-container-highest/60">
        <div className="max-w-[1280px] mx-auto px-margin">
          <div className="flex flex-col lg:flex-row gap-gutter items-start justify-between">
            {/* Press Quotes */}
            <div className="lg:w-1/2 flex flex-col gap-space-md">
              <span className="font-label-md text-label-md text-secondary uppercase tracking-widest font-bold">
                In The Spotlight
              </span>
              <h2 className="font-headline-lg text-headline-lg uppercase text-on-surface font-bold">
                The Street Has Spoken.
              </h2>

              <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col gap-space-sm relative overflow-hidden shadow-sm border border-surface-container-highest/60">
                <span className="material-symbols-outlined text-secondary text-[36px] opacity-40">format_quote</span>
                <p className="font-headline-sm text-headline-sm text-on-surface italic">
                  &quot;burgerzonk ruined ordinary burgers for everyone. The lace crust alone has the structural
                  integrity of pure culinary art.&quot;
                </p>
                <div className="flex items-center justify-between pt-space-xs text-outline font-label-sm text-label-sm border-t border-surface-container-high">
                  <span className="text-secondary font-bold uppercase">Urban Gastronomy Weekly</span>
                  <span>Culinary Review • 2024</span>
                </div>
              </div>

              <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col gap-space-sm relative overflow-hidden shadow-sm border border-surface-container-highest/60">
                <span className="material-symbols-outlined text-primary text-[36px] opacity-40">format_quote</span>
                <p className="font-headline-sm text-headline-sm text-on-surface italic">
                  &quot;The 14-day chili relish paired with that buttery Hokkaido bun is late-night genius. Hands down
                  Jakarta&apos;s best smash.&quot;
                </p>
                <div className="flex items-center justify-between pt-space-xs text-outline font-label-sm text-label-sm border-t border-surface-container-high">
                  <span className="text-primary font-bold uppercase">Food &amp; Sound Magazine</span>
                  <span>Jakarta Food Guide • 2025</span>
                </div>
              </div>
            </div>

            {/* Community Voices Card Stack */}
            <div className="lg:w-1/2 flex flex-col gap-space-md">
              <div className="p-space-lg rounded-2xl bg-surface-container flex flex-col gap-space-md shadow-md border border-surface-container-highest/60">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-space-xs">
                    <span className="material-symbols-outlined text-secondary">forum</span>
                    <span className="font-label-lg text-label-lg uppercase text-on-surface font-bold">
                      Crew Testimonials
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-secondary">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                        star
                      </span>
                    ))}
                  </div>
                </div>

                {/* Feed Item 1 */}
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-1 border border-surface-container-high">
                  <div className="flex items-center justify-between">
                    <span className="font-label-md text-label-md text-on-surface font-bold">
                      Dimas R. • Senopati Regular
                    </span>
                    <span className="font-label-sm text-label-sm text-outline">Yesterday at 11:42 PM</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    &quot;Ordered the Double Smash Combo with animal fries after a late studio session. Delivered in 20
                    mins still piping hot with actual crispy edges. Insane consistency.&quot;
                  </p>
                </div>

                {/* Feed Item 2 */}
                <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-1 border border-surface-container-high">
                  <div className="flex items-center justify-between">
                    <span className="font-label-md text-label-md text-on-surface font-bold">
                      Elena K. • Canggu Diner
                    </span>
                    <span className="font-label-sm text-label-sm text-outline">3 days ago</span>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">
                    &quot;The milk bun changes the entire burger game. Doesn&apos;t get soggy even when the cheese is
                    flooding out. Best burger on the island without question.&quot;
                  </p>
                </div>

                {/* Cravings Feedback Trigger */}
                <div className="pt-space-xs flex items-center justify-between">
                  <span className="font-label-sm text-label-sm text-outline">Have a story from our counters?</span>
                  <button
                    onClick={() => {
                      onShowToast('Story submission opened! Share your photos with #burgerzonk');
                      onNavigate('reviews');
                    }}
                    className="px-space-md py-1.5 rounded-full bg-surface-container-highest hover:bg-secondary hover:text-on-secondary text-on-surface font-label-sm text-label-sm transition-colors"
                  >
                    Tag @burgerzonk
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Big Sizzle Call to Action Banner */}
      <section className="w-full py-space-xl bg-surface relative overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-margin">
          <div className="relative rounded-3xl bg-surface-container-high p-space-xl md:p-16 flex flex-col items-center text-center overflow-hidden shadow-2xl border border-surface-container-highest">
            <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary-container/25 blur-[100px] rounded-full pointer-events-none"></div>

            <span className="font-label-md text-label-md text-secondary uppercase tracking-widest relative z-10 mb-space-xs font-bold">
              Ready For The Crunch?
            </span>
            <h2 className="font-display-hero text-headline-lg md:text-display-hero uppercase tracking-tighter text-on-surface relative z-10 max-w-2xl font-extrabold">
              TASTE THE SMASH. FEEL THE SIZZLE.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl relative z-10 mt-space-sm mb-space-lg">
              Our flat-tops are seasoned, Hokkaido buns toasted to order, and delivery couriers primed. Your
              ultimate burger fix is ready.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-space-md relative z-10">
              <button
                onClick={() => onNavigate('menu-and-order')}
                className="px-space-xl py-3.5 rounded-full bg-primary-container text-on-primary-container font-label-lg text-label-lg hover:bg-secondary hover:text-on-secondary transition-all shadow-xl shadow-primary-container/30 flex items-center gap-space-xs font-bold active:scale-95"
              >
                <span className="material-symbols-outlined text-[20px]">local_mall</span>
                <span>Order Smashed Fresh Now</span>
              </button>
              <a
                href="#store-locator"
                className="px-space-xl py-3.5 rounded-full bg-surface-container-low text-on-surface font-label-lg text-label-lg hover:bg-surface-container transition-colors"
              >
                Find Nearest Joint
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

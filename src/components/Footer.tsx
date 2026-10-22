import React, { useState } from 'react';

interface FooterProps {
  onShowToast: (message: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onShowToast }) => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [modalContent, setModalContent] = useState<string | null>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      onShowToast('Please enter a valid email address.');
      return;
    }
    setIsSubscribed(true);
    onShowToast(`Welcome to the crew, ${email}! Secret drop pass sent.`);
    setEmail('');
  };

  return (
    <>
      <footer className="w-full bg-surface-container-lowest text-on-surface-variant border-t border-surface-container-highest/60">
        <div className="max-w-[1280px] mx-auto px-margin py-space-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter mb-space-xl">
            {/* Column 1: Brand & Bio */}
            <div className="lg:col-span-4 flex flex-col gap-space-md">
              <div className="flex items-center gap-space-sm">
                <img
                  alt="burgerzonk Logo"
                  className="h-7 w-auto object-contain"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCv386V_yGZxyklRuPYsW0eBiUL_a5aAHM1dZXxQdAi39bPfwx1J23JSE0FWwumebzY3ZAu6NY4iKLYDnKJZyVCSizAirf81rwEzQq2zUig7J0B4YLKM3jjOBjF6kRH8D1hHVhJfkceEftTZKXYTu77YvvFU7ep0I0WGDRprdbOJiMmH96oudfmbQWPqU0gR1iuu1me8VcOx_o9WbpkdqntA37AAvt4827n9OHJL4Jx7fJiKihSoUiL"
                />
                <span className="font-headline-sm text-headline-sm uppercase text-primary-fixed">
                  burgerzonk
                </span>
              </div>
              <p className="font-body-md text-body-md text-outline max-w-sm">
                Hyper-appetizing smash patties, buttered brioche, and flaming drip. Late-night street
                culture meet gourmet culinary craft.
              </p>
              <div className="flex items-center gap-space-sm pt-space-xs">
                <button
                  onClick={() => onShowToast('Link copied to clipboard! Share the sizzle.')}
                  aria-label="Share"
                  className="w-10 h-10 rounded-full bg-surface-container-high hover:bg-surface-container-highest flex items-center justify-center text-secondary transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">share</span>
                </button>
                <button
                  onClick={() => onShowToast('WhatsApp Kitchen Concierge (+62 811-BURGER-ZONK) connected.')}
                  aria-label="Chat"
                  className="w-10 h-10 rounded-full bg-surface-container-high hover:bg-surface-container-highest flex items-center justify-center text-secondary transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">chat</span>
                </button>
                <button
                  onClick={() => onShowToast('@burgerzonk on Instagram: 184k foodies following!')}
                  aria-label="Instagram"
                  className="w-10 h-10 rounded-full bg-surface-container-high hover:bg-surface-container-highest flex items-center justify-center text-secondary transition-colors"
                >
                  <span className="material-symbols-outlined text-[20px]">photo_camera</span>
                </button>
              </div>
            </div>

            {/* Column 2: Hours */}
            <div className="lg:col-span-3 flex flex-col gap-space-sm">
              <h4 className="font-label-lg text-label-lg text-on-surface uppercase">
                Kitchen &amp; Store Hours
              </h4>
              <ul className="flex flex-col gap-space-xs font-body-sm text-body-sm text-outline">
                <li className="flex justify-between">
                  <span>Monday - Thursday</span>
                  <span className="text-on-surface">11:00 - 23:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Friday - Saturday</span>
                  <span className="text-secondary font-bold">11:00 - 03:00</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span className="text-on-surface">12:00 - 00:00</span>
                </li>
              </ul>
              <div className="mt-space-sm flex items-center gap-space-xs text-secondary">
                <span className="material-symbols-outlined text-[18px]">moped</span>
                <span className="font-label-sm text-label-sm">Late-night delivery active</span>
              </div>
            </div>

            {/* Column 3: Secret Drops Newsletter */}
            <div className="lg:col-span-5 flex flex-col gap-space-sm">
              <h4 className="font-label-lg text-label-lg text-on-surface uppercase">
                Secret Drops &amp; Sizzle Promos
              </h4>
              <p className="font-body-sm text-body-sm text-outline">
                Join the burgerzonk crew. Get private notifications for midnight limited edition
                burgers and member discounts.
              </p>
              <form onSubmit={handleSubscribe} className="flex items-center gap-space-xs mt-space-xs">
                <input
                  className="flex-1 bg-surface-container-high rounded-full px-space-md py-space-sm font-body-sm text-body-sm text-on-surface placeholder:text-outline outline-none ring-1 ring-outline-variant focus:ring-secondary"
                  placeholder="Enter your email address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button
                  type="submit"
                  className="bg-primary-container text-on-primary-container font-label-lg text-label-lg px-space-lg py-space-sm rounded-full hover:bg-secondary hover:text-on-secondary transition-colors whitespace-nowrap shadow-sm active:scale-95"
                >
                  {isSubscribed ? 'Joined!' : 'Join Crew'}
                </button>
              </form>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-space-lg flex flex-col md:flex-row items-center justify-between gap-space-md border-t border-surface-container-high/40">
            <div className="flex flex-col sm:flex-row items-center gap-space-md">
              <span className="font-body-sm text-body-sm text-outline">
                © 2025 burgerzonk Inc. All rights reserved.
              </span>
              <div className="flex items-center gap-space-md text-outline font-label-sm text-label-sm">
                <button
                  onClick={() => setModalContent('Privacy Policy: All customer ordering info is encrypted. We do not sell user data.')}
                  className="hover:text-on-surface transition-colors"
                >
                  Privacy Policy
                </button>
                <button
                  onClick={() => setModalContent('Terms of Service: Deliveries guaranteed under 30 minutes. Smashed fresh on cast iron.')}
                  className="hover:text-on-surface transition-colors"
                >
                  Terms of Service
                </button>
                <button
                  onClick={() => setModalContent('Allergen Guide: Hokkaido buns contain gluten and dairy. Wagyu beef is 100% Halal certified. Gluten-free lettuce wraps available.')}
                  className="hover:text-on-surface transition-colors"
                >
                  Allergen Guide
                </button>
              </div>
            </div>

            <div className="flex items-center gap-space-sm">
              <span className="font-label-sm text-label-sm text-outline mr-space-xs">
                Payment Partners:
              </span>
              <div className="flex items-center gap-space-xs">
                <span className="px-space-xs py-0.5 rounded bg-surface-container-high font-label-sm text-label-sm text-on-surface">
                  VISA
                </span>
                <span className="px-space-xs py-0.5 rounded bg-surface-container-high font-label-sm text-label-sm text-on-surface">
                  MASTERCARD
                </span>
                <span className="px-space-xs py-0.5 rounded bg-surface-container-high font-label-sm text-label-sm text-secondary font-bold">
                  QRIS
                </span>
                <span className="px-space-xs py-0.5 rounded bg-surface-container-high font-label-sm text-label-sm text-primary font-bold">
                  GOPAY
                </span>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Simple Information Modal for Footer Links */}
      {modalContent && (
        <div className="fixed inset-0 z-50 bg-surface-container-lowest/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-surface-container rounded-2xl p-6 max-w-md w-full border border-surface-container-highest shadow-2xl">
            <h3 className="font-headline-sm text-headline-sm text-on-surface mb-2">Information</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">{modalContent}</p>
            <button
              onClick={() => setModalContent(null)}
              className="w-full py-2.5 rounded-full bg-secondary text-on-secondary font-label-md text-label-md font-bold hover:bg-secondary/90 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
};

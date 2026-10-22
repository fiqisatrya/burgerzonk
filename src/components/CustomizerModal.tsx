import React, { useState, useEffect } from 'react';
import { MenuItem } from '../types';

interface CustomizerModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (
    item: MenuItem,
    customPrice: number,
    customSummary: string,
    instructions: string
  ) => void;
}

export const CustomizerModal: React.FC<CustomizerModalProps> = ({
  item,
  isOpen,
  onClose,
  onAddToCart,
}) => {
  if (!isOpen || !item) return null;

  const [pattyChoice, setPattyChoice] = useState<'single' | 'double' | 'triple'>('double');
  const [bunChoice, setBunChoice] = useState<'brioche' | 'charcoal' | 'lettuce'>('brioche');
  const [selectedCheeses, setSelectedCheeses] = useState<string[]>(['Double Melted American']);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [instructions, setInstructions] = useState('');

  // Reset when item opens
  useEffect(() => {
    setPattyChoice('double');
    setBunChoice('brioche');
    setSelectedCheeses(['Double Melted American']);
    setSelectedExtras([]);
    setInstructions('');
  }, [item]);

  // Price calculations
  const pattyDelta = pattyChoice === 'triple' ? 40000 : pattyChoice === 'double' ? 22000 : 0;
  const bunDelta = bunChoice === 'charcoal' ? 5000 : 0;

  let cheeseDelta = 0;
  if (selectedCheeses.includes('Aged Monterey Jack')) cheeseDelta += 7000;
  if (selectedCheeses.includes('Smoked Provolone')) cheeseDelta += 8000;
  if (selectedCheeses.includes('Truffle Cheese Cream')) cheeseDelta += 12000;

  let extrasDelta = 0;
  if (selectedExtras.includes('Charred Jalapeños')) extrasDelta += 6000;
  if (selectedExtras.includes('Sweet Bacon Jam')) extrasDelta += 10000;
  if (selectedExtras.includes('Extra Ghost Gravy')) extrasDelta += 8000;

  const currentPrice = item.price + pattyDelta + bunDelta + cheeseDelta + extrasDelta;

  const toggleCheese = (name: string) => {
    setSelectedCheeses((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );
  };

  const toggleExtra = (name: string) => {
    setSelectedExtras((prev) =>
      prev.includes(name) ? prev.filter((e) => e !== name) : [...prev, name]
    );
  };

  const handleSave = () => {
    const summaryParts: string[] = [
      pattyChoice === 'triple' ? '3x Patty' : pattyChoice === 'double' ? '2x Patty' : '1x Patty',
      bunChoice === 'charcoal' ? 'Charcoal Bun' : bunChoice === 'lettuce' ? 'Lettuce Wrap' : 'Brioche',
      ...selectedCheeses,
      ...selectedExtras,
    ];
    onAddToCart(item, currentPrice, summaryParts.join(' • '), instructions);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-surface-container-lowest/80 backdrop-blur-md flex items-center justify-center p-margin animate-in fade-in duration-200">
      <div className="relative w-full max-w-xl bg-surface-container rounded-2xl shadow-2xl p-space-lg flex flex-col gap-space-md max-h-[90vh] overflow-y-auto border border-surface-container-highest">
        {/* Modal Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-space-md">
            <img
              src={item.imageUrl}
              alt={item.name}
              className="w-16 h-16 rounded-xl object-cover ring-2 ring-primary-container/40"
            />
            <div>
              <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">
                Tailor Your Sizzle
              </span>
              <h3 className="font-headline-md text-headline-md text-on-surface">{item.name}</h3>
              <p className="font-body-sm text-body-sm text-outline">Base: Rp {item.price.toLocaleString('id-ID')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close customizer"
            className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-surface-bright transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Option 1: Patty Count */}
        <div className="flex flex-col gap-space-xs">
          <label className="font-label-md text-label-md text-on-surface uppercase">
            Number of Patties
          </label>
          <div className="grid grid-cols-3 gap-space-xs">
            <label
              onClick={() => setPattyChoice('single')}
              className={`flex flex-col items-center justify-center p-space-sm rounded-lg cursor-pointer transition-all border ${
                pattyChoice === 'single'
                  ? 'bg-surface-container-high border-secondary text-secondary'
                  : 'bg-surface-container-low border-transparent hover:bg-surface-container-high text-on-surface'
              }`}
            >
              <span className="font-label-sm text-label-sm font-bold">Single Smash</span>
              <span className="font-body-sm text-body-sm text-outline">Base</span>
            </label>

            <label
              onClick={() => setPattyChoice('double')}
              className={`flex flex-col items-center justify-center p-space-sm rounded-lg cursor-pointer transition-all border ${
                pattyChoice === 'double'
                  ? 'bg-surface-container-high border-secondary text-secondary shadow-sm'
                  : 'bg-surface-container-low border-transparent hover:bg-surface-container-high text-on-surface'
              }`}
            >
              <span className="font-label-sm text-label-sm font-bold">Double Smash</span>
              <span className="font-body-sm text-body-sm text-secondary font-medium">+Rp 22k</span>
            </label>

            <label
              onClick={() => setPattyChoice('triple')}
              className={`flex flex-col items-center justify-center p-space-sm rounded-lg cursor-pointer transition-all border ${
                pattyChoice === 'triple'
                  ? 'bg-surface-container-high border-secondary text-secondary'
                  : 'bg-surface-container-low border-transparent hover:bg-surface-container-high text-on-surface'
              }`}
            >
              <span className="font-label-sm text-label-sm font-bold">Triple Smash</span>
              <span className="font-body-sm text-body-sm text-secondary font-medium">+Rp 40k</span>
            </label>
          </div>
        </div>

        {/* Option 2: Bun Selection */}
        <div className="flex flex-col gap-space-xs">
          <label className="font-label-md text-label-md text-on-surface uppercase">
            Bun Selection
          </label>
          <div className="grid grid-cols-3 gap-space-xs">
            <label
              onClick={() => setBunChoice('brioche')}
              className={`flex flex-col items-center justify-center p-space-sm rounded-lg cursor-pointer transition-all border ${
                bunChoice === 'brioche'
                  ? 'bg-surface-container-high border-secondary text-secondary'
                  : 'bg-surface-container-low border-transparent hover:bg-surface-container-high text-on-surface'
              }`}
            >
              <span className="font-label-sm text-label-sm font-bold">Toasted Brioche</span>
              <span className="font-body-sm text-body-sm text-outline">Standard</span>
            </label>

            <label
              onClick={() => setBunChoice('charcoal')}
              className={`flex flex-col items-center justify-center p-space-sm rounded-lg cursor-pointer transition-all border ${
                bunChoice === 'charcoal'
                  ? 'bg-surface-container-high border-secondary text-secondary'
                  : 'bg-surface-container-low border-transparent hover:bg-surface-container-high text-on-surface'
              }`}
            >
              <span className="font-label-sm text-label-sm font-bold">Black Charcoal</span>
              <span className="font-body-sm text-body-sm text-secondary">+Rp 5k</span>
            </label>

            <label
              onClick={() => setBunChoice('lettuce')}
              className={`flex flex-col items-center justify-center p-space-sm rounded-lg cursor-pointer transition-all border ${
                bunChoice === 'lettuce'
                  ? 'bg-surface-container-high border-secondary text-secondary'
                  : 'bg-surface-container-low border-transparent hover:bg-surface-container-high text-on-surface'
              }`}
            >
              <span className="font-label-sm text-label-sm font-bold">Lettuce Wrap</span>
              <span className="font-body-sm text-body-sm text-outline">Low Carb</span>
            </label>
          </div>
        </div>

        {/* Option 3: Cheese Blend */}
        <div className="flex flex-col gap-space-xs">
          <label className="font-label-md text-label-md text-on-surface uppercase">
            Cheese Blend
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-xs">
            <button
              type="button"
              onClick={() => toggleCheese('Double Melted American')}
              className={`flex items-center gap-space-xs p-space-sm rounded-lg transition-colors text-left ${
                selectedCheeses.includes('Double Melted American')
                  ? 'bg-surface-container-high text-secondary border border-secondary/40'
                  : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {selectedCheeses.includes('Double Melted American') ? 'check_box' : 'check_box_outline_blank'}
              </span>
              <span className="font-body-sm text-body-sm">Double Melted American (Std)</span>
            </button>

            <button
              type="button"
              onClick={() => toggleCheese('Aged Monterey Jack')}
              className={`flex items-center gap-space-xs p-space-sm rounded-lg transition-colors text-left ${
                selectedCheeses.includes('Aged Monterey Jack')
                  ? 'bg-surface-container-high text-secondary border border-secondary/40'
                  : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {selectedCheeses.includes('Aged Monterey Jack') ? 'check_box' : 'check_box_outline_blank'}
              </span>
              <span className="font-body-sm text-body-sm">Aged Monterey Jack (+Rp 7k)</span>
            </button>

            <button
              type="button"
              onClick={() => toggleCheese('Smoked Provolone')}
              className={`flex items-center gap-space-xs p-space-sm rounded-lg transition-colors text-left ${
                selectedCheeses.includes('Smoked Provolone')
                  ? 'bg-surface-container-high text-secondary border border-secondary/40'
                  : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {selectedCheeses.includes('Smoked Provolone') ? 'check_box' : 'check_box_outline_blank'}
              </span>
              <span className="font-body-sm text-body-sm">Smoked Provolone (+Rp 8k)</span>
            </button>

            <button
              type="button"
              onClick={() => toggleCheese('Truffle Cheese Cream')}
              className={`flex items-center gap-space-xs p-space-sm rounded-lg transition-colors text-left ${
                selectedCheeses.includes('Truffle Cheese Cream')
                  ? 'bg-surface-container-high text-secondary border border-secondary/40'
                  : 'bg-surface-container-low text-on-surface hover:bg-surface-container-high'
              }`}
            >
              <span className="material-symbols-outlined text-[18px]">
                {selectedCheeses.includes('Truffle Cheese Cream') ? 'check_box' : 'check_box_outline_blank'}
              </span>
              <span className="font-body-sm text-body-sm">Truffle Cheese Cream (+Rp 12k)</span>
            </button>
          </div>
        </div>

        {/* Option 4: Extra Add-ons */}
        <div className="flex flex-col gap-space-xs">
          <label className="font-label-md text-label-md text-on-surface uppercase">
            Street Toppings &amp; Dips
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-space-xs">
            <button
              type="button"
              onClick={() => toggleExtra('Charred Jalapeños')}
              className={`flex items-center gap-1.5 p-space-sm rounded-lg text-left transition-colors ${
                selectedExtras.includes('Charred Jalapeños')
                  ? 'bg-surface-container-high text-primary-container border border-primary-container/40'
                  : 'bg-surface-container-low text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {selectedExtras.includes('Charred Jalapeños') ? 'check_box' : 'check_box_outline_blank'}
              </span>
              <span className="font-body-sm text-body-sm">Jalapeños (+6k)</span>
            </button>

            <button
              type="button"
              onClick={() => toggleExtra('Sweet Bacon Jam')}
              className={`flex items-center gap-1.5 p-space-sm rounded-lg text-left transition-colors ${
                selectedExtras.includes('Sweet Bacon Jam')
                  ? 'bg-surface-container-high text-secondary border border-secondary/40'
                  : 'bg-surface-container-low text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {selectedExtras.includes('Sweet Bacon Jam') ? 'check_box' : 'check_box_outline_blank'}
              </span>
              <span className="font-body-sm text-body-sm">Bacon Jam (+10k)</span>
            </button>

            <button
              type="button"
              onClick={() => toggleExtra('Extra Ghost Gravy')}
              className={`flex items-center gap-1.5 p-space-sm rounded-lg text-left transition-colors ${
                selectedExtras.includes('Extra Ghost Gravy')
                  ? 'bg-surface-container-high text-tertiary border border-tertiary/40'
                  : 'bg-surface-container-low text-on-surface'
              }`}
            >
              <span className="material-symbols-outlined text-[16px]">
                {selectedExtras.includes('Extra Ghost Gravy') ? 'check_box' : 'check_box_outline_blank'}
              </span>
              <span className="font-body-sm text-body-sm">Ghost Gravy (+8k)</span>
            </button>
          </div>
        </div>

        {/* Option 5: Special Instructions */}
        <div className="flex flex-col gap-space-xs">
          <label className="font-label-md text-label-md text-on-surface uppercase">
            Kitchen Instructions
          </label>
          <input
            className="bg-surface-container-low px-space-md py-space-xs rounded-lg font-body-sm text-body-sm text-on-surface placeholder:text-outline outline-none focus:ring-1 focus:ring-secondary border border-surface-container-highest"
            placeholder="e.g. Extra pickles, sauce on side, well toasted buns"
            type="text"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between pt-space-sm border-t border-surface-container-highest/60 mt-1">
          <div className="flex flex-col">
            <span className="font-label-sm text-label-sm text-outline">Customized Total</span>
            <span className="font-headline-sm text-headline-sm text-secondary font-bold">
              Rp {currentPrice.toLocaleString('id-ID')}
            </span>
          </div>
          <button
            onClick={handleSave}
            className="px-space-xl py-space-sm rounded-full bg-primary-container text-on-primary-container hover:bg-secondary hover:text-on-secondary font-label-lg text-label-lg transition-colors shadow-lg active:scale-95"
          >
            Save &amp; Add to Tray
          </button>
        </div>
      </div>
    </div>
  );
};

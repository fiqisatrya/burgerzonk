import React, { useState, useEffect } from 'react';
import { CartItem } from '../types';

interface OrderSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderNumber: string;
  items: CartItem[];
  totalPrice: number;
  paymentMethod: string;
  deliveryAddress: string;
}

export const OrderSuccessModal: React.FC<OrderSuccessModalProps> = ({
  isOpen,
  onClose,
  orderNumber,
  items,
  totalPrice,
  paymentMethod,
  deliveryAddress,
}) => {
  if (!isOpen) return null;

  const [cookStep, setCookStep] = useState<number>(2); // 1: Ticket in, 2: Sizzling at 450F, 3: Buns Assembled, 4: Courier On Bike
  const [estimatedMinutes, setEstimatedMinutes] = useState<number>(24);

  useEffect(() => {
    const timer = setInterval(() => {
      setCookStep((prev) => (prev < 4 ? prev + 1 : prev));
      setEstimatedMinutes((prev) => (prev > 12 ? prev - 3 : prev));
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-surface-container-lowest/85 backdrop-blur-md flex items-center justify-center p-margin animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-surface-container rounded-2xl shadow-2xl p-space-lg flex flex-col gap-space-md max-h-[92vh] overflow-y-auto border border-surface-container-highest">
        {/* Header */}
        <div className="flex items-start justify-between border-b border-surface-container-highest/60 pb-space-sm">
          <div className="flex items-center gap-space-sm">
            <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-[28px]">local_fire_department</span>
            </div>
            <div>
              <div className="flex items-center gap-space-xs">
                <span className="font-label-sm text-label-sm text-secondary uppercase font-bold tracking-wider">
                  Order Smashed &amp; Confirmed!
                </span>
                <span className="px-2 py-0.5 rounded-full bg-primary-container/20 text-primary-container text-xs font-bold">
                  #{orderNumber}
                </span>
              </div>
              <h2 className="font-headline-md text-headline-md text-on-surface">
                The Sizzle is in Motion
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface hover:bg-surface-bright transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Live Cook Progress Track */}
        <div className="p-space-md rounded-xl bg-surface-container-low flex flex-col gap-space-sm">
          <div className="flex items-center justify-between text-outline font-label-sm text-label-sm">
            <span className="text-secondary font-bold flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-secondary animate-ping"></span>
              Live Kitchen Tracker: Senopati Flagship
            </span>
            <span className="font-bold text-on-surface">ETA: ~{estimatedMinutes} mins</span>
          </div>

          <div className="grid grid-cols-4 gap-2 pt-1">
            <div
              className={`p-2 rounded-lg text-center flex flex-col items-center gap-1 transition-all ${
                cookStep >= 1 ? 'bg-secondary/20 text-secondary' : 'bg-surface-container text-outline'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">receipt_long</span>
              <span className="font-label-sm text-label-sm leading-tight">Ticket Called</span>
            </div>
            <div
              className={`p-2 rounded-lg text-center flex flex-col items-center gap-1 transition-all ${
                cookStep >= 2
                  ? 'bg-primary-container/25 text-primary-container font-bold ring-1 ring-primary-container'
                  : 'bg-surface-container text-outline'
              }`}
            >
              <span className="material-symbols-outlined text-[20px] animate-bounce">skillet</span>
              <span className="font-label-sm text-label-sm leading-tight">450°F Smash</span>
            </div>
            <div
              className={`p-2 rounded-lg text-center flex flex-col items-center gap-1 transition-all ${
                cookStep >= 3 ? 'bg-tertiary/20 text-tertiary font-bold' : 'bg-surface-container text-outline'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">bakery_dining</span>
              <span className="font-label-sm text-label-sm leading-tight">Tangzhong Bun</span>
            </div>
            <div
              className={`p-2 rounded-lg text-center flex flex-col items-center gap-1 transition-all ${
                cookStep >= 4 ? 'bg-secondary/25 text-secondary font-bold' : 'bg-surface-container text-outline'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]">moped</span>
              <span className="font-label-sm text-label-sm leading-tight">Dispatched</span>
            </div>
          </div>
        </div>

        {/* Courier Dispatch Detail */}
        <div className="p-space-md rounded-xl bg-surface-container-high flex flex-col sm:flex-row items-center justify-between gap-space-md">
          <div className="flex items-center gap-space-md">
            <div className="w-12 h-12 rounded-full bg-surface-container-highest ring-2 ring-secondary flex items-center justify-center text-secondary font-bold font-headline-sm">
              B
            </div>
            <div className="flex flex-col">
              <span className="font-label-sm text-label-sm text-outline uppercase">Assigned Street Rider</span>
              <span className="font-label-lg text-label-lg text-on-surface">Budi Santoso • Honda Vario 160</span>
              <span className="font-body-sm text-body-sm text-secondary">Thermal pouch sealed with zip tag #88</span>
            </div>
          </div>

          <div className="flex items-center gap-space-xs">
            <button
              onClick={() => alert('Connecting to Rider Budi via encrypted audio call...')}
              className="px-space-md py-1.5 rounded-full bg-surface-container-lowest hover:bg-secondary hover:text-on-secondary text-on-surface font-label-sm text-label-sm transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">call</span>
              <span>Call Rider</span>
            </button>
            <button
              onClick={() => alert('Live courier GPS map opened in Senopati sector!')}
              className="px-space-md py-1.5 rounded-full bg-primary-container text-on-primary-container hover:bg-secondary hover:text-on-secondary font-label-sm text-label-sm transition-colors flex items-center gap-1"
            >
              <span className="material-symbols-outlined text-[16px]">near_me</span>
              <span>Live Map</span>
            </button>
          </div>
        </div>

        {/* Order Items Summary */}
        <div className="flex flex-col gap-space-xs">
          <span className="font-label-md text-label-md text-on-surface uppercase">Summary of Sizzles</span>
          <div className="p-space-sm rounded-xl bg-surface-container-low divide-y divide-surface-container-highest/60 flex flex-col gap-2">
            {items.map((item) => (
              <div key={item.id} className="pt-2 first:pt-0 flex items-center justify-between">
                <div className="flex items-center gap-space-sm">
                  <span className="font-bold text-secondary text-sm">{item.quantity}x</span>
                  <div className="flex flex-col">
                    <span className="font-label-md text-label-md text-on-surface">{item.name}</span>
                    {item.optionsSummary && (
                      <span className="font-body-sm text-body-sm text-outline">{item.optionsSummary}</span>
                    )}
                  </div>
                </div>
                <span className="font-label-md text-label-md text-secondary">
                  Rp {(item.totalPrice * item.quantity).toLocaleString('id-ID')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Payment & Logistics details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-space-sm text-outline font-body-sm text-body-sm">
          <div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col">
            <span className="text-on-surface font-bold">Delivery Address:</span>
            <span>{deliveryAddress}</span>
          </div>
          <div className="p-space-sm rounded-lg bg-surface-container-low flex flex-col">
            <span className="text-on-surface font-bold">Payment Method:</span>
            <span className="text-secondary font-medium">{paymentMethod}</span>
            <span className="text-on-surface font-bold mt-1">Total Paid: Rp {totalPrice.toLocaleString('id-ID')}</span>
          </div>
        </div>

        {/* Footer actions */}
        <div className="pt-space-xs flex items-center justify-end gap-space-sm">
          <button
            onClick={onClose}
            className="w-full py-space-sm rounded-full bg-primary-container text-on-primary-container hover:bg-secondary hover:text-on-secondary font-label-lg text-label-lg transition-colors font-bold shadow-lg"
          >
            Track in Background &amp; Keep Browsing
          </button>
        </div>
      </div>
    </div>
  );
};

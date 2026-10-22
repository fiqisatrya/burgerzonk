import React, { useEffect } from 'react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-primary-container text-on-primary-container px-5 py-3 rounded-full shadow-2xl font-label-md text-label-md animate-in slide-in-from-bottom-3 duration-200 border border-secondary/40 font-bold">
      <span className="material-symbols-outlined text-[20px]">check_circle</span>
      <span>{message}</span>
      <button onClick={onClose} className="ml-2 hover:opacity-80">
        <span className="material-symbols-outlined text-[16px]">close</span>
      </button>
    </div>
  );
};

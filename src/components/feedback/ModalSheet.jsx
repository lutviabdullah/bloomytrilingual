import { useEffect } from 'react';

export default function ModalSheet({
  open,
  onClose,
  children,
  disableDismiss = false,
  labelledBy,
}) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape' && !disableDismiss) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose, disableDismiss]);

  if (!open) return null;

  return (
    <div
      id="phoneModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelledBy}
      onClick={(e) => {
        if (e.target === e.currentTarget && !disableDismiss) onClose();
      }}
      className="backdrop-enter absolute inset-0 z-50 bg-cocoa/45 dark:bg-black/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-3 sm:p-4"
    >
      <div
        id="phoneModalContent"
        className="w-full max-h-[88%] overflow-y-auto phone-scroll rounded-[32px] bg-oat dark:bg-twilight-card border-2 border-sakura-200 dark:border-twilight-border px-5 pt-3 pb-5 shadow-2xl sheet-enter relative"
      >
        <div
          aria-hidden="true"
          className="w-10 h-1 rounded-full bg-sakura-200/80 dark:bg-twilight-border mx-auto mb-3"
        />
        {children}
      </div>
    </div>
  );
}

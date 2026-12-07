import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Info, X } from 'lucide-react';
import { removeToast } from '../../features/ui/uiSlice';

function ToastItem({ toast, onDismiss }) {
  useEffect(() => {
    const timer = window.setTimeout(() => onDismiss(toast.id), 3400);
    return () => window.clearTimeout(timer);
  }, [toast.id, onDismiss]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      role="status"
      className="pointer-events-auto w-80 bg-[#171717] text-[#F5F2EB] border border-[#B49A70]/35 px-4 py-3.5 shadow-lg flex items-start gap-3"
    >
      <span className="mt-0.5 text-[#B49A70] shrink-0">
        {toast.tone === 'info' ? (
          <Info className="w-4 h-4" />
        ) : (
          <Check className="w-4 h-4" />
        )}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium tracking-wide">{toast.title}</p>
        {toast.description && (
          <p className="text-xs text-[#C2BCB2] mt-0.5 leading-snug">
            {toast.description}
          </p>
        )}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="text-[#9E978E] hover:text-[#F5F2EB] transition-colors"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </motion.div>
  );
}

export default function ToastContainer() {
  const dispatch = useDispatch();
  const toasts = useSelector((state) => state.ui.toasts);

  return (
    <div
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none"
      aria-live="polite"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            onDismiss={(id) => dispatch(removeToast(id))}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

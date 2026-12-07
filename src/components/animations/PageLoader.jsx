import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function PageLoader() {
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setVisible(false);
      return undefined;
    }
    const timer = window.setTimeout(() => setVisible(false), 620);
    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111] text-[#F5F2EB] pointer-events-none"
          aria-hidden="true"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <p className="font-serif text-3xl sm:text-4xl tracking-[0.26em] uppercase font-normal">
              MAISON NOIR
            </p>
            <div className="mt-3 mx-auto h-px w-16 bg-[#B49A70]" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

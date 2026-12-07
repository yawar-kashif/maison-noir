import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  removeFromCart,
  selectCartItems,
  selectCartShipping,
  selectCartSubtotal,
  updateQuantity,
} from '../../features/cart/cartSlice';
import { setCartDrawerOpen } from '../../features/ui/uiSlice';
import { formatPrice } from '../../utils/formatters';
import LuxuryImage from '../common/LuxuryImage';

export default function CartDrawer() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.ui.cartDrawerOpen);
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const shipping = useSelector(selectCartShipping);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        dispatch(setCartDrawerOpen(false));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, dispatch]);

  const close = () => dispatch(setCartDrawerOpen(false));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={close}
          className="fixed inset-0 z-50 bg-[#111111]/45 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#F5F2EB] text-[#171717] flex flex-col border-l border-[#171717]/10"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#171717]/10 flex items-center justify-between">
              <div>
                <h2 className="font-serif text-2xl">Shopping Bag</h2>
                <p className="text-xs text-[#77736D] mt-0.5 tabular-nums">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} selected pieces
                </p>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close shopping bag"
                className="p-2 text-[#171717] hover:text-[#B49A70] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-9 h-9 text-[#77736D]" strokeWidth={1.25} />
                  <p className="font-serif text-2xl mt-4">Your bag is empty</p>
                  <p className="text-sm text-[#77736D] mt-2 max-w-xs">
                    Explore tailored outerwear, timepieces, and botanical fragrances
                    crafted for permanence.
                  </p>
                  <Link
                    to="/shop"
                    onClick={close}
                    className="mt-7 px-7 py-3 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.18em] uppercase hover:bg-[#2B2B2B] transition-colors"
                  >
                    Explore Boutique
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#171717]/10">
                  {items.map((item) => (
                    <li key={item.variantKey} className="py-5 first:pt-0 flex gap-4">
                      <Link
                        to={`/product/${item.id}`}
                        onClick={close}
                        className="w-20 h-24 shrink-0 bg-[#EAE4D7] overflow-hidden"
                      >
                        <LuxuryImage
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/product/${item.id}`}
                            onClick={close}
                            className="font-serif text-lg leading-snug hover:text-[#B49A70] transition-colors line-clamp-2"
                          >
                            {item.name}
                          </Link>
                          <button
                            type="button"
                            onClick={() => dispatch(removeFromCart(item.variantKey))}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#77736D] hover:text-[#171717] p-1 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-xs text-[#77736D] mt-1">
                          {item.color} · {item.size}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#171717]/20 bg-white">
                            <button
                              type="button"
                              onClick={() =>
                                dispatch(
                                  updateQuantity({
                                    variantKey: item.variantKey,
                                    quantity: item.quantity - 1,
                                  })
                                )
                              }
                              aria-label="Decrease quantity"
                              className="w-8 h-8 flex items-center justify-center hover:bg-[#F5F2EB] transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-8 text-center text-xs tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                dispatch(
                                  updateQuantity({
                                    variantKey: item.variantKey,
                                    quantity: item.quantity + 1,
                                  })
                                )
                              }
                              aria-label="Increase quantity"
                              className="w-8 h-8 flex items-center justify-center hover:bg-[#F5F2EB] transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <p className="text-sm font-medium tabular-nums">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[#171717]/10 bg-white space-y-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-[#77736D]">
                    <span>Subtotal</span>
                    <span className="tabular-nums text-[#171717]">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#77736D]">
                    <span>Insured Courier</span>
                    <span className="tabular-nums text-[#171717]">
                      {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#171717]/10 flex justify-between font-medium text-base">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">
                      {formatPrice(subtotal + shipping)}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/cart"
                    onClick={close}
                    className="py-3.5 text-center border border-[#171717]/25 text-xs tracking-[0.16em] uppercase hover:border-[#171717] transition-colors"
                  >
                    View Bag
                  </Link>
                  <Link
                    to="/checkout"
                    onClick={close}
                    className="py-3.5 text-center bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.16em] uppercase hover:bg-[#2B2B2B] transition-colors"
                  >
                    Checkout
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import {
  clearCart,
  removeFromCart,
  selectCartItems,
  selectCartShipping,
  selectCartSubtotal,
  updateQuantity,
} from '../../features/cart/cartSlice';
import { formatPrice } from '../../utils/formatters';
import LuxuryImage from '../../components/common/LuxuryImage';

export default function CartPage() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const subtotal = useSelector(selectCartSubtotal);
  const shipping = useSelector(selectCartShipping);

  if (items.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 py-24 text-center">
        <ShoppingBag className="w-10 h-10 text-[#77736D] mx-auto" strokeWidth={1.25} />
        <h1 className="font-serif text-4xl sm:text-5xl mt-5">
          Your Shopping Bag is Empty
        </h1>
        <p className="text-sm text-[#77736D] mt-3 max-w-md mx-auto leading-relaxed">
          Explore the Autumn / Winter edit of double-faced cashmere outerwear,
          Swiss horology, and botanical fragrances.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-3 mt-8 px-8 py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase hover:bg-[#2B2B2B] transition-colors"
        >
          <span>Continue Shopping</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 lg:py-20">
      <div className="pb-8 border-b border-[#171717]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
            Client Selection
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl mt-2">Shopping Bag</h1>
        </div>
        <button
          type="button"
          onClick={() => dispatch(clearCart())}
          className="text-xs tracking-[0.16em] uppercase text-[#77736D] hover:text-[#171717] underline underline-offset-4 self-start sm:self-auto"
        >
          Clear All Items
        </button>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Cart Items List */}
        <div className="lg:col-span-8 divide-y divide-[#171717]/12 border-b border-[#171717]/12">
          {items.map((item) => (
            <div
              key={item.variantKey}
              className="py-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center"
            >
              <Link
                to={`/product/${item.id}`}
                className="w-24 sm:w-28 aspect-[3/4] bg-[#EAE4D7] shrink-0 overflow-hidden"
              >
                <LuxuryImage
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </Link>

              <div className="flex-1 min-w-0">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#77736D]">
                  {item.category}
                </p>
                <Link
                  to={`/product/${item.id}`}
                  className="font-serif text-xl sm:text-2xl hover:text-[#B49A70] transition-colors block mt-1"
                >
                  {item.name}
                </Link>
                <p className="text-xs text-[#77736D] mt-1">
                  Finish: {item.color} · Size: {item.size}
                </p>
                <p className="text-sm text-[#59554F] tabular-nums mt-2 sm:hidden">
                  {formatPrice(item.price)} each
                </p>
              </div>

              <div className="flex items-center justify-between w-full sm:w-auto gap-6">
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
                    className="w-9 h-9 flex items-center justify-center hover:bg-[#F5F2EB] transition-colors"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center text-xs tabular-nums">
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
                    className="w-9 h-9 flex items-center justify-center hover:bg-[#F5F2EB] transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-base font-medium tabular-nums min-w-[80px] text-right">
                  {formatPrice(item.price * item.quantity)}
                </p>

                <button
                  type="button"
                  onClick={() => dispatch(removeFromCart(item.variantKey))}
                  aria-label={`Remove ${item.name}`}
                  className="p-2 text-[#77736D] hover:text-[#171717] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Summary Card */}
        <aside className="lg:col-span-4 bg-white border border-[#171717]/12 p-7 lg:sticky lg:top-28 space-y-6">
          <h2 className="font-serif text-2xl pb-4 border-b border-[#171717]/10">
            Order Summary
          </h2>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between text-[#59554F]">
              <span>Subtotal</span>
              <span className="tabular-nums text-[#171717]">
                {formatPrice(subtotal)}
              </span>
            </div>
            <div className="flex justify-between text-[#59554F]">
              <span>Estimated Courier</span>
              <span className="tabular-nums text-[#171717]">
                {shipping === 0 ? 'Complimentary' : formatPrice(shipping)}
              </span>
            </div>
            <div className="flex justify-between text-[#59554F]">
              <span>Atelier Gift Presentation</span>
              <span className="text-[#171717]">Included</span>
            </div>
            <div className="pt-4 border-t border-[#171717]/12 flex justify-between text-base font-medium">
              <span>Estimated Total</span>
              <span className="tabular-nums">{formatPrice(subtotal + shipping)}</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <Link
              to="/checkout"
              className="w-full py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase flex items-center justify-center gap-2 hover:bg-[#2B2B2B] transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/shop"
              className="w-full py-3.5 border border-[#171717]/25 text-xs tracking-[0.18em] uppercase flex items-center justify-center hover:border-[#171717] transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

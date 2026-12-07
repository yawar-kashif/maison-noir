import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'maison_noir_cart';

function loadCartFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCartToStorage(items) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota errors
  }
}

const initialState = {
  items: loadCartFromStorage(),
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const { product, size, color, quantity = 1 } = action.payload;
      const selectedSize = size || product.sizes?.[0] || 'One Size';
      const selectedColor = color || product.colors?.[0]?.name || 'Standard';
      const variantKey = `${product.id}__${selectedSize}__${selectedColor}`;

      const existing = state.items.find((item) => item.variantKey === variantKey);
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, product.stock || 99);
      } else {
        state.items.push({
          variantKey,
          id: product.id,
          name: product.name,
          subtitle: product.subtitle,
          price: product.price,
          category: product.category,
          image: product.images?.[0],
          size: selectedSize,
          color: selectedColor,
          quantity,
          stock: product.stock || 10,
        });
      }
      saveCartToStorage(state.items);
    },
    updateQuantity: (state, action) => {
      const { variantKey, quantity } = action.payload;
      const item = state.items.find((entry) => entry.variantKey === variantKey);
      if (!item) return;
      if (quantity <= 0) {
        state.items = state.items.filter((entry) => entry.variantKey !== variantKey);
      } else {
        item.quantity = Math.min(quantity, item.stock || 99);
      }
      saveCartToStorage(state.items);
    },
    removeFromCart: (state, action) => {
      const variantKey = action.payload;
      state.items = state.items.filter((item) => item.variantKey !== variantKey);
      saveCartToStorage(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      saveCartToStorage(state.items);
    },
  },
});

export const { addToCart, updateQuantity, removeFromCart, clearCart } = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export const selectCartSubtotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const selectCartShipping = (state) => {
  const subtotal = selectCartSubtotal(state);
  if (subtotal === 0) return 0;
  return subtotal >= 500 ? 0 : 25;
};

export default cartSlice.reducer;

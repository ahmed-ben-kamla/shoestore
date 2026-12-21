import { createSlice } from '@reduxjs/toolkit';

const DELIVERY_FEE = 10;

const initialState = {
  items: [],
};

export const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // ajouter un produit au panier (ou +1 s'il existe déjà)
    addCartItem: (state, action) => {
      const product = action.payload.product;
      const item = state.items.find((i) => i.product.id === product.id);
      if (item) {
        item.quantity += 1;
      } else {
        state.items.push({ product, size: product.sizes?.[0], quantity: 1 });
      }
    },
    // changer la quantité (+1 ou -1), supprimer si elle arrive à 0
    changeQuantity: (state, action) => {
      const { productId, amount } = action.payload;
      const item = state.items.find((i) => i.product.id === productId);
      if (!item) return;
      item.quantity += amount;
      if (item.quantity <= 0) {
        state.items = state.items.filter((i) => i.product.id !== productId);
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addCartItem, changeQuantity, clearCart } = cartSlice.actions;

// sélecteurs
export const selectNumberOfItems = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);

export const selectSubtotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

export const selectDeliveryPrice = (state) =>
  selectSubtotal(state) === 0 ? 0 : DELIVERY_FEE;

export const selectTotal = (state) =>
  selectSubtotal(state) + selectDeliveryPrice(state);

export default cartSlice.reducer;

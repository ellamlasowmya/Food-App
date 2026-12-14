
import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
  name: "Cart",

  initialState: [],

  reducers: {

    addToCart: (state, action) => {
      const item = state.find(
        (i) => i.name === action.payload.name
      );

      if (item) {
        item.quantity += 1;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
    },

    removeFromCart: (state, action) => {
      return state.filter(
        (item) => item.name !== action.payload.name
      );
    },

    incrementQuantity: (state, action) => {
      const item = state.find(
        (i) => i.name === action.payload.name
      );

      if (item) {
        item.quantity += 1;
      }
    },

    decrementQuantity: (state, action) => {
      const item = state.find(
        (i) => i.name === action.payload.name
      );

      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    clearCart: () => {
      return [];
    }

  }
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart
} = CartSlice.actions;

export default CartSlice.reducer;

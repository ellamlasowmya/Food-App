// Import createSlice from Redux Toolkit
import { createSlice } from "@reduxjs/toolkit";

// Create Cart Slice
const CartSlice = createSlice({
  name: "Cart",

  // Initial empty cart
  initialState: [],

  // Cart Reducer Functions
  reducers: {

    // Add Item to Cart
    addToCart: (state, action) => {
      const item = state.find(
        (i) => i.name === action.payload.name
      );

      // Increase quantity if item already exists
      if (item) {
        item.quantity += 1;
      } else {
        // Add new item with quantity 1
        state.push({ ...action.payload, quantity: 1 });
      }
    },

    // Remove Item from Cart
    removeFromCart: (state, action) => {
      return state.filter(
        (item) => item.name !== action.payload.name
      );
    },

    // Increase Item Quantity
    incrementQuantity: (state, action) => {
      const item = state.find(
        (i) => i.name === action.payload.name
      );

      if (item) {
        item.quantity += 1;
      }
    },

    // Decrease Item Quantity
    decrementQuantity: (state, action) => {
      const item = state.find(
        (i) => i.name === action.payload.name
      );

      // Decrease only if quantity is greater than 1
      if (item && item.quantity > 1) {
        item.quantity -= 1;
      }
    },

    // Clear All Cart Items
    clearCart: () => {
      return [];
    }

  }
});

// Export Cart Actions
export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart
} = CartSlice.actions;

// Export Cart Reducer
export default CartSlice.reducer;
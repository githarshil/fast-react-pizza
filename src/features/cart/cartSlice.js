import { createSlice } from "@reduxjs/toolkit";

const InitialState = {
  cart: [],
};
const cartSlice = createSlice({
  name: "cart",
  initialState: InitialState,
  reducers: {
    addItem(state, action) {
      state.cart.push(action.payload);
    },
    deleteItem(state, action) {
      state.cart = state.cart.filter((item) => item.pizzaId !== action.payload);
    },
    increaseItemQuantity(state, action) {
      const item = state.cart.find((item) => item.pizzaId === action.payload);
      item.quantity++;
      item.totalPrice = item.quantity * item.unitPrice;
    },
    decreaseItemQuantity(state, action) {
      const item = state.cart.find((item) => item.pizzaId === action.payload);
      item.quantity--;
      item.totalPrice = item.quantity * item.unitPrice;
      if (item.quantity === 0) {
        cartSlice.caseReducers.deleteItem(state, action);
      }
    },
    clearCart(state) {
      state.cart = [];
    },
  },
});
export const {
  addItem,
  deleteItem,
  increaseItemQuantity,
  decreaseItemQuantity,
  clearCart,
} = cartSlice.actions;
export default cartSlice.reducer;

export const getTotalPrice = (state) =>
  state.cart.cart.reduce(
    (accumulator, currentItem) => accumulator + currentItem.totalPrice,
    0,
  );
export const getTotalQuantity = (state) =>
  state.cart.cart.reduce(
    (accumulator, currentItem) => accumulator + currentItem.quantity,
    0,
  );
export const getCart = (state) => state.cart.cart;

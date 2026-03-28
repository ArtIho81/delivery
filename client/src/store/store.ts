import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import shopsReducer from "./slices/shopsSlice";
import productsReducer from "./slices/productsSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    shops: shopsReducer,
    products: productsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

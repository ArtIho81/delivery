import type { RootState } from "./store";

export const getStoreShops = (state: RootState) => state.shops.items;
export const getActiveShop = (state: RootState) => state.shops.activeShop;
export const getStoreProducts = (state: RootState) => state.products.items;
export const getStoreCartItems = (state: RootState) => state.cart.items;
export const getUser = (state: RootState) => state.cart.user;

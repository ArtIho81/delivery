import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Shop = {
  id: number;
  title: string;
};

type ShopState = {
  items: Shop[];
  activeShop: number | null;
};

const initialState: ShopState = {
  items: ["Mc Donny", "CFK", "etc"].map((item, i) => ({ id: i, title: item })),
  activeShop: null,
};

const shopsSlice = createSlice({
  name: "shops",
  initialState,
  reducers: {
    setActiveShop(state, action: PayloadAction<number>) {
      state.activeShop = action.payload;
    },
  },
});

export const { setActiveShop } = shopsSlice.actions;
export default shopsSlice.reducer;

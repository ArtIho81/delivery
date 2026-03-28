import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type CartItem = {
  id: number;
  title: string;
  price: number;
  img: string;
  count: number;
  shopId: number;
};

export type User = { name?: string; email?: string; phone?: string; address?: string };

type CartState = {
  items: CartItem[];
  user: User;
};

const initialState: CartState = {
  items: [],
  user: {
    name: "",
    email: "",
    phone: "+",
    address: "",
  },
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem(state, action: PayloadAction<CartItem>) {
      const item = state.items.find(
        (item) =>
          item.id === action.payload.id &&
          item.shopId === action.payload.shopId,
      );
      item
        ? (item.count += action.payload.count)
        : state.items.push(action.payload);
    },
    removeItem(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    changeCount(state, action: PayloadAction<{ id: number; count: number }>) {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.count = action.payload.count;
      }
    },
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
    },
  },
});

export const { addItem, removeItem, changeCount, setUser } = cartSlice.actions;
export default cartSlice.reducer;

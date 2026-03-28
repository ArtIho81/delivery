import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type ProductItem = {
  id: number;
  title: string;
  price: number;
  img: string;
  shopId: number;
};

type ProductsState = {
  items: ProductItem[];
};

const products = [
  "Burger",
  "Big Burger",
  "Big Big Burger",
  "Pizza 30",
  "Pizza 40",
  "Pizza 60",
];
const burgerURL = "https://cdn-icons-png.flaticon.com/512/3480/3480641.png";
const pizzaURL =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrdVHkSg7nwv3hcSnfE2jF0Gy8c6hWai0C3g&s";

const initialState: ProductsState = {
  items: [],
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    getProducts(state, action: PayloadAction<number>) {
      const data = [
        { id: 1, title: products[0], price: 20, img: burgerURL, shopId: 0 },
        { id: 2, title: products[1], price: 30, img: burgerURL, shopId: 0 },
        { id: 3, title: products[2], price: 50, img: burgerURL, shopId: 0 },
        { id: 4, title: products[3], price: 50, img: pizzaURL, shopId: 1 },
        { id: 5, title: products[4], price: 80, img: pizzaURL, shopId: 1 },
        { id: 6, title: products[5], price: 100, img: pizzaURL, shopId: 1 },
      ];
      state.items = data.filter((item) => item.shopId === action.payload);
    },
  },
});

export const { getProducts } = productsSlice.actions;
export default productsSlice.reducer;

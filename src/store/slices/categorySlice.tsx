import { createSlice } from "@reduxjs/toolkit";

type initialState = string[];
const initialState = [
  "All",
  "New Products",
  "Best Offers",
  " Customer Service",
  "Bestsellers",
];

const categorySlice = createSlice({
  name: "Category",
  initialState,
});

export default categorySlice;

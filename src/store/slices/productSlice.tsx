import img1 from "../../assets/images/shop/shop-1.jpg";
import img2 from "../../assets/images/shop/shop-2.jpg";
import img3 from "../../assets/images/shop/shop-3.jpg";
import img4 from "../../assets/images/shop/shop-4.jpg";
import img5 from "../../assets/images/shop/shop-5.jpg";
import img6 from "../../assets/images/shop/shop-6.jpg";

import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  {
    id: 1,
    pName: "Jacket",
    price: 45,
    img: img1,
    category: "Men",
    description: "Warm, stylish, and perfect for winter outings.",
  },
  { id: 2, pName: "Purse", price: 50, img: img2, category: "Women" },
  { id: 3, pName: "Dress", price: 38, img: img3, category: "Women" },
  { id: 4, pName: "Denim", price: 42, img: img4, category: "Men" },
  { id: 5, pName: "Boots", price: 65, img: img5, category: "Women" },
  { id: 6, pName: "Bag", price: 35, img: img6, category: "Kids" },
];

const productSlice = createSlice({
  name: "Products",
  initialState,
});
export default productSlice.reducer;

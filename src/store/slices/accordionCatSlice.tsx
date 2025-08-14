import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  {
    category: "Electronics",
    items: ["TV", "Mobiles", "Computers", "Laptops", "Tablets"],
  },
  {
    category: "Home",
    items: ["Furniture", "Home Decor", "Kitchen & Dining", "Bed & Bath"],
  },
  {
    category: "Health",
    items: ["Skincare", "Haircare", "Vitamins & Supplyments"],
  },
  {
    category: "Sports",
    items: ["Cricket", "Football", "Badminton"],
  },
  {
    category: "Fitness",
    items: ["Cardio Equipments", "Strength Training Equipments", "Yoga"],
  },
  {
    category: "Education",
    items: ["Books", "Instrument Box", "Boards"],
  },
  {
    category: "Fashion",
    items: ["Men's Fashion", "Women's Fashion", "Kid's Fashion"],
  },
];

const accordionSlice = createSlice({
  name: "accordion",
  initialState,
  reducers: {},
});

export default accordionSlice.reducer;

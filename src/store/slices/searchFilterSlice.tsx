import { createSlice } from "@reduxjs/toolkit";

const searchFilterSlice = createSlice({
  name: "searchFilter",
  initialState: {
    searchTerm: "",
    selectedCategory: "All",
  },
  reducers: {
    setSearchTerm(state, action) {
      state.searchTerm = action.payload;
    },
    setSelectedCategory(state, action) {
      state.selectedCategory = action.payload;
    },
  },
});

export const { setSearchTerm, setSelectedCategory } = searchFilterSlice.actions;
export default searchFilterSlice.reducer;

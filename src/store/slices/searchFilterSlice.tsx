import { createSlice } from "@reduxjs/toolkit";

interface SearchState {
  searchTerm: string;
  selectedCategory: string;
}

const initialState: SearchState = {
  searchTerm: "",
  selectedCategory: "All",
};

const searchFilterSlice = createSlice({
  name: "searchFilter",
  initialState,
  reducers: {
    setSearchTerm(state, action: { payload: string }) {
      state.searchTerm = action.payload;
    },
    setSelectedCategory(state, action: { payload: string }) {
      state.selectedCategory = action.payload;
    },
    clearSearch(state) {
      state.searchTerm = "";
      state.selectedCategory = "All";
    },
  },
});

export const { setSearchTerm, setSelectedCategory, clearSearch } =
  searchFilterSlice.actions;

export default searchFilterSlice.reducer;

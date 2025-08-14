import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import accordionReducer from "./store/slices/accordionCatSlice.tsx";
import searchFilterReducer from "./store/slices/searchFilterSlice.tsx";
import productReducer from "./store/slices/productSlice.tsx";
import userReducer from "./store/slices/userSlice.tsx";

import { BrowserRouter } from "react-router-dom";

const store = configureStore({
  reducer: {
    accordion: accordionReducer,
    products: productReducer,
    searchFilter: searchFilterReducer,
    user: userReducer,
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </StrictMode>
);

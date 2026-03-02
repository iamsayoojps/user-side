import { configureStore } from "@reduxjs/toolkit";
import accordionReducer from "./slices/accordionCatSlice";
import searchFilterReducer from "./slices/searchFilterSlice";
import productReducer from "./slices/productSlice";
import userReducer from "./slices/userSlice";

import storage from "redux-persist/lib/storage";
import { persistReducer, persistStore } from "redux-persist";

// Persist config for searchFilter
const searchPersistConfig = {
  key: "searchFilter",
  storage,
};

// Persist config for user (login info)
const userPersistConfig = {
  key: "user",
  storage,
};

const persistedSearchFilterReducer = persistReducer(
  searchPersistConfig,
  searchFilterReducer
);

const persistedUserReducer = persistReducer(userPersistConfig, userReducer);

export const store = configureStore({
  reducer: {
    accordion: accordionReducer,
    products: productReducer,
    searchFilter: persistedSearchFilterReducer,
    user: persistedUserReducer,
  },
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";
import {
  persistStore,
  persistReducer,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import { api } from "./features/api/apiSlice";
import mandateReducer from "./features/mandate/mandateSlice";

const persistConfig = {
  key: "root",
  version: 1,
  storage,
  whitelist: ["mandate"],
};

const persistedMandateReducer = persistReducer(persistConfig, mandateReducer);

export const store = configureStore({
  reducer: {
    [api.reducerPath]: api.reducer,
    mandate: persistedMandateReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }).concat(api.middleware),
});

setupListeners(store.dispatch);

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

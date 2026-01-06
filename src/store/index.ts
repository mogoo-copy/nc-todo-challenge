import { configureStore } from "@reduxjs/toolkit";

import boardReducer from "../features/board/boardSlice";
import themeReducer from "../features/theme/themeSlice";

export const store = configureStore({
  reducer: {
    board: boardReducer,
    theme: themeReducer,
  },
  devTools: true,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppStore = typeof store;

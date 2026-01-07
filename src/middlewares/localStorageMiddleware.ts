import type { Middleware } from "@reduxjs/toolkit";

import { saveToLocalStorage } from "../utils/storage";
import { addCard, addColumn } from "../features/board/boardSlice";

const matchers = [addCard, addColumn];

let timer: number | undefined;

export const localStorageMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action);

  const shouldSave = matchers.some((matcher) => matcher.match(action));

  if (shouldSave) {
    clearTimeout(timer);
    timer = window.setTimeout(() => {
      const state = store.getState().board;
      saveToLocalStorage(state);
    }, 200);
  }
  return result;
};

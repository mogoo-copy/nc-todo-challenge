import { createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { IAddCardPayload, IAddColumnPayload, IBoardState } from "./types";
import type { RootState } from "../../store";
import { loadFromLocalStorage } from "../../utils/storage";

const initialState: IBoardState = loadFromLocalStorage();

const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    addCard: (state, action: PayloadAction<IAddCardPayload>) => {
      const { id, content, column } = action.payload;
      state[column].item.push({ id, content });
    },
    addColumn: (state, action: PayloadAction<IAddColumnPayload>) => {
      const { column, color } = action.payload;
      const columnName = column.toLowerCase();
      const title = column.charAt(0).toUpperCase() + column.slice(1).toLowerCase();
      state[columnName] = { title, color, item: [] };
    },
  },
});

const selectBoardState = (state: RootState) => state.board;

export const selectDropdownItems = createSelector(selectBoardState, (state) =>
  Object.keys(state).map((board) => [board, state[board].title])
);

export const { addCard, addColumn } = boardSlice.actions;

export default boardSlice.reducer;

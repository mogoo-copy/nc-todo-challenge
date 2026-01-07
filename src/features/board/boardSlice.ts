import { createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";

import type { IAddCardPayload, IAddColumnPayload, IBoardState } from "./types";
import type { RootState } from "../../store";

const dummyBoardData: IBoardState = {
  todo: { title: "To do", color: "#FFD700", item: [{ id: "1", content: "how" }] },
  doing: { title: "Doing", color: "#87CEFA", item: [{ id: "2", content: "are" }] },
  done: {
    title: "Done",
    color: "#90EE90",
    item: [
      { id: "3", content: "you" },
      { id: "4", content: "doing" },
    ],
  },
};

const initialState: IBoardState = dummyBoardData;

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

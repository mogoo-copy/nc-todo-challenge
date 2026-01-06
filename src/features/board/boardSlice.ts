import { createSlice } from "@reduxjs/toolkit";

import type { IBoardState } from "./types";

const dummyBoardData: IBoardState = {
  todo: { title: "To do", color: "#FFD700", item: [{ id: "1", content: "how" }] },
  doing: { title: "To do", color: "#87CEFA", item: [{ id: "2", content: "are" }] },
  done: {
    title: "To do",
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
  reducers: {},
});

export const {} = boardSlice.actions;

export default boardSlice.reducer;

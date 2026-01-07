import type { IBoardState } from "../features/board/types";

export const TODOS_STORAGE_KEY = "TODOS";

export const saveToLocalStorage = (state: IBoardState) => {
  try {
    localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn("LocalStorage: The data cannot be saved because access is blocked.");
  }
};

export const loadFromLocalStorage = (): IBoardState => {
  try {
    const data = localStorage.getItem(TODOS_STORAGE_KEY);
    if (data) {
      return JSON.parse(data) as IBoardState;
    } else {
      const initialState: IBoardState = {
        todo: { title: "To do", color: "#8E96A1", item: [] },
        doing: { title: "Doing", color: "#4192ED", item: [] },
        done: {
          title: "Done",
          color: "#48B36B",
          item: [],
        },
      };
      localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(initialState));
      return initialState;
    }
  } catch (error) {
    console.warn("LocalStorage: Access has been blocked. Start with default values.");
  }
  return {
    todo: { title: "To do", color: "#8E96A1", item: [] },
    doing: { title: "Doing", color: "#4192ED", item: [] },
    done: {
      title: "Done",
      color: "#48B36B",
      item: [],
    },
  };
};

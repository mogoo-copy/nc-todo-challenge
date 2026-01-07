import { type DefaultTheme } from "styled-components";

const shadow = {
  default: "0px 4px 12px rgba(0, 0, 0, 0.08)",
  hover: "0px 6px 16px rgba(0, 0, 0, 0.12)",
};

export const theme: DefaultTheme = {
  colors: {
    background: "#F5F6FA",
    headerBackground: "#F5F9FC",
    boardBackground: "#EBEFF0",
    cardBackground: "#FFFFFF",
    text: {
      primary: "#2F3640",
      secondary: "#718093",
    },
    border: "#DCDDE1",
  },
  shadow,
};

//todo dark mode
// export const darkTheme: DefaultTheme = {
//   colors: {
//     background: "#2F3640",
//     cardBackground: "#353B48",
//     text: {
//       primary: "#F5F6FA",
//       secondary: "#DCDDE1",
//     },
//     border: "#444",

//     category: {
//       todo: "#718093",
//       doing: "#0097E6",
//       done: "#44BD32",
//       other: "#8C7AE6",
//       custom: "#C29B0D",
//     },
//   },
//   shadow: {
//     default: "0px 4px 12px rgba(0, 0, 0, 0.5)",
//     hover: "0px 6px 16px rgba(0, 0, 0, 0.7)",
//   },
// };

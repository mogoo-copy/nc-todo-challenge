import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      background: string;
      headerBackground: string;
      boardBackground: string;
      cardBackground: string;
      text: {
        primary: string;
        secondary: string;
      };
      border: string;
    };
    shadow: {
      default: string;
      hover: string;
    };
  }
}

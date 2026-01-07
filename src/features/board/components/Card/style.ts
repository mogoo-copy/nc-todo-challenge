import styled from "styled-components";

export const Container = styled.div`
  font-family: "Lucida Sans", "Lucida Sans Regular", "Lucida Grande", "Lucida Sans Unicode", Geneva,
    Verdana, sans-serif;
  height: 70px;
  font-size: 27px;
  padding: 10px;
  background-color: ${(props) => props.theme.colors.cardBackground};
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  overflow-y: auto;
  margin-bottom: 10px;
  box-shadow: ${(props) => props.theme.shadow.default};
  color:${(props) => props.theme.colors.text.primary}
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const CardContent = styled.div`
  display: flex;
  align-items: center;
  height: 100%;
  word-break: break-all;
`;

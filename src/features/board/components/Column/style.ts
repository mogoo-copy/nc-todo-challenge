import styled from "styled-components";

export const Container = styled.div`
  height: 100%;
  width: 300px;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
`;

export const ColumnTitle = styled.h2<{ $columnTitleBgColor: string }>`
  font-size: 32px;
  text-align: center;
  display: block;
  background-color: ${(props) => props.$columnTitleBgColor};
  height: 50px;
  padding: 10px;
  border-radius: 25px;
  box-shadow: ${(props) => props.theme.shadow.default};
  color: ${(props) => props.theme.colors.cardBackground};
`;

export const WrapperCards = styled.div`
  flex: 1;
  width: 100%;
  padding: 20px 5px;
  overflow-y: auto;
  &::-webkit-scrollbar {
    display: none;
  }
`;

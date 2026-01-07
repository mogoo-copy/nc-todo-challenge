import styled from "styled-components";

export const Container = styled.div`
  background-color: ${(props) => props.theme.colors.boardBackground};
  width: 100%;
  height: 100%;
  border-radius: 0 0 15px 15px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 50px;
  box-shadow: ${(props) => props.theme.shadow.default};
`;

export const WrapperColumns = styled.div`
  flex: 1;
  width: 100%;
  margin-top: 30px;
  display: flex;
  gap: 20px;
  padding: 20px 0;
  overflow-x: auto;

  &::-webkit-scrollbar {
    height: 8px;
  }
  &::-webkit-scrollbar-thumb {
    background: #ccc; /* 스크롤바 색상 */
    border-radius: 10px;
  }
  &::-webkit-scrollbar-track {
    background: #f1f1f1; /* 스크롤바 뒷배경 */
  }
`;

export const AddColumnBtn = styled.button`
  padding: 0 10px;
  width: 300px;
  height: 50px;
  border-radius: 25px;
  border: none;
  outline: none;
  flex-shrink: 0;
  font-size: 20px;
  background-color: ${(props) => props.theme.colors.headerBackground};
  color: ${(props) => props.theme.colors.text.secondary};
  box-shadow: ${(props) => props.theme.shadow.default};
  &:hover {
    box-shadow: ${(props) => props.theme.shadow.hover};
  }
  cursor: pointer;
`;

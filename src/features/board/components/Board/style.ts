import styled from "styled-components";

export const Container = styled.div`
  background-color: gray;
  width: 100%;
  height: 100%;
  border-radius: 0 0 15px 15px;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 50px;
`;

export const WrapperColumns = styled.div`
  background-color: white;
  flex: 1;
  width: 100%;
  margin-top: 30px;

  display: flex;
  gap: 20px;
  padding: 20px;

  overflow-x: auto;
  white-space: nowrap;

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

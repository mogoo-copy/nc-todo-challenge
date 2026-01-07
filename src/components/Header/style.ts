import styled from "styled-components";

export const Container = styled.div`
  background-color: ${(props) => props.theme.colors.headerBackground};
  height: 60px;
  border-radius: 15px 15px 0px 0px;
  display: flex;
  align-items: center;
  box-shadow: ${(props) => props.theme.shadow.default};
`;
export const Title = styled.h2`
  margin-left: 60px;
  font-size: 30px;
  font-weight: 600;
  color: ${(props) => props.theme.colors.text.primary};
`;

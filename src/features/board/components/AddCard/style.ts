import styled from "styled-components";

export const Container = styled.div`
  background-color: ${(props) => props.theme.colors.cardBackground};
  height: 60px;
  width: 100%;
  padding: 10px;
  border-radius: 30px;
  box-shadow: ${(props) => props.theme.shadow.default};
`;

export const AddCardForm = styled.form`
  height: 100%;
  border-radius: 10px;
  position: relative;
`;

export const AddCardFormSelect = styled.select`
  height: 40px;
  width: 150px;
  padding: 10px;
  border-radius: 20px;
  position: absolute;
  outline: none;
  font-weight: 600;
  font-size: 15px;
  border: 1px ${(props) => props.theme.colors.border} solid;
  cursor: pointer;
`;

export const AddCardFormInput = styled.input`
  width: 100%;
  height: 100%;
  padding-left: 180px;
  border: none;
  outline: none;
  font-size: 20px;
`;

export const ErrorMessage = styled.span`
  color: red;
  font-size: 13px;
  text-align: center;
  position: absolute;
  bottom: -30px;
  left: 180px;
`;

export const AddCardFormBtn = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid ${(props) => props.theme.colors.border};
  background-color: ${(props) => props.theme.colors.headerBackground};
  position: absolute;
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.colors.text.secondary};
  box-shadow: ${(props) => props.theme.shadow.default};

  &:hover {
    box-shadow: ${(props) => props.theme.shadow.hover};
  }
  cursor: pointer;
`;

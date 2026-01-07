import styled from "styled-components";

export const Container = styled.div`
  width: 100vw;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 100;
`;

export const Overlay = styled.div`
  position: absolute;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
`;

export const ModalDiv = styled.div`
  position: relative;
  width: 500px;
  height: 230px;
  border-radius: 25px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: white;
  padding: 20px;
`;

export const AddColumnForm = styled.form`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
`;

export const AddColumnFormTitle = styled.h2`
  font-weight: 600;
  margin-bottom: 25px;
  font-size: 25px;
`;

export const AddColumnFormLabel = styled.h4`
  font-size: 18px;
  margin-bottom: 10px;
`;

export const AddColumnFormInput = styled.input`
  width: 100%;
  height: 40px;
  border-radius: 10px;
  padding-left: 10px;
  border: 1px solid lightgray;
  background-color: rgba(0, 0, 0, 0.05);
  outline: none;
  font-size: 15px;
`;

export const ErrorMessage = styled.span`
  color: red;
  font-size: 20px;
  text-align: center;
  position: absolute;
  bottom: 50px;
`;

export const SubmitBtn = styled.button`
  width: 80px;
  background-color: #3f8cf2;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 5px;
  cursor: pointer;
  justify-self: flex-end;
  align-self: flex-end;
  margin-top: 30px;
  &:hover {
    background-color: #3f8cf2;
    opacity: 0.8;
  }
`;

export const CloseBtn = styled.button`
  position: absolute;
  top: 10px;
  right: 10px;
  border: none;
  background-color: transparent;
  font-size: 20px;
  cursor: pointer;
  &:hover {
    color: red;
  }
`;

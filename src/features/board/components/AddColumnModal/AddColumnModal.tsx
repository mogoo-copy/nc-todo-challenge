import { useForm } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

import {
  AddColumnForm,
  AddColumnFormInput,
  AddColumnFormLabel,
  AddColumnFormTitle,
  CloseBtn,
  Container,
  ErrorMessage,
  ModalDiv,
  Overlay,
  SubmitBtn,
} from "./style";
import { useAppDispatch } from "../../../../store/hooks";
import { addColumn } from "../../boardSlice";

function AddColumnModal({ onClose }: { onClose: () => void }) {
  const {
    register,
    setValue,
    handleSubmit,
    setFocus,
    formState: { errors },
  } = useForm<{
    columnName: string;
    color: string;
  }>();
  const dispatch = useAppDispatch();

  const handleSubmitAddColumnForm = (data: { columnName: string; color: string }) => {
    dispatch(addColumn({ column: data.columnName, color: "#9453C7" }));
    setValue("columnName", "");
    setFocus("columnName");
    onClose();
  };

  return (
    <Container>
      <Overlay />
      <ModalDiv>
        <AddColumnForm onSubmit={handleSubmit(handleSubmitAddColumnForm)}>
          <AddColumnFormTitle>New Category</AddColumnFormTitle>
          <AddColumnFormLabel>Name</AddColumnFormLabel>
          <AddColumnFormInput
            {...register("columnName", { required: "Name is required" })}
            type="text"
            placeholder="e.g. Go shopping, Plan a trip, etc."
          />
          {errors.columnName && <ErrorMessage>{errors.columnName.message}</ErrorMessage>}
          <SubmitBtn>Create</SubmitBtn>
        </AddColumnForm>
        <CloseBtn onClick={onClose}>
          <FontAwesomeIcon icon={faXmark} />
        </CloseBtn>
      </ModalDiv>
    </Container>
  );
}

export default AddColumnModal;

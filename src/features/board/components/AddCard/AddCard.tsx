import { useForm } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";

import {
  AddCardForm,
  AddCardFormBtn,
  AddCardFormInput,
  AddCardFormSelect,
  Container,
  ErrorMessage,
} from "./style";

function AddCard() {
  const {
    register,
    handleSubmit,
    setValue,
    setFocus,
    formState: { errors },
  } = useForm<{ toDo: string }>();

  const handleSubmitAddCardForm = (data: { toDo: string }) => {
    setValue("toDo", "");
    setFocus("toDo");
  };

  return (
    <Container>
      <AddCardForm onSubmit={handleSubmit(handleSubmitAddCardForm)}>
        <AddCardFormSelect defaultValue={"todo"}>
          <option value="todo">To Do</option>
          <option value="doing">Doing</option>
          <option value="done">Done</option>
        </AddCardFormSelect>

        {errors.toDo && <ErrorMessage>{errors.toDo.message}</ErrorMessage>}
        <AddCardFormBtn type="submit">
          <FontAwesomeIcon icon={faPlus} />
        </AddCardFormBtn>
        <AddCardFormInput
          {...register("toDo", { required: "To do is required" })}
          placeholder="Add a new to do..."
        />
      </AddCardForm>
    </Container>
  );
}

export default AddCard;

import { useForm } from "react-hook-form";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { v4 as uuidv4 } from "uuid";

import {
  AddCardForm,
  AddCardFormBtn,
  AddCardFormInput,
  AddCardFormSelect,
  Container,
  ErrorMessage,
} from "./style";
import { useAppDispatch, useAppSelector } from "../../../../store/hooks";
import { addCard, selectDropdownItems } from "../../boardSlice";
import type { IAddCardForm } from "../../types";

function AddCard() {
  const {
    register,
    handleSubmit,
    setValue,
    setFocus,
    formState: { errors },
  } = useForm<IAddCardForm>({
    defaultValues: {
      columnId: "todo",
      toDo: "",
    },
  });
  const dropDownItems = useAppSelector(selectDropdownItems);
  const dispatch = useAppDispatch();

  const handleSubmitAddCardForm = (data: IAddCardForm) => {
    dispatch(addCard({ id: uuidv4(), content: data.toDo, column: data.columnId }));
    setValue("toDo", "");
    setFocus("toDo");
  };

  return (
    <Container>
      <AddCardForm onSubmit={handleSubmit(handleSubmitAddCardForm)}>
        <AddCardFormSelect {...register("columnId")}>
          {dropDownItems.map((item) => (
            <option value={item[0]} key={item[0]}>
              {item[1]}
            </option>
          ))}
        </AddCardFormSelect>

        <AddCardFormBtn type="submit">
          <FontAwesomeIcon icon={faPlus} />
        </AddCardFormBtn>
        <AddCardFormInput
          {...register("toDo", { required: "To do is required" })}
          placeholder="Add a new to do..."
          autoComplete="off"
        />
        {errors.toDo && <ErrorMessage>{errors.toDo.message}</ErrorMessage>}
      </AddCardForm>
    </Container>
  );
}

export default AddCard;

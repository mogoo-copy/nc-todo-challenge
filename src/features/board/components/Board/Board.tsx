import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";

import { useAppSelector } from "../../../../store/hooks";
import AddCard from "../AddCard";
import Column from "../Column";
import { AddColumnBtn, Container, WrapperColumns } from "./style";
import { createPortal } from "react-dom";
import AddColumnModal from "../AddColumnModal";

function Board() {
  const boards = useAppSelector((state) => state.board);
  const [showModal, setShowModal] = useState(false);

  const handleClickAddColumnBtn = () => {
    setShowModal(true);
  };

  return (
    <Container>
      <AddCard />
      <WrapperColumns>
        {Object.keys(boards).map((board) => (
          <Column column={boards[board]} key={boards[board].title} />
        ))}
        <AddColumnBtn onClick={handleClickAddColumnBtn}>
          <FontAwesomeIcon icon={faPlus} />
          New Category
        </AddColumnBtn>
        {showModal &&
          createPortal(
            <AddColumnModal
              onClose={() => {
                setShowModal(false);
              }}
            />,
            document.body
          )}
      </WrapperColumns>
    </Container>
  );
}

export default Board;

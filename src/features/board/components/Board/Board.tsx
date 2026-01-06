import { useAppSelector } from "../../../../store/hooks";
import AddCard from "../AddCard";
import Column from "../Column";
import { Container, WrapperColumns } from "./style";

function Board() {
  const boards = useAppSelector((state) => state.board);

  return (
    <Container>
      <AddCard />
      <WrapperColumns>
        {Object.keys(boards).map((board) => (
          <Column board={boards[board]} key={boards[board].title} />
        ))}
      </WrapperColumns>
    </Container>
  );
}

export default Board;

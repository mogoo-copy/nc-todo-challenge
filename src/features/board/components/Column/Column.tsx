import type { IColumn } from "../../types";
import { ColumnTitle, Container, WrapperCards } from "./style";

function Column({ column }: { column: IColumn }) {
  return (
    <Container>
      <ColumnTitle>{column.title}</ColumnTitle>
      <WrapperCards></WrapperCards>
    </Container>
  );
}

export default Column;

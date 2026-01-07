import type { IColumn } from "../../types";
import Card from "../Card";
import { ColumnTitle, Container, WrapperCards } from "./style";

function Column({ column }: { column: IColumn }) {
  return (
    <Container>
      <ColumnTitle $columnTitleBgColor={column.color}>{column.title}</ColumnTitle>
      <WrapperCards>
        {column.item.map((i) => (
          <Card key={i.id} card={i} />
        ))}
      </WrapperCards>
    </Container>
  );
}

export default Column;

import type { IColumn } from "../../types";

function Column({ board }: { board: IColumn }) {
  return <div style={{ backgroundColor: "wheat" }}>{board.title}</div>;
}

export default Column;

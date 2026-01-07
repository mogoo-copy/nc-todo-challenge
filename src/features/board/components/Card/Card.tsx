import type { ICard } from "../../types";
import { CardContent, Container } from "./style";

function Card({ card }: { card: ICard }) {
  return (
    <Container>
      <CardContent>{card.content}</CardContent>
    </Container>
  );
}

export default Card;

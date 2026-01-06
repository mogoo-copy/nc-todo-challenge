import Header from "../../components/Header";
import Board from "../../features/board/components/Board";
import { Container } from "./style";

function Home() {
  return (
    <Container>
      <Header />
      <Board />
    </Container>
  );
}

export default Home;

import PageContainer from "./components/page/PageContainer";
import PlayerList from "./components/player/PlayerList";

export default function Home() {
  return (
    <PageContainer title="Farkle!">
      <PlayerList />
    </PageContainer>
  );
}

"use client";
import Stack from "@mui/material/Stack";
import { useAppSelector } from "@/app/store/hooks";
import { selectors } from "@/app/store/game";
import PlayerCard from "./PlayerCard";
import Typography from "@mui/material/Typography";

export default function PlayerList() {
  const players = useAppSelector(selectors.getPlayers);

  if (players.length < 1) {
    return (
      <Stack sx={{ height: "85vh", width: "100%" }} alignItems="center" justifyContent="center">
        <Typography variant="h4">No Players</Typography>
        <Typography variant="h6">Add some players to play!</Typography>
      </Stack>
    );
  }

  return (
    <Stack gap={2} sx={{ mt: 2 }}>
      {players.map((player) => (
        <PlayerCard player={player} key={player.id} />
      ))}
    </Stack>
  );
}

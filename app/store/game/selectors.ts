import { RootState } from "../store";
import { createSelector } from "@reduxjs/toolkit";

const getPlayers = (s: RootState) => s.game.players;
const getPlayerId = (s: RootState, id: string) => id;

const getPlayerById = createSelector([getPlayers, getPlayerId], (players, id) => {
  const player = players.find((p) => p.id === id);
  return player ?? null;
});

export const selectors = { getPlayers, getPlayerById };

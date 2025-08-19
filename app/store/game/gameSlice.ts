import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { createPlayer, Player } from "./models";
import { EditPlayerNameAction, AddRoundScoreAction } from "./models/actions";

interface GameState {
  players: Player[];
}

const initialState: GameState = {
  players: [createPlayer("Player 1")],
};

export const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    newGame(state) {
      state.players = initialState.players;
    },
    setPlayers(state, action: PayloadAction<Player[]>) {
      state.players = action.payload;
    },
    editPlayerName(state, action: PayloadAction<EditPlayerNameAction>) {
      const { newName, playerId } = action.payload;
      for (const player of state.players) {
        if (player.id === playerId) {
          player.name = newName;
          return;
        }
      }
    },
    addPlayer(state, action: PayloadAction<string>) {
      state.players.push(createPlayer(action.payload));
    },
    addRoundScoresForPlayer(state, action: PayloadAction<AddRoundScoreAction>) {
      const { playerIndex, scores } = action.payload;
      state.players[playerIndex].history.push(scores);
    },
    deletePlayer(state, action: PayloadAction<string>) {
      state.players = state.players.filter((p) => p.id !== action.payload);
    },
  },
});

export const actions = gameSlice.actions;

export default gameSlice.reducer;

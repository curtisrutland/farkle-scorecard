import { FarkleRound } from "../farkleRound";

export interface AddRoundScoreAction {
  playerIndex: number;
  scores: FarkleRound;
}
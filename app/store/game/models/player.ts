import { FarkleRound } from "./farkleRound";
import { v4 as uuid } from "uuid";

export interface Player {
  name: string;
  totalScore: number;
  history: FarkleRound[];
  id: string;
}

export function createPlayer(name: string): Player {
  return {
    name,
    totalScore: 0,
    history: [],
    id: uuid(),
  };
}

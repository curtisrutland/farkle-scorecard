export interface FarkleCombo {
  name: string;
  pointValue: number;
  dice: number[];
}

export const validCombos: FarkleCombo[] = [
  { name: "FARKLE!", pointValue: 0, dice: [] },
  // Single dice scoring
  { name: "Single 1", pointValue: 100, dice: [1] },
  { name: "Single 5", pointValue: 50, dice: [5] },

  // Three of a kind
  { name: "Three 1s", pointValue: 1000, dice: [1, 1, 1] },
  { name: "Three 2s", pointValue: 200, dice: [2, 2, 2] },
  { name: "Three 3s", pointValue: 300, dice: [3, 3, 3] },
  { name: "Three 4s", pointValue: 400, dice: [4, 4, 4] },
  { name: "Three 5s", pointValue: 500, dice: [5, 5, 5] },
  { name: "Three 6s", pointValue: 600, dice: [6, 6, 6] },

  // Four of a kind
  { name: "Four of a Kind", pointValue: 1000, dice: [] },

  // Five of a kind
  { name: "Five of a Kind", pointValue: 2000, dice: [] },

  // Six of a kind
  { name: "Six of a Kind", pointValue: 3000, dice: [] },

  // Special combinations
  { name: "Straight (1-6)", pointValue: 1500, dice: [1, 2, 3, 4, 5, 6] },
  { name: "Three Pairs", pointValue: 1500, dice: [] }, // Various combinations possible
  { name: "Two Triplets", pointValue: 2500, dice: [] }, // Various combinations possible
  { name: "Four of a Kind + Pair", pointValue: 1500, dice: [] }, // Various combinations possible
];

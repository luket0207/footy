import { POSITION_POOLS } from "./teamSelectionConstants";

export const OPPOSITION_DIFFICULTIES = Object.freeze([
  {
    id: "easy",
    label: "Easy",
    minRating: 900,
    maxRating: 950,
  },
  {
    id: "medium",
    label: "Medium",
    minRating: 950,
    maxRating: 975,
  },
  {
    id: "hard",
    label: "Hard",
    minRating: 975,
    maxRating: 1000,
  },
  {
    id: "veryHard",
    label: "Very Hard",
    minRating: 1000,
    maxRating: 1025,
  },
]);

export const DEFAULT_OPPOSITION_DIFFICULTY_ID = "medium";
export const OPPOSITION_ANY_TEAM = "any";

const OPPOSITION_TEAM_OPTIONS = Array.from(
  new Set(POSITION_POOLS.flatMap((positionPool) => positionPool.players.map((player) => player.playerTeam)))
).sort((a, b) => a.localeCompare(b));

export const getOppositionTeamOptions = () => [OPPOSITION_ANY_TEAM, ...OPPOSITION_TEAM_OPTIONS];

export const getOppositionDifficultyById = (difficultyId) =>
  OPPOSITION_DIFFICULTIES.find((difficulty) => difficulty.id === difficultyId) ||
  OPPOSITION_DIFFICULTIES.find((difficulty) => difficulty.id === DEFAULT_OPPOSITION_DIFFICULTY_ID);

export const isRatingWithinDifficulty = (rating, difficulty) =>
  rating >= difficulty.minRating && rating <= difficulty.maxRating;

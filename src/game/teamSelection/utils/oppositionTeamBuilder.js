import {
  DEFAULT_FORMATION_ID,
  POSITION_POOLS,
  getFormationSlots,
} from "../constants/teamSelectionConstants";
import {
  getOppositionDifficultyById,
  OPPOSITION_ANY_TEAM,
  isRatingWithinDifficulty,
} from "../constants/oppositionTeamConstants";
import { calculateTeamRating } from "./teamCalculations";

const MAX_OPPOSITION_TEAM_ATTEMPTS = 5000;

const POSITION_POOL_BY_KEY = new Map(POSITION_POOLS.map((positionPool) => [positionPool.key, positionPool.players]));

const getPositionPoolKeyForSlot = (slotId) => {
  if (slotId === "gk") return "goalkeepers";
  if (slotId === "lb") return "leftBacks";
  if (slotId === "rb") return "rightBacks";
  if (slotId === "lw") return "leftWing";
  if (slotId === "rw") return "rightWing";
  if (slotId.startsWith("cb")) return "centreBacks";
  if (slotId.startsWith("cm")) return "centreMid";
  if (slotId.startsWith("st")) return "strikers";

  throw new Error(`Unsupported slot id for opposition generation: ${slotId}`);
};

const getPlayerUniqueKey = (player) => `${player.playerTeam}:${player.playerName}`;

const pickRandomFrom = (items) => items[Math.floor(Math.random() * items.length)];

const getDistanceFromRange = (value, min, max) => {
  if (value < min) return min - value;
  if (value > max) return value - max;
  return 0;
};

const buildOppositionCandidate = (slots, oppositionTeamFilter = OPPOSITION_ANY_TEAM) => {
  const usedPlayers = new Set();
  const placements = {};

  for (const slot of slots) {
    const positionPoolKey = getPositionPoolKeyForSlot(slot.id);
    const positionPlayers = POSITION_POOL_BY_KEY.get(positionPoolKey) || [];
    const filteredPositionPlayers =
      oppositionTeamFilter === OPPOSITION_ANY_TEAM
        ? positionPlayers
        : positionPlayers.filter((player) => player.playerTeam === oppositionTeamFilter);

    if (filteredPositionPlayers.length === 0) {
      throw new Error(
        `Failed to build opposition team: no players available for ${slot.id} and team ${oppositionTeamFilter}.`
      );
    }

    const availablePlayers = filteredPositionPlayers.filter(
      (player) => !usedPlayers.has(getPlayerUniqueKey(player))
    );
    const candidatePool = availablePlayers.length > 0 ? availablePlayers : filteredPositionPlayers;
    const selectedPlayer = pickRandomFrom(candidatePool);

    if (!selectedPlayer) {
      throw new Error(`Failed to build opposition team: no players available for ${slot.id}.`);
    }

    usedPlayers.add(getPlayerUniqueKey(selectedPlayer));
    placements[slot.id] = selectedPlayer;
  }

  const total = calculateTeamRating(placements, slots).total;
  return { placements, total };
};

export const generateOppositionTeam = (
  difficultyId,
  oppositionTeamFilter = OPPOSITION_ANY_TEAM
) => {
  const difficulty = getOppositionDifficultyById(difficultyId);
  const slots = getFormationSlots(DEFAULT_FORMATION_ID);
  let bestFallback = null;

  for (let attempt = 0; attempt < MAX_OPPOSITION_TEAM_ATTEMPTS; attempt += 1) {
    const candidate = buildOppositionCandidate(slots, oppositionTeamFilter);

    if (isRatingWithinDifficulty(candidate.total, difficulty)) {
      return {
        ...candidate,
        difficulty,
        teamFilter: oppositionTeamFilter,
        usedFallback: false,
      };
    }

    const distance = getDistanceFromRange(candidate.total, difficulty.minRating, difficulty.maxRating);
    if (!bestFallback || distance < bestFallback.distance) {
      bestFallback = { candidate, distance };
    }
  }

  return {
    ...(bestFallback?.candidate || buildOppositionCandidate(slots, oppositionTeamFilter)),
    difficulty,
    teamFilter: oppositionTeamFilter,
    usedFallback: true,
  };
};

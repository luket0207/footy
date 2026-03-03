import {
  POSITION_POOLS,
  PLAYER_POOL_SIZE,
  STAGED_POOL_TARGET,
  BASE_POSITION_PICK_COUNT,
  EXTRA_CENTRAL_PICK_COUNT,
  EXTRA_CENTRAL_POSITIONS,
} from "../constants/teamSelectionConstants";

const PLAYER_STATUS = Object.freeze({
  PENDING: "pending",
  CURRENT: "current",
  HIDDEN: "hidden",
  SKIPPED: "skipped",
  PLACED: "placed",
});

const shuffle = (items) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[randomIndex]] = [copy[randomIndex], copy[i]];
  }
  return copy;
};

const toPoolPlayer = (positionPool, player) => ({
  ...player,
  sourcePositionKey: positionPool.key,
  sourcePositionLabel: positionPool.label,
  sourcePositionShortLabel: positionPool.shortLabel,
  id: `${positionPool.key}:${player.playerTeam}:${player.playerName}`,
});

const pickPlayersWithOnePerTeam = (players, count, pickedIds) => {
  const shuffled = shuffle(players);
  const picks = [];
  const usedTeams = new Set();

  for (const player of shuffled) {
    if (picks.length >= count) break;
    if (pickedIds.has(player.id)) continue;
    if (usedTeams.has(player.playerTeam)) continue;

    picks.push(player);
    usedTeams.add(player.playerTeam);
    pickedIds.add(player.id);
  }

  if (picks.length < count) {
    for (const player of shuffled) {
      if (picks.length >= count) break;
      if (pickedIds.has(player.id)) continue;
      picks.push(player);
      pickedIds.add(player.id);
    }
  }

  return picks;
};

const pickRandomUniquePlayers = (players, count, pickedIds) => {
  const shuffled = shuffle(players);
  const picks = [];

  for (const player of shuffled) {
    if (picks.length >= count) break;
    if (pickedIds.has(player.id)) continue;

    picks.push(player);
    pickedIds.add(player.id);
  }

  return picks;
};

const buildAllPlayers = () =>
  POSITION_POOLS.flatMap((positionPool) => positionPool.players.map((p) => toPoolPlayer(positionPool, p)));

export const buildPlayerPool = () => {
  const pickedIds = new Set();
  const chosenPlayers = [];
  const playersByPosition = new Map();

  for (const positionPool of POSITION_POOLS) {
    playersByPosition.set(
      positionPool.key,
      positionPool.players.map((player) => toPoolPlayer(positionPool, player))
    );
  }

  for (const positionPool of POSITION_POOLS) {
    const positionPlayers = playersByPosition.get(positionPool.key) || [];
    const picks = pickPlayersWithOnePerTeam(positionPlayers, BASE_POSITION_PICK_COUNT, pickedIds);
    chosenPlayers.push(...picks);
  }

  for (const positionKey of EXTRA_CENTRAL_POSITIONS) {
    const positionPlayers = playersByPosition.get(positionKey) || [];
    const picks = pickPlayersWithOnePerTeam(positionPlayers, EXTRA_CENTRAL_PICK_COUNT, pickedIds);
    chosenPlayers.push(...picks);
  }

  const allPlayers = buildAllPlayers();
  const stageTopUpCount = Math.max(0, STAGED_POOL_TARGET - chosenPlayers.length);
  if (stageTopUpCount > 0) {
    const stageTopUp = pickRandomUniquePlayers(allPlayers, stageTopUpCount, pickedIds);
    chosenPlayers.push(...stageTopUp);
  }

  const remainingToFill = PLAYER_POOL_SIZE - chosenPlayers.length;
  const randomPicks = pickRandomUniquePlayers(allPlayers, remainingToFill, pickedIds);
  chosenPlayers.push(...randomPicks);

  if (chosenPlayers.length !== PLAYER_POOL_SIZE) {
    throw new Error(
      `Pool generation failed: expected ${PLAYER_POOL_SIZE}, got ${chosenPlayers.length}.`
    );
  }

  return shuffle(chosenPlayers).map((player, index) => ({
    ...player,
    queueIndex: index,
  }));
};

export const getPlayerViewState = (index, currentIndex, queueStatuses) => {
  if (index > currentIndex) return PLAYER_STATUS.HIDDEN;
  if (index === currentIndex) return PLAYER_STATUS.CURRENT;
  if (queueStatuses[index] === PLAYER_STATUS.SKIPPED) return PLAYER_STATUS.SKIPPED;
  if (queueStatuses[index] === PLAYER_STATUS.PLACED) return PLAYER_STATUS.PLACED;
  return PLAYER_STATUS.PENDING;
};

export { PLAYER_STATUS };

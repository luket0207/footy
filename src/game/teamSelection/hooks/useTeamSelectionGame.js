import { useCallback, useMemo, useState } from "react";
import {
  DEFAULT_FORMATION_ID,
  FORMATIONS,
  getFormationSlots,
} from "../constants/teamSelectionConstants";
import {
  DEFAULT_OPPOSITION_DIFFICULTY_ID,
  OPPOSITION_ANY_TEAM,
} from "../constants/oppositionTeamConstants";
import { buildPlayerPool, getPlayerViewState, PLAYER_STATUS } from "../utils/playerPoolBuilder";
import { generateOppositionTeam } from "../utils/oppositionTeamBuilder";

const createQueueStatuses = (poolSize) => Array.from({ length: poolSize }, () => PLAYER_STATUS.PENDING);

const clampIndex = (value, max) => (value > max ? max : value);

const remapPlacementsForFormation = (prevPlacements, fromSlots, toSlots) => {
  const next = {};
  const fromSlotIds = fromSlots.map((slot) => slot.id);
  const toSlotIds = toSlots.map((slot) => slot.id);
  const toSlotIdSet = new Set(toSlotIds);
  const displacedPlayers = [];

  // Keep players in the same position whenever that slot exists in the next formation.
  for (const slotId of fromSlotIds) {
    const player = prevPlacements[slotId];
    if (!player) continue;

    if (toSlotIdSet.has(slotId)) {
      next[slotId] = player;
    } else {
      displacedPlayers.push(player);
    }
  }

  // Only move players that lost their slot, filling remaining open slots in formation order.
  for (const slotId of toSlotIds) {
    if (next[slotId]) continue;

    const movedPlayer = displacedPlayers.shift() || null;
    if (movedPlayer) {
      next[slotId] = movedPlayer;
    }
  }

  return next;
};

const useTeamSelectionGame = ({
  oppositionDifficultyId = DEFAULT_OPPOSITION_DIFFICULTY_ID,
  oppositionTeamFilter = OPPOSITION_ANY_TEAM,
} = {}) => {
  const [pool, setPool] = useState(() => buildPlayerPool());
  const [oppositionTeam, setOppositionTeam] = useState(() =>
    generateOppositionTeam(oppositionDifficultyId, oppositionTeamFilter)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [formationId, setFormationId] = useState(DEFAULT_FORMATION_ID);
  const [placements, setPlacements] = useState({});
  const [queueStatuses, setQueueStatuses] = useState(() => createQueueStatuses(pool.length));

  const activeSlots = useMemo(() => getFormationSlots(formationId), [formationId]);
  const activeSlotIds = useMemo(() => activeSlots.map((slot) => slot.id), [activeSlots]);

  const filledSlotsCount = activeSlotIds.reduce(
    (sum, slotId) => (placements[slotId] ? sum + 1 : sum),
    0
  );
  const slotsRemaining = activeSlots.length - filledSlotsCount;
  const playersRemaining = pool.length - currentIndex;
  const currentPlayer = pool[currentIndex] || null;
  const isComplete = filledSlotsCount === activeSlots.length;

  const skipLocked = playersRemaining <= slotsRemaining;
  const canSkip = !isComplete && !skipLocked && Boolean(currentPlayer);

  const queue = useMemo(
    () =>
      pool.map((player, index) => ({
        ...player,
        viewState: getPlayerViewState(index, currentIndex, queueStatuses),
      })),
    [pool, currentIndex, queueStatuses]
  );

  const updateCurrentStatus = useCallback((status) => {
    setQueueStatuses((prev) => {
      const next = [...prev];
      next[currentIndex] = status;
      return next;
    });
  }, [currentIndex]);

  const advanceQueue = useCallback(() => {
    setCurrentIndex((prev) => clampIndex(prev + 1, pool.length));
  }, [pool.length]);

  const placeCurrentPlayer = useCallback(
    (slotId) => {
      if (!currentPlayer) return false;
      if (isComplete) return false;
      if (!activeSlotIds.includes(slotId)) return false;
      if (placements[slotId]) return false;

      setPlacements((prev) => ({
        ...prev,
        [slotId]: currentPlayer,
      }));

      updateCurrentStatus(PLAYER_STATUS.PLACED);
      advanceQueue();
      return true;
    },
    [currentPlayer, isComplete, activeSlotIds, placements, updateCurrentStatus, advanceQueue]
  );

  const skipCurrentPlayer = useCallback(() => {
    if (!currentPlayer || !canSkip) return false;

    updateCurrentStatus(PLAYER_STATUS.SKIPPED);
    advanceQueue();
    return true;
  }, [currentPlayer, canSkip, updateCurrentStatus, advanceQueue]);

  const movePlacedPlayer = useCallback(
    (fromSlotId, toSlotId) => {
      if (isComplete) return false;
      if (fromSlotId === toSlotId) return false;
      if (!activeSlotIds.includes(fromSlotId) || !activeSlotIds.includes(toSlotId)) return false;

      const fromSlot = activeSlots.find((slot) => slot.id === fromSlotId);
      const toSlot = activeSlots.find((slot) => slot.id === toSlotId);
      if (!fromSlot || !toSlot) return false;
      if (fromSlot.isGoalkeeper || toSlot.isGoalkeeper) return false;
      if (!placements[fromSlotId]) return false;

      setPlacements((prev) => {
        const movingPlayer = prev[fromSlotId];
        if (!movingPlayer) return prev;

        const next = { ...prev };
        const destinationPlayer = prev[toSlotId] || null;

        if (destinationPlayer) {
          next[fromSlotId] = destinationPlayer;
        } else {
          delete next[fromSlotId];
        }

        next[toSlotId] = movingPlayer;
        return next;
      });

      return true;
    },
    [isComplete, activeSlotIds, activeSlots, placements]
  );

  const changeFormation = useCallback(
    (nextFormationId) => {
      if (isComplete) return false;
      if (nextFormationId === formationId) return false;

      const nextSlots = getFormationSlots(nextFormationId);
      setPlacements((prev) => remapPlacementsForFormation(prev, activeSlots, nextSlots));
      setFormationId(nextFormationId);
      return true;
    },
    [isComplete, formationId, activeSlots]
  );

  const restart = useCallback(() => {
    const nextPool = buildPlayerPool();
    setPool(nextPool);
    setOppositionTeam(generateOppositionTeam(oppositionDifficultyId, oppositionTeamFilter));
    setCurrentIndex(0);
    setFormationId(DEFAULT_FORMATION_ID);
    setPlacements({});
    setQueueStatuses(createQueueStatuses(nextPool.length));
  }, [oppositionDifficultyId, oppositionTeamFilter]);

  return {
    pool,
    oppositionTeam,
    queue,
    currentPlayer,
    currentIndex,
    formationId,
    formations: FORMATIONS,
    activeSlots,
    placements,
    slotsRemaining,
    playersRemaining,
    canSkip,
    skipLocked,
    isComplete,
    placeCurrentPlayer,
    skipCurrentPlayer,
    movePlacedPlayer,
    changeFormation,
    restart,
  };
};

export default useTeamSelectionGame;

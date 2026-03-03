import { useCallback, useMemo, useState } from "react";
import { PITCH_SLOTS } from "../constants/teamSelectionConstants";
import { buildPlayerPool, getPlayerViewState, PLAYER_STATUS } from "../utils/playerPoolBuilder";

const createQueueStatuses = (poolSize) => Array.from({ length: poolSize }, () => PLAYER_STATUS.PENDING);

const clampIndex = (value, max) => (value > max ? max : value);

const useTeamSelectionGame = () => {
  const [pool, setPool] = useState(() => buildPlayerPool());
  const [currentIndex, setCurrentIndex] = useState(0);
  const [placements, setPlacements] = useState({});
  const [queueStatuses, setQueueStatuses] = useState(() => createQueueStatuses(pool.length));

  const slotsRemaining = PITCH_SLOTS.length - Object.keys(placements).length;
  const playersRemaining = pool.length - currentIndex;
  const currentPlayer = pool[currentIndex] || null;
  const isComplete = slotsRemaining === 0;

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
      if (placements[slotId]) return false;

      setPlacements((prev) => ({
        ...prev,
        [slotId]: currentPlayer,
      }));

      updateCurrentStatus(PLAYER_STATUS.PLACED);
      advanceQueue();
      return true;
    },
    [currentPlayer, isComplete, placements, updateCurrentStatus, advanceQueue]
  );

  const skipCurrentPlayer = useCallback(() => {
    if (!currentPlayer || !canSkip) return false;

    updateCurrentStatus(PLAYER_STATUS.SKIPPED);
    advanceQueue();
    return true;
  }, [currentPlayer, canSkip, updateCurrentStatus, advanceQueue]);

  const restart = useCallback(() => {
    const nextPool = buildPlayerPool();
    setPool(nextPool);
    setCurrentIndex(0);
    setPlacements({});
    setQueueStatuses(createQueueStatuses(nextPool.length));
  }, []);

  return {
    pool,
    queue,
    currentPlayer,
    currentIndex,
    placements,
    slotsRemaining,
    playersRemaining,
    canSkip,
    skipLocked,
    isComplete,
    placeCurrentPlayer,
    skipCurrentPlayer,
    restart,
  };
};

export default useTeamSelectionGame;

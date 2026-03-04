import { useMemo } from "react";
import Kit from "../../components/kit/kit";
import { DEFAULT_FORMATION_ID, getFormationSlots } from "../constants/teamSelectionConstants";

const Pitch = ({
  placements,
  oppositionPlacements,
  activeSlots,
  formations,
  formationId,
  currentPlayer,
  isComplete,
  onMovePlayer,
  onChangeFormation,
  onPlacePlayer,
}) => {
  const oppositionSlots = useMemo(
    () =>
      getFormationSlots(DEFAULT_FORMATION_ID).map((slot) => ({
        ...slot,
        y: 100 - slot.y,
      })),
    []
  );

  const handleSlotClick = (slotId) => {
    if (!currentPlayer) return;
    if (isComplete) return;
    if (placements[slotId]) return;
    onPlacePlayer(slotId);
  };

  const canDragSlot = (slotId, isGoalkeeper) => {
    if (isGoalkeeper) return false;
    if (isComplete) return false;
    return Boolean(placements[slotId]);
  };

  const handleDrop = (event, targetSlotId, targetIsGoalkeeper) => {
    event.preventDefault();
    if (targetIsGoalkeeper || isComplete) return;

    const fromSlotId = event.dataTransfer.getData("text/plain");
    if (!fromSlotId) return;

    onMovePlayer(fromSlotId, targetSlotId);
  };

  return (
    <section className="teamSelection__panel teamSelection__panel--pitch">
      <h2 className="teamSelection__panelTitle">Pitch</h2>

      <div className="teamSelection__pitchSurface">
        <div className="teamSelection__pitchCenterLine" />
        <div className="teamSelection__pitchCenterCircle" />

        {oppositionSlots.map((slot) => {
          const oppositionPlayer = oppositionPlacements?.[slot.id];
          if (!oppositionPlayer) return null;

          return (
            <div
              key={`opp-${slot.id}`}
              className="teamSelection__oppositionSlot"
              style={{
                left: `${slot.x}%`,
                top: `${slot.y}%`,
              }}
            >
              <Kit
                playerName={oppositionPlayer.playerName}
                playerTeam={oppositionPlayer.playerTeam}
                isGoalkeeper={slot.isGoalkeeper}
              />
            </div>
          );
        })}

        {activeSlots.map((slot) => {
          const placedPlayer = placements[slot.id];
          const isFilled = Boolean(placedPlayer);
          const draggable = canDragSlot(slot.id, slot.isGoalkeeper);
          const isPlaceable = !isFilled && Boolean(currentPlayer) && !isComplete;

          return (
            <button
              key={slot.id}
              type="button"
              className={`teamSelection__slot ${isFilled ? "teamSelection__slot--filled" : ""} ${
                slot.isGoalkeeper ? "teamSelection__slot--goalkeeper" : ""
              } ${isPlaceable ? "teamSelection__slot--placeable" : ""}`}
              style={{
                left: `${slot.x}%`,
                top: `${slot.y}%`,
              }}
              draggable={draggable}
              onClick={() => handleSlotClick(slot.id)}
              onDragStart={(event) => {
                if (!draggable) {
                  event.preventDefault();
                  return;
                }

                event.dataTransfer.effectAllowed = "move";
                event.dataTransfer.setData("text/plain", slot.id);
              }}
              onDragOver={(event) => {
                if (slot.isGoalkeeper || isComplete) return;
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
              }}
              onDrop={(event) => handleDrop(event, slot.id, slot.isGoalkeeper)}
            >
              {isFilled ? (
                <Kit
                  playerName={placedPlayer.playerName}
                  playerTeam={placedPlayer.playerTeam}
                  isGoalkeeper={slot.isGoalkeeper}
                />
              ) : (
                <div className="teamSelection__slotLabel">{slot.label}</div>
              )}
            </button>
          );
        })}
      </div>

      <div className="teamSelection__formationButtons">
        {formations.map((formation) => (
          <button
            key={formation.id}
            type="button"
            className={`teamSelection__formationBtn ${
              formationId === formation.id ? "teamSelection__formationBtn--active" : ""
            }`}
            onClick={() => onChangeFormation(formation.id)}
            disabled={isComplete}
          >
            {formation.label}
          </button>
        ))}
      </div>

      {isComplete ? null : (
        <div className="teamSelection__formationHint">
          You can switch formations and drag outfield players until the final player is placed.
        </div>
      )}
    </section>
  );
};

export default Pitch;

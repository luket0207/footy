import Button, { BUTTON_VARIANT } from "../../../engine/ui/button/button";
import { PITCH_SLOTS } from "../constants/teamSelectionConstants";

const Pitch = ({
  placements,
  currentPlayer,
  onPlacePlayer,
  onSkipPlayer,
  canSkip,
  skipLocked,
  slotsRemaining,
  playersRemaining,
}) => {
  return (
    <section className="teamSelection__panel">
      <h2 className="teamSelection__panelTitle">Pitch</h2>

      <div className="teamSelection__pitchStatus">
        <div>Slots remaining: {slotsRemaining}</div>
        <div>Players left: {playersRemaining}</div>
      </div>

      <div className="teamSelection__currentPlayer">
        <div className="teamSelection__currentTop">
          <div className="teamSelection__currentInfo">
            <div className="teamSelection__currentLabel">Current player</div>
            {currentPlayer ? (
              <>
                <div className="teamSelection__currentName">{currentPlayer.playerName}</div>
                <div className="teamSelection__currentMeta">{currentPlayer.playerTeam}</div>
              </>
            ) : (
              <div className="teamSelection__currentEmpty">No more players in queue.</div>
            )}
          </div>

          <Button variant={BUTTON_VARIANT.SECONDARY} onClick={onSkipPlayer} disabled={!canSkip}>
            Skip Player
          </Button>
        </div>
        {skipLocked ? (
          <div className="teamSelection__skipHint">
            Skip is disabled: all remaining players must be placed.
          </div>
        ) : null}
      </div>

      <div className="teamSelection__pitchGrid">
        {PITCH_SLOTS.map((slot) => {
          const placedPlayer = placements[slot.id];
          const isFilled = Boolean(placedPlayer);

          return (
            <button
              key={slot.id}
              type="button"
              className={`teamSelection__slot ${isFilled ? "teamSelection__slot--filled" : ""}`}
              disabled={!currentPlayer || isFilled}
              onClick={() => onPlacePlayer(slot.id)}
            >
              <div className="teamSelection__slotLabel">{slot.label}</div>
              {isFilled ? (
                <>
                  <div className="teamSelection__slotPlayer">{placedPlayer.playerName}</div>
                  <div className="teamSelection__slotMeta">{placedPlayer.playerTeam}</div>
                </>
              ) : currentPlayer ? (
                <div className="teamSelection__slotPreview">Place here</div>
              ) : (
                <div className="teamSelection__slotPreview">-</div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Pitch;

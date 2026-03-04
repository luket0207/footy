import Button, { BUTTON_VARIANT } from "../../../engine/ui/button/button";
import Kit from "../../components/kit/kit";

const CurrentPlayerPanel = ({
  currentPlayer,
  canSkip,
  skipLocked,
  slotsRemaining,
  playersRemaining,
  onSkipPlayer,
}) => {
  return (
    <section className="teamSelection__currentPlayer">
      <div className="teamSelection__currentTop">
        {currentPlayer ? (
          <div className="teamSelection__currentVisual">
            <Kit
              playerName={currentPlayer.playerName}
              playerTeam={currentPlayer.playerTeam}
              isGoalkeeper={currentPlayer.sourcePositionKey === "goalkeepers"}
              showName={false}
              className="teamSelection__currentKit"
            />
          </div>
        ) : null}

        <div className="teamSelection__currentInfo">
          <div className="teamSelection__currentLabel">Current player</div>
          {currentPlayer ? (
            <>
              <div className="teamSelection__currentName">{currentPlayer.playerName}</div>
              <div className="teamSelection__currentMeta">{currentPlayer.playerTeam}</div>
              <div className="teamSelection__currentMeta">
                Position: {currentPlayer.sourcePositionLabel}
              </div>
            </>
          ) : (
            <div className="teamSelection__currentEmpty">No more players in queue.</div>
          )}
        </div>

        <Button
          variant={BUTTON_VARIANT.SECONDARY}
          onClick={onSkipPlayer}
          disabled={!canSkip}
          className="teamSelection__currentSkipBtn"
        >
          Skip Player
        </Button>
      </div>

      <div className="teamSelection__currentStats">
        <div>Slots remaining: {slotsRemaining}</div>
        <div>Players left: {playersRemaining}</div>
      </div>

      {skipLocked ? (
        <div className="teamSelection__skipHint">
          Skip is disabled: all remaining players must be placed.
        </div>
      ) : null}
    </section>
  );
};

export default CurrentPlayerPanel;

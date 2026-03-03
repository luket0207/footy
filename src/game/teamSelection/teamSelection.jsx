import { useEffect, useMemo, useRef } from "react";
import Button, { BUTTON_VARIANT } from "../../engine/ui/button/button";
import { useModal, MODAL_BUTTONS } from "../../engine/ui/modal/modalContext";
import PlayerPoolList from "./components/playerPoolList";
import Pitch from "./components/pitch";
import TeamSelectionDebug from "./components/teamSelectionDebug";
import useTeamSelectionGame from "./hooks/useTeamSelectionGame";
import { TEAM_SELECTION_DEBUG, PITCH_SLOTS } from "./constants/teamSelectionConstants";
import { calculateTeamRating } from "./utils/teamCalculations";
import "./teamSelection.scss";

const TeamSelection = () => {
  const {
    queue,
    placements,
    currentPlayer,
    slotsRemaining,
    playersRemaining,
    canSkip,
    skipLocked,
    isComplete,
    placeCurrentPlayer,
    skipCurrentPlayer,
    restart,
  } = useTeamSelectionGame();

  const { openModal, closeModal } = useModal();
  const completionModalOpened = useRef(false);

  const teamResult = useMemo(() => calculateTeamRating(placements, PITCH_SLOTS), [placements]);

  useEffect(() => {
    if (!isComplete) {
      completionModalOpened.current = false;
      return;
    }

    if (completionModalOpened.current) return;
    completionModalOpened.current = true;

    openModal({
      modalTitle: "Team Complete",
      modalContent: (
        <div className="teamSelection__modalBody">
          <div className="teamSelection__modalTotal">Total Team Rating: {teamResult.total}</div>

          <div className="teamSelection__modalBreakdown">
            {teamResult.lines.map((line) => (
              <div key={line.slotId} className="teamSelection__modalRow">
                <span>{line.slotLabel}</span>
                <span>
                  {line.playerName} ({line.playerTeam})
                </span>
              </div>
            ))}
          </div>
        </div>
      ),
      buttons: MODAL_BUTTONS.CUSTOM_TEXT,
      customButtonText: "Start Again",
      onClick: () => {
        closeModal();
        restart();
      },
    });
  }, [isComplete, openModal, closeModal, restart, teamResult]);

  return (
    <div className="teamSelection">
      <header className="teamSelection__header">
        <div>
          <h1>Blind Team Selection</h1>
          <p>Build your squad from a hidden queue of 50 players.</p>
        </div>

        <Button variant={BUTTON_VARIANT.TERTIARY} to="/">
          Back to Home
        </Button>
      </header>

      <div className="teamSelection__layout">
        <div className="teamSelection__main">
          <PlayerPoolList queue={queue} />
          <Pitch
            placements={placements}
            currentPlayer={currentPlayer}
            onPlacePlayer={placeCurrentPlayer}
            onSkipPlayer={skipCurrentPlayer}
            canSkip={canSkip}
            skipLocked={skipLocked}
            slotsRemaining={slotsRemaining}
            playersRemaining={playersRemaining}
          />
        </div>

        {TEAM_SELECTION_DEBUG ? <TeamSelectionDebug queue={queue} /> : null}
      </div>
    </div>
  );
};

export default TeamSelection;

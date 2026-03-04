import { useEffect, useMemo, useRef } from "react";
import { useLocation } from "react-router-dom";
import Button, { BUTTON_VARIANT } from "../../engine/ui/button/button";
import { useModal, MODAL_BUTTONS } from "../../engine/ui/modal/modalContext";
import PlayerPoolList from "./components/playerPoolList";
import CurrentPlayerPanel from "./components/currentPlayerPanel";
import Pitch from "./components/pitch";
import TeamSelectionDebug from "./components/teamSelectionDebug";
import {
  getOppositionDifficultyById,
  OPPOSITION_ANY_TEAM,
} from "./constants/oppositionTeamConstants";
import useTeamSelectionGame from "./hooks/useTeamSelectionGame";
import { TEAM_SELECTION_DEBUG } from "./constants/teamSelectionConstants";
import { calculateTeamRating } from "./utils/teamCalculations";
import "./teamSelection.scss";

const TeamSelection = () => {
  const location = useLocation();
  const selectedDifficulty = useMemo(
    () => getOppositionDifficultyById(location.state?.difficultyId),
    [location.state]
  );
  const selectedOppositionTeam = location.state?.oppositionTeamFilter || OPPOSITION_ANY_TEAM;

  const {
    queue,
    oppositionTeam,
    placements,
    formationId,
    formations,
    activeSlots,
    currentPlayer,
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
  } = useTeamSelectionGame({
    oppositionDifficultyId: selectedDifficulty.id,
    oppositionTeamFilter: selectedOppositionTeam,
  });

  const { openModal, closeModal } = useModal();
  const completionModalOpened = useRef(false);

  const teamResult = useMemo(() => calculateTeamRating(placements, activeSlots), [placements, activeSlots]);
  const oppositionRating = oppositionTeam?.total || 0;
  const winnerText =
    teamResult.total > oppositionRating
      ? "You Win"
      : teamResult.total < oppositionRating
        ? "Opposition Wins"
        : "Draw";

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
          <div className="teamSelection__modalTotal">Your Team Rating: {teamResult.total}</div>
          <div className="teamSelection__modalTotal">
            Opposition Rating ({oppositionTeam?.difficulty?.label || selectedDifficulty.label}):{" "}
            {oppositionRating}
          </div>
          <div className="teamSelection__modalResult">Result: {winnerText}</div>
        </div>
      ),
      buttons: MODAL_BUTTONS.CUSTOM_TEXT,
      customButtonText: "Start Again",
      onClick: () => {
        closeModal();
        restart();
      },
    });
  }, [
    isComplete,
    openModal,
    closeModal,
    restart,
    teamResult.total,
    oppositionTeam,
    selectedDifficulty.label,
    oppositionRating,
    winnerText,
  ]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.defaultPrevented) return;
      if (event.repeat) return;
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key.toLowerCase() !== "s") return;

      const target = event.target;
      const isTextEntryElement =
        target instanceof HTMLElement &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable);

      if (isTextEntryElement) return;

      event.preventDefault();
      skipCurrentPlayer();
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [skipCurrentPlayer]);

  return (
    <div className="teamSelection">
      <div className="teamSelection__layout">
        <div className="teamSelection__main">
          <div className="teamSelection__queueColumn">
            <CurrentPlayerPanel
              currentPlayer={currentPlayer}
              canSkip={canSkip}
              skipLocked={skipLocked}
              slotsRemaining={slotsRemaining}
              playersRemaining={playersRemaining}
              onSkipPlayer={skipCurrentPlayer}
            />
            <PlayerPoolList queue={queue} />
            <Button variant={BUTTON_VARIANT.TERTIARY} to="/" className="teamSelection__queueBackButton">
              Back to Home
            </Button>
          </div>

          <Pitch
            placements={placements}
            oppositionPlacements={oppositionTeam?.placements}
            activeSlots={activeSlots}
            formations={formations}
            formationId={formationId}
            currentPlayer={currentPlayer}
            isComplete={isComplete}
            onPlacePlayer={placeCurrentPlayer}
            onMovePlayer={movePlacedPlayer}
            onChangeFormation={changeFormation}
          />
        </div>

        {TEAM_SELECTION_DEBUG ? <TeamSelectionDebug queue={queue} /> : null}
      </div>
    </div>
  );
};

export default TeamSelection;

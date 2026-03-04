import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Button, { BUTTON_VARIANT } from "../../engine/ui/button/button";
import { useModal, MODAL_BUTTONS } from "../../engine/ui/modal/modalContext";
import {
  OPPOSITION_DIFFICULTIES,
  getOppositionTeamOptions,
} from "../teamSelection/constants/oppositionTeamConstants";
import DifficultyPickerModal from "./components/difficultyPickerModal";
import "./home.scss";

const Home = () => {
  const navigate = useNavigate();
  const { openModal, closeModal } = useModal();
  const oppositionTeams = getOppositionTeamOptions();

  const handleSelectDifficulty = useCallback(
    (difficultyId, oppositionTeamFilter) => {
      closeModal();
      navigate("/team-selection", { state: { difficultyId, oppositionTeamFilter } });
    },
    [closeModal, navigate]
  );

  const handleOpenDifficultyModal = useCallback(() => {
    openModal({
      modalTitle: "Select Opposition Difficulty",
      modalContent: (
        <DifficultyPickerModal
          difficulties={OPPOSITION_DIFFICULTIES}
          teams={oppositionTeams}
          onSelectDifficulty={handleSelectDifficulty}
        />
      ),
      buttons: MODAL_BUTTONS.NONE,
    });
  }, [openModal, handleSelectDifficulty, oppositionTeams]);

  return (
    <div className="home">
      <div className="home_content">
        <h1>Footy Draft Simulator</h1>
        <Button variant={BUTTON_VARIANT.PRIMARY} onClick={handleOpenDifficultyModal}>
          Start Team Selection
        </Button>
      </div>
    </div>
  );
};

export default Home;

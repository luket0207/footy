import { useState } from "react";
import Button, { BUTTON_VARIANT } from "../../../engine/ui/button/button";
import { OPPOSITION_ANY_TEAM } from "../../teamSelection/constants/oppositionTeamConstants";

const DifficultyPickerModal = ({ difficulties, teams, onSelectDifficulty }) => {
  const [selectedTeam, setSelectedTeam] = useState(OPPOSITION_ANY_TEAM);

  return (
    <div className="home__difficultyPicker">
      <p className="home__difficultyPickerIntro">Choose opposition difficulty:</p>
      <label className="home__difficultyTeamField">
        <span className="home__difficultyTeamLabel">Team</span>
        <select
          className="home__difficultyTeamSelect"
          value={selectedTeam}
          onChange={(event) => setSelectedTeam(event.target.value)}
        >
          {teams.map((team) => (
            <option key={team} value={team}>
              {team === OPPOSITION_ANY_TEAM ? "Any" : team}
            </option>
          ))}
        </select>
      </label>

      <div className="home__difficultyGrid">
        {difficulties.map((difficulty) => (
          <Button
            key={difficulty.id}
            variant={BUTTON_VARIANT.PRIMARY}
            onClick={() => onSelectDifficulty(difficulty.id, selectedTeam)}
            className="home__difficultyButton"
          >
            <span className="home__difficultyButtonLabel">{difficulty.label}</span>
            <span className="home__difficultyButtonRange">
              Team Rating {difficulty.minRating}-{difficulty.maxRating}
            </span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default DifficultyPickerModal;

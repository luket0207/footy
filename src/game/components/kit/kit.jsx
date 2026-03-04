import "./kit.scss";

const TEAM_KIT_COLOURS = Object.freeze({
  Liverpool: { primary: "#c8102e", accent: "#f4f4f4" },
  Arsenal: { primary: "#d00027", accent: "#f4f4f4" },
  "Manchester United": { primary: "#da291c", accent: "#111111" },
  "Manchester City": { primary: "#6cabdd", accent: "#f4f4f4" },
  Chelsea: { primary: "#034694", accent: "#f4f4f4" },
  "Tottenham Hotspur": { primary: "#f4f4f4", accent: "#0f1f56" },
  "Aston Villa": { primary: "#670e36", accent: "#95bfe5" },
  "Newcastle United": { primary: "#111111", accent: "#f4f4f4" },
  Everton: { primary: "#003399", accent: "#f4f4f4" },
});

const DEFAULT_KIT = Object.freeze({ primary: "#2f8f46", accent: "#f4f4f4" });
const GOALKEEPER_KITS = Object.freeze([
  { primary: "#b9ef8b", accent: "#1f4b1d" },
  { primary: "#ffe168", accent: "#5b4b00" },
]);

const pickGoalkeeperKit = (playerName = "") => {
  const hash = Array.from(playerName).reduce((sum, char) => sum + char.charCodeAt(0), 0);
  return GOALKEEPER_KITS[hash % GOALKEEPER_KITS.length];
};

const Kit = ({ playerName, playerTeam, isGoalkeeper = false, showName = true, className = "" }) => {
  const colours = isGoalkeeper
    ? pickGoalkeeperKit(playerName)
    : TEAM_KIT_COLOURS[playerTeam] || DEFAULT_KIT;

  const rootClassName = className ? `kit ${className}` : "kit";

  return (
    <div className={rootClassName}>
      <svg
        className="kit__shirt"
        viewBox="0 0 64 64"
        role="img"
        aria-label={`${playerTeam} ${isGoalkeeper ? "goalkeeper " : ""}kit`}
        style={{
          "--kit-primary": colours.primary,
          "--kit-accent": colours.accent,
        }}
      >
        <path
          className="kit__shirtBase"
          d="M20 8L26 5H38L44 8L55 15L50 27L44 24V57H20V24L14 27L9 15Z"
        />
        <path
          className="kit__shirtAccent"
          d="M26 5H38L36 13H28Z"
        />
      </svg>

      {showName ? (
        <div className="kit__name" title={playerName}>
          {playerName}
        </div>
      ) : null}
    </div>
  );
};

export default Kit;

import goalkeepers from "../../../assets/gameContent/players/goalkeepers";
import leftBacks from "../../../assets/gameContent/players/leftBacks";
import centreBacks from "../../../assets/gameContent/players/centreBacks";
import rightBacks from "../../../assets/gameContent/players/rightBacks";
import centreMid from "../../../assets/gameContent/players/centreMid";
import leftWing from "../../../assets/gameContent/players/leftWing";
import rightWing from "../../../assets/gameContent/players/rightWing";
import strikers from "../../../assets/gameContent/players/strikers";

export const TEAM_SELECTION_DEBUG = true;
export const PLAYER_POOL_SIZE = 50;
export const BASE_POSITION_PICK_COUNT = 3;
export const EXTRA_CENTRAL_PICK_COUNT = 3;
export const STAGED_POOL_TARGET = 33;
export const EXTRA_CENTRAL_POSITIONS = ["centreBacks", "centreMid"];

export const POSITION_POOLS = [
  { key: "goalkeepers", label: "Goalkeeper", shortLabel: "GK", players: goalkeepers },
  { key: "leftBacks", label: "Left Back", shortLabel: "LB", players: leftBacks },
  { key: "centreBacks", label: "Centre Back", shortLabel: "CB", players: centreBacks },
  { key: "rightBacks", label: "Right Back", shortLabel: "RB", players: rightBacks },
  { key: "centreMid", label: "Centre Mid", shortLabel: "CM", players: centreMid },
  { key: "leftWing", label: "Left Wing", shortLabel: "LW", players: leftWing },
  { key: "rightWing", label: "Right Wing", shortLabel: "RW", players: rightWing },
  { key: "strikers", label: "Striker", shortLabel: "ST", players: strikers },
];

export const PITCH_SLOTS = [
  { id: "gk", label: "GK", ratingKey: "gkRating" },
  { id: "lb", label: "LB", ratingKey: "lbRating" },
  { id: "cb1", label: "CB 1", ratingKey: "cbRating" },
  { id: "cb2", label: "CB 2", ratingKey: "cbRating" },
  { id: "rb", label: "RB", ratingKey: "rbRating" },
  { id: "cm1", label: "CM 1", ratingKey: "cmRating" },
  { id: "cm2", label: "CM 2", ratingKey: "cmRating" },
  { id: "lw", label: "LW", ratingKey: "lwRating" },
  { id: "rw", label: "RW", ratingKey: "rwRating" },
  { id: "st1", label: "ST 1", ratingKey: "stRating" },
  { id: "st2", label: "ST 2", ratingKey: "stRating" },
];

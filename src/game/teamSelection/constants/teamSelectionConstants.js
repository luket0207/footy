import goalkeepers from "../../../assets/gameContent/players/premierLeague/goalkeepers";
import leftBacks from "../../../assets/gameContent/players/premierLeague/leftBacks";
import centreBacks from "../../../assets/gameContent/players/premierLeague/centreBacks";
import rightBacks from "../../../assets/gameContent/players/premierLeague/rightBacks";
import centreMid from "../../../assets/gameContent/players/premierLeague/centreMid";
import leftWing from "../../../assets/gameContent/players/premierLeague/leftWing";
import rightWing from "../../../assets/gameContent/players/premierLeague/rightWing";
import strikers from "../../../assets/gameContent/players/premierLeague/strikers";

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

export const SLOT_DEFINITIONS = Object.freeze({
  gk: { id: "gk", label: "GK", ratingKey: "gkRating", isGoalkeeper: true },
  lb: { id: "lb", label: "LB", ratingKey: "lbRating", isGoalkeeper: false },
  cb1: { id: "cb1", label: "CB", ratingKey: "cbRating", isGoalkeeper: false },
  cb2: { id: "cb2", label: "CB", ratingKey: "cbRating", isGoalkeeper: false },
  rb: { id: "rb", label: "RB", ratingKey: "rbRating", isGoalkeeper: false },
  cm1: { id: "cm1", label: "CM", ratingKey: "cmRating", isGoalkeeper: false },
  cm2: { id: "cm2", label: "CM", ratingKey: "cmRating", isGoalkeeper: false },
  cm3: { id: "cm3", label: "CM", ratingKey: "cmRating", isGoalkeeper: false },
  lw: { id: "lw", label: "LW", ratingKey: "lwRating", isGoalkeeper: false },
  rw: { id: "rw", label: "RW", ratingKey: "rwRating", isGoalkeeper: false },
  st1: { id: "st1", label: "ST", ratingKey: "stRating", isGoalkeeper: false },
  st2: { id: "st2", label: "ST", ratingKey: "stRating", isGoalkeeper: false },
});

export const FORMATIONS = Object.freeze([
  {
    id: "442",
    label: "4-4-2",
    slots: [
      { id: "gk", x: 50, y: 94 },
      { id: "rb", x: 78, y: 81 },
      { id: "cb1", x: 60, y: 81 },
      { id: "cb2", x: 40, y: 81 },
      { id: "lb", x: 22, y: 81 },
      { id: "rw", x: 78, y: 69 },
      { id: "cm1", x: 60, y: 69 },
      { id: "cm2", x: 40, y: 69 },
      { id: "lw", x: 22, y: 69 },
      { id: "st1", x: 38, y: 58 },
      { id: "st2", x: 62, y: 58 },
    ],
  },
  {
    id: "433",
    label: "4-3-3",
    slots: [
      { id: "gk", x: 50, y: 94 },
      { id: "rb", x: 78, y: 81 },
      { id: "cb1", x: 60, y: 81 },
      { id: "cb2", x: 40, y: 81 },
      { id: "lb", x: 22, y: 81 },
      { id: "cm1", x: 32, y: 69 },
      { id: "cm2", x: 50, y: 69 },
      { id: "cm3", x: 68, y: 69 },
      { id: "rw", x: 78, y: 60 },
      { id: "st1", x: 50, y: 58 },
      { id: "lw", x: 22, y: 60 },
    ],
  },
  {
    id: "352",
    label: "3-5-2",
    slots: [
      { id: "gk", x: 50, y: 94 },
      { id: "rb", x: 68, y: 81 },
      { id: "cb1", x: 50, y: 81 },
      { id: "lb", x: 32, y: 81 },
      { id: "rw", x: 80, y: 69 },
      { id: "cm1", x: 62, y: 69 },
      { id: "cm2", x: 50, y: 69 },
      { id: "cm3", x: 38, y: 69 },
      { id: "lw", x: 20, y: 69 },
      { id: "st1", x: 38, y: 58 },
      { id: "st2", x: 62, y: 58 },
    ],
  },
]);

export const DEFAULT_FORMATION_ID = "442";

export const getFormationById = (formationId) =>
  FORMATIONS.find((formation) => formation.id === formationId) || FORMATIONS[0];

export const getFormationSlots = (formationId) => {
  const formation = getFormationById(formationId);

  return formation.slots.map((slot) => ({
    ...slot,
    ...SLOT_DEFINITIONS[slot.id],
  }));
};

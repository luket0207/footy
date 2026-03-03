export const getPlayerSlotRating = (player, ratingKey) => {
  if (!player || !ratingKey) return 0;
  const rating = Number(player[ratingKey]);
  return Number.isFinite(rating) ? rating : 0;
};

export const calculateTeamRating = (placements, pitchSlots) => {
  const lines = pitchSlots.map((slot) => {
    const player = placements[slot.id] || null;
    const rating = getPlayerSlotRating(player, slot.ratingKey);

    return {
      slotId: slot.id,
      slotLabel: slot.label,
      ratingKey: slot.ratingKey,
      rating,
      playerName: player ? player.playerName : "-",
      playerTeam: player ? player.playerTeam : "-",
    };
  });

  const total = lines.reduce((sum, line) => sum + line.rating, 0);

  return { total, lines };
};

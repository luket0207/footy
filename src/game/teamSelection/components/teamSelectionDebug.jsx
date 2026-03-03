const TeamSelectionDebug = ({ queue }) => {
  return (
    <section className="teamSelection__debug">
      <h2 className="teamSelection__panelTitle">Debug Pool</h2>
      <p className="teamSelection__panelSubtitle">Full generated queue (always visible).</p>

      <div className="teamSelection__debugList">
        {queue.map((player, index) => (
          <div key={player.id} className={`teamSelection__debugRow teamSelection__debugRow--${player.viewState}`}>
            <span>{index + 1}.</span>
            <span>{player.playerName}</span>
            <span>{player.playerTeam}</span>
            <span>{player.sourcePositionShortLabel}</span>
            <span>{player.viewState}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TeamSelectionDebug;

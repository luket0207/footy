const PlayerPoolList = ({ queue }) => {
  return (
    <section className="teamSelection__panel">
      <h2 className="teamSelection__panelTitle">Player Queue</h2>
      <p className="teamSelection__panelSubtitle">Current player is visible, future players are hidden.</p>

      <ul className="teamSelection__queueList">
        {queue.map((player, index) => {
          const isHidden = player.viewState === "hidden";

          return (
            <li
              key={player.id}
              className={`teamSelection__queueItem teamSelection__queueItem--${player.viewState}`}
            >
              <div className="teamSelection__queueIndex">{index + 1}</div>

              <div className="teamSelection__queueBody">
                {isHidden ? (
                  <span className="teamSelection__queueHidden">Hidden player</span>
                ) : (
                  <>
                    <div className="teamSelection__queueName">{player.playerName}</div>
                    <div className="teamSelection__queueMeta">{player.playerTeam}</div>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default PlayerPoolList;

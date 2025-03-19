import { useState, useRef } from "react";

export default function Player() {

  const playerNameSet = useRef();

  const [playerName, setPlayerName] = useState();

  function handleClick() {
    setPlayerName(playerNameSet.current.value);
  }

  return (
    <section id="player">
      <h2>Welcome {playerName ?? 'unknown entity'} entity</h2>
      <p>
        <input ref={playerNameSet} type="text"/>
        <button onClick={handleClick}>Set Name</button>
      </p>
    </section>
  );
}

import { use, useState } from "react";

export default function ScoreBoard({ playersPromise }) {
  const players = use(playersPromise);
  console.log(players);
  return (
    <div className="card2">
      <h1>Players scoreboard</h1>
      <Players players={players}></Players>
    </div>
  );
}

function Players({ players }) {
  const todayPlayers = players;
  return (
    <div>
      {todayPlayers.map((player) => (
        <div className="card2 ">
          <h4>Name: {player.name}</h4>
          <Button></Button>
        </div>
      ))}
    </div>
  );
}

function Button() {
  const [count, setCount] = useState(0);
  function increase() {
    setCount(count + 1);
  }
  function increase4() {
    setCount(count + 4);
  }
  function increase6() {
    setCount(count + 6);
  }
  return (
    <div>
      <h4>Score : {count}</h4>
      <button className="text-amber-400" onClick={increase}>
        Single
      </button>
      <button onClick={increase4}>Four</button>
      <button onClick={increase6}>six</button>
    </div>
  );
}

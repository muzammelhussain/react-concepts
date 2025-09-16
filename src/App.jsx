import { useState } from "react";
import "./App.css";
import Buttons from "./EvenHandler";
import ScoreBoard from "./UseState";
import { Suspense } from "react";

const fetchPlayers = async () => {
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  return res.json();
};

function App() {
  const [count, setCount] = useState(0);

  const playersPromise = fetchPlayers();

  return (
    <>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
      </div>

      <Suspense fallback={<h4>Players they will play today......</h4>}>
        <ScoreBoard playersPromise={playersPromise}></ScoreBoard>
      </Suspense>
      <Buttons></Buttons>
    </>
  );
}

export default App;

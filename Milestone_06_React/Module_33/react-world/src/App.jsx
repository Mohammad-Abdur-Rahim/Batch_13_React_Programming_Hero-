import { Suspense } from "react";
import "./App.css";
import Countries from "./Countries";

// 1st step promise setup
const countries_Promise = fetch(
  "https://openapi.programming-hero.com/api/all",
).then((res) => res.json());

function App() {
  return (
    <>
      <div>
        <h1>Module 33 Setup Done</h1>
        {/* // 2nd step pass api ok */}
        <Suspense fallback={<h2>Loading .......</h2>}>
        <Countries countries_Promise={countries_Promise}></Countries>
        </Suspense>

      </div>
    </>
  );
}

export default App;

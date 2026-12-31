import { Suspense, useState } from "react";
import "./App.css";
import Navbar from "./components/navbar/Navbar";
import Players from "./components/players/Players";
import Hero from "./components/navbar/Hero";
import { ToastContainer } from "react-toastify";

// Fetch json Data from public folder step : 01
const fetchPlayer = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

function App() {
  // create promise and send Players component  step : 02
  const playerPromise = fetchPlayer();
  const [coin, setCoins] = useState(59000);
   const [isSelected, setIsSelected] = useState(false);
  return (
    <>
      <Navbar coin={coin} />
      <Hero />
      <Suspense
        fallback={
          <span className="loading loading-infinity loading-4xl"></span>
        }
      >
        <Players
          playerPromise={playerPromise}
          coin={coin}
          setCoins={setCoins} 
          isSelected={isSelected}
          setIsSelected={setIsSelected}
        />
      </Suspense>
      <ToastContainer />
    </>
  );
}

export default App;

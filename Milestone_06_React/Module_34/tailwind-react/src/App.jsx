import { Suspense } from "react";
import "./App.css";
import Daisy_Nav from "./components/daisyNav/Daisy_Nav";
import Pricing_Options from "./components/Pricing_Options";

const pricing_Promise = fetch('public/pricing_Data.json').then((res) => res.json());


function App() {
  return (
    <>
    <header>
    <Daisy_Nav></Daisy_Nav>
    </header>
    <main>
    <Suspense fallback={<span className="loading loading-infinity loading-xl"></span>}>
      <Pricing_Options pricing_Promise={pricing_Promise}></Pricing_Options>
    </Suspense>
    </main>
    <footer>

    </footer>
    </>
  );
}
export default App;
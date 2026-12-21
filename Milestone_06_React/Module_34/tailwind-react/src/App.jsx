import { Suspense } from "react";
import "./App.css";
import Daisy_Nav from "./components/daisyNav/Daisy_Nav";
import Pricing_Options from "./components/Pricing_Options";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
const data = [
  { name: "Jan", uv: 400, pv: 240 },
  { name: "Feb", uv: 300, pv: 450 },
  { name: "Mar", uv: 500, pv: 350 },
  { name: "Apr", uv: 700, pv: 600 },
  { name: "May", uv: 600, pv: 750 },
];

const pricing_Promise = fetch("public/pricing_Data.json").then((res) =>
  res.json(),
);

function App() {
  return (
    <>
      <header>
        <Daisy_Nav></Daisy_Nav>
      </header>
      <main>
        <Suspense
          fallback={
            <span className="loading loading-infinity loading-xl"></span>
          }
        >
          <Pricing_Options pricing_Promise={pricing_Promise}></Pricing_Options>
        </Suspense>
      </main>
      <footer>
        <LineChart width={700} height={300} data={data}>
          <CartesianGrid strokeDasharray="5 5" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="uv" stroke="#8884d8" />
          <Line type="monotone" dataKey="pv" stroke="#82ca9d" />
        </LineChart>
      </footer>
    </>
  );
}
export default App;

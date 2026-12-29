import React, { use } from "react";
import Available from "../available/Available";
const Players = ({ playerPromise }) => {
  const players_Data = use(playerPromise);
  console.log(players_Data);
  return (
    <>
      <div className="flex justify-between items-center w-10/12 mx-auto pt-10 md:pt-20">
        <div>
          <h2 className="font-bold text-sm md:text-2xl">Available Players</h2>
        </div>
        <div className="space-x-2 md:space-x-5">
          <button className="btn btn-warning text-black font-medium  text-sm md:text-xl">
            Available
          </button>
          <button className="btn text-black font-medium  text-sm md:text-xl">
            Selected (<span>0</span>)
          </button>
        </div>
      </div>
      <Available players_Data={players_Data} />
    </>
  );
};

export default Players;

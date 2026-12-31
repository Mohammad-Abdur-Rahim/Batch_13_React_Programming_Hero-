import React, { use, useState } from "react";
import Available from "../available/Available";
import Selected from "../selected/Selected";
const Players = ({ playerPromise, setCoins, coin , setIsSelected,isSelected }) => {
  const players_Data = use(playerPromise);
  console.log(players_Data);

  const [selected, setSelected] = useState(true);
  console.log(selected, "selected");
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  return (
    <>
      <div className="flex justify-between gap-1 items-center w-10/12 mx-auto pt-10 md:pt-20">
        <div>
          {selected === true ? (
            <h2 className="font-bold text-sm md:text-2xl">Available Players</h2>
          ) : (
            <h2 className="font-bold text-sm md:text-2xl">
              Select Players({selectedPlayers.length}/{players_Data.length})
            </h2>
          )}
        </div>

        {/* // Functional btn ...................... */}
        <div className="md:space-x-2 ">
          <button
            onClick={() => setSelected(true)}
            className={`btn ${selected === true ? "bg-[#FCBA0B]" : " "} text-black font-medium  text-sm md:text-xl`}
          >
            Available
          </button>
          <button
            onClick={() => setSelected(false)}
            selectedPlayers={selectedPlayers}
            className={`btn ${selected === false ? "bg-[#FCBA0B]" : " "} text-black font-medium  text-sm md:text-xl`}
          >
            Selected (<span>{selectedPlayers.length}</span>)
          </button>
          {/* // Functional btn ...................... */}
        </div>
      </div>

      {selected === true ? (
        <Available
          players_Data={players_Data}
          coin={coin}
          setCoins={setCoins}
          selectedPlayers={selectedPlayers}
          setSelectedPlayers={setSelectedPlayers}
            isSelected={isSelected}
          setIsSelected={setIsSelected}
        />
      ) : (
        <Selected
          selectedPlayers={selectedPlayers}
          setSelectedPlayers={setSelectedPlayers}
          coin={coin}
          setCoins={setCoins}
            isSelected={isSelected}
          setIsSelected={setIsSelected}
        ></Selected>
      )}

      {/* <Available players_Data={players_Data} />
      <Selected></Selected> */}
    </>
  );
};

export default Players;

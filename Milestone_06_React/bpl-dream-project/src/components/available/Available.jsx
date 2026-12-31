import React from "react";
import Card from "../navbar/Card";

const Available = ({
  players_Data,
  setCoins,
  coin,
  selectedPlayers,
  setSelectedPlayers,
  isSelected,setIsSelected
}) => {
  console.log(players_Data);

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 lg:gap-6 w-10/12 mx-auto py-5">
        {players_Data.map((player) => {
          return (
            <Card
              key={player.playerName}
              player={player}
              setCoins={setCoins}
              coin={coin}
              selectedPlayers={selectedPlayers}
              setSelectedPlayers={setSelectedPlayers}
                isSelected={isSelected}
          setIsSelected={setIsSelected}
            ></Card>
          );
        })}
      </div>
    </>
  );
};

export default Available;

import React from "react";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaUserAlt } from "react-icons/fa";
import { toast } from "react-toastify";

const Selected = ({ selectedPlayers, setSelectedPlayers, coin, setCoins }) => {
  console.log(selectedPlayers, "selected players");
  const handleDeleteSelectedPlayer = (player) => {
    const filterPlayer = selectedPlayers.filter(
      (selectedPlayer) => selectedPlayer.playerName !== player.playerName,
    );
    setSelectedPlayers(filterPlayer);
    setCoins(coin + player.price);
    toast.warning(`${player.playerName} Remove Item`);
  };
  return (
    <div>

      {selectedPlayers.length === 0 ? <div className="w-10/12 mx-auto m-2 p-10 bg-amber-200 h-30 text-center text-2xl rounded"><h2>No Players Selected ..</h2></div> : selectedPlayers.map((player) => {
        return (
          <div
            className="flex items-center gap-2 md:gap-6 justify-between p-2 md:p-5 rounded-2xl border w-10/12 mx-auto my-10"
            key={player.playerId}
          >
            <div className="flex items-center gap-4">
              <img
                className="w-30 h-25 rounded-xl"
                src={player.playerImage}
                alt={player.playerName}
              />
              <div>
                <h2 className="font-bold text-[#312001] flex items-center gap-3">
                 
                  <FaUserAlt />
                  {player.playerName}
                </h2>
                <p>{player.playerType}</p>
              </div>
            </div>

            <button
              className="text-xl md:text-3xl text-red-700 font-semibold cursor-pointer"
              onClick={() => handleDeleteSelectedPlayer(player)}
            >
              <RiDeleteBin6Line />
            </button>
          </div>
        );
      })}
      
    </div>
  );
};

export default Selected;

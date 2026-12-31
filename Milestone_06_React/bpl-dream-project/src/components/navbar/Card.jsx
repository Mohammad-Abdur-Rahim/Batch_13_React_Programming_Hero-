import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { FaRegFlag } from "react-icons/fa6";
import { TiStarHalfOutline } from "react-icons/ti";
import { toast } from "react-toastify";
const Card = ({
  player,
  coin,
  setCoins,
  selectedPlayers,
  setSelectedPlayers,
}) => {
  const [isSelected, setIsSelected] = useState(false);
  // console.log(player.price);
  const handleChosePlayer = () => {
    {
      setIsSelected(!isSelected);
      let newCoin = coin - player.price;
      if (newCoin >= 0) {
        setCoins(coin - player.price);
      } else {
        toast.warning("not avialable Money");
        setIsSelected(false);
        return;
      }

      toast.success(`${player.playerName}'is selected'`);
      setSelectedPlayers([...selectedPlayers, player]);
    }
  };
  return (
    <div className="card bg-base-100 border border-gray-300 shadow-sm p-3">
      <figure>
        <img
          className="w-96 h-62.5 lg:w-120 lg:h-80 object-cover object-top pos rounded-xl"
          src={player.playerImage}
          alt={player.playerName}
        />
      </figure>
      <div className="card-body">
        <div className="flex items-center gap-3 text-xl">
          <FaUser />
          <h2 className="card-title text-xl">{player.playerName}</h2>
        </div>

        <div className="flex justify-between items-center gap-3 border-b border-gray-300 pb-3 mb-3">
          <div className="flex items-center gap-3">
            <FaRegFlag />
            <h2 className="text-gray-600">{player.playerCountry}</h2>
          </div>
          <div>
            <button className="btn btn-sm text-gray-600 rounded-md">
              {player.playerType}
            </button>
          </div>
        </div>
        <div className="space-y-7">
          <div className="flex justify-between items-center ">
            <div>
              <p>Rating</p>
            </div>
            <div className="flex justify-center items-center gap-2">
              <TiStarHalfOutline /> <p className="">{player.rating}</p>
            </div>
          </div>

          <div className="flex justify-between items-center gap-3 pb-3 mb-3">
            <div className="">
              <p className=" font-bold ">Left-Hand-Bat</p>
            </div>
            <div>
              <p>{player.batstyle}</p>
            </div>
          </div>

          <div className="flex justify-between items-center gap-3 ">
            <div className="">
              <p className=" font-bold">
                Price: $<span>{player.price}</span>
              </p>
            </div>
            <div>
              <button
                onClick={handleChosePlayer}
                disabled={isSelected}
                className={`" border border-gray-300 px-3 py-1 rounded-md  text-white font-bold cursor-pointer bg-[#0066ff]  hover:bg-[#f73b35] hover:scale-105 transition-all duration-300" ${isSelected ? "bg-[#f73b35] hover:bg-[#0066ff]" : "bg-[#0066ff] hover:bg-[#f73b35]"}`}
              >
                {isSelected === true ? "Selected " : "Choose Player"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;

import React from "react";

import { FaUser } from "react-icons/fa";
import { FaRegFlag } from "react-icons/fa6";
import { TiStarHalfOutline } from "react-icons/ti";

const Available = ({ players_Data }) => {
  console.log(players_Data);
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 lg:gap-6 w-10/12 mx-auto py-5">
        {players_Data.map((player) => {
          return (
            <div className="card bg-base-100 w-96 border border-gray-300 shadow-sm p-3">
              <figure>
                <img
                  className="w-87.5 h-62.5 object-cover rounded-xl"
                  src={player.playerImage}
                  alt={player.playerName}
                />
              </figure>
              <div className="card-body">
                <div className="flex items-center gap-3 text-xl">
                  <FaUser />
                  <h2 className="card-title text-xl">{player.playerName}</h2>
                </div>

                <div className="flex justify-between items-center gap-3 border-b-1 border-gray-300 pb-3 mb-3">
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
                      <button className=" border border-gray-300 px-3 py-1 rounded-md  text-white font-bold cursor-pointer bg-[#f73b35]">
                        Choose Player
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Available;

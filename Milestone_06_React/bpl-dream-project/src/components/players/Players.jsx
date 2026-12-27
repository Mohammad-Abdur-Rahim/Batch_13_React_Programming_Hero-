import React, { use } from "react";
import Available from "../available/Available";
import { FaUser } from "react-icons/fa";
import { FaRegFlag } from "react-icons/fa6";
import kohli from "../../assets/kohli.png";
const Players = ({ playerPromise }) => {
  const players_Data = use(playerPromise);
  console.log(players_Data);
  return (
    <div className="w-10/12 mx-auto">
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure>
          <img
            src={kohli}
            alt="Virat Kohli"
          />
        </figure>
        <div className="card-body">
          <div className="flex items-center gap-3 text-xl">
            <FaUser />
            <h2 className="card-title text-xl">Virat Kohli</h2>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-center gap-3 border-b-1 border-gray-300 pb-3 mb-3">
            <div className="flex items-center gap-3">
              <FaRegFlag />
              <h2 className="text-gray-600">Bangladesh</h2>
            </div>
            <div>
              <button className="btn btn-sm text-gray-600 rounded-md">All-Rounder</button>
            </div>
          </div>
          <p className=" font-bold">Rating</p>

          <div className="flex justify-between items-center gap-3 pb-3 mb-3">
            <div className="">
              <p className=" font-bold">Left-Hand-Bat</p>
            </div>
            <div>
              <p>Left-Hand-Bat</p>
            </div>
          </div>

          <div className="flex justify-between items-center gap-3 pb-3 mb-3">
            <div className="">
              <p className=" font-bold">
                Price: $<span>1500000</span>
              </p>
            </div>
            <div>
              <button className=" border border-gray-300 px-3 py-1 rounded-md  text-gray-600 cursor-pointer">Choose Player</button>
            </div>
          </div>
          </div>

         
        </div>
      </div>
    </div>
  );
};

export default Players;

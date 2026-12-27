import React, { use } from "react";
import Available from "../available/Available";
import { FaUser } from "react-icons/fa";
import { FaRegFlag } from "react-icons/fa6";
import kohli from "../../assets/kohli.png";
const Players = ({ playerPromise }) => {
  const players_Data = use(playerPromise);
  console.log(players_Data);
  return (
    <>
      <Available players_Data={players_Data} />
    </>
  );
};

export default Players;

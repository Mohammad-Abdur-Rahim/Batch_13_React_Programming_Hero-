
import React from 'react';
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaUserAlt } from "react-icons/fa";

const Selected = ({ selectedPlayers }) => {
    console.log(selectedPlayers, 'selected players');

    return (
        <div>
            {
                selectedPlayers.map((player) => {
                    return (
                        <div className='flex items-center gap-6 justify-between p-5 rounded-2xl border w-10/12 mx-auto my-10' key={player.playerId}>
                            <div className='flex items-center gap-4'>
                                <img
                                    className='w-30 h-25 rounded-xl'
                                    src={player.playerImage}
                                    alt={player.playerName}
                                />
                                <div>
                                    <h2 className='font-bold text-[#312001] flex items-center gap-3'> <FaUserAlt />{player.playerName}</h2>
                                    <p>{player.playerType}</p>
                                </div>
                            </div>

                            <button className='text-3xl text-red-700 font-semibold cursor-pointer'>
                                <RiDeleteBin6Line />
                            </button>
                        </div>
                    );
                })
            }
        </div>
    );
};

export default Selected;

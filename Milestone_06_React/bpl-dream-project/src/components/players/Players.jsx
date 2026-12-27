import React, {use} from 'react';

const Players = ({playerPromise}) => {
    const players_Data = use(playerPromise);
    console.log(players_Data);
    return (
        <div>
           
        </div>
    );
};

export default Players;
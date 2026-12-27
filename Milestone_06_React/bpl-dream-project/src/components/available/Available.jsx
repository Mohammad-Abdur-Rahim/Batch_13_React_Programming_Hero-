import React from 'react';

const Available = ({players_Data}) => {
    console.log(players_Data);
    return (
        <div className='text-center text-3xl font-bold'>
            Available Playeres : {players_Data.length}
        </div>
    );
};

export default Available;
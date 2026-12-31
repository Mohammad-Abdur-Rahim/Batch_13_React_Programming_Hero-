import React from 'react';

const Selected = ({selectedPlayers}) => {
    console.log(selectedPlayers,'selected players');
    return (
        <div className='bg-amber-400 h-20'>
            <h2 className='text-5xl text-center'>Selected </h2>
        </div>
    );
};

export default Selected;
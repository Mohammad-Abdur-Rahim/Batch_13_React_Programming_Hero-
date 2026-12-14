import { useState } from "react";
import "./Countrie.css";
const Countrie = ({ country }) => {
  // console.log(country.name.common);
  const [visited,setVisited]=useState(false);

  const handleVisited = () => {
    if(visited){
      setVisited(false)
    }
    else{
      setVisited(true)
    }
  };

  
  return (
    <div className="country">
      <img src={country.flags.flags.png} alt="" />
      <h2>Country : {country.name.common} </h2>
      <p>Population : {country.population.population}</p>
      <p>
        Area : {country.area.area}
        {country.area.area > 30000 ? " Big Country" : " Small Country"}
      </p>
      <button onClick={() => handleVisited()} className="btn-handle">
       {visited?'Visited':'Not Visited'}
      </button>
    </div>
  );
};

export default Countrie;

import { useState } from "react";
import "./Countrie.css";
const Countrie = ({ country, handleVisitedCountries }) => {
  // console.log(country.name.common);
  // console.log(handleVisitedCountries);

  const [visited, setVisited] = useState(false);
  const handleVisited = () => {
    setVisited(!visited);
    handleVisitedCountries(country, !visited);
  };

  return (
    <div className={`country ${visited && "country-visited"}`}>
      <img src={country.flags.flags.png} alt="" />
      <h2>Country : {country.name.common} </h2>
      <p>Population : {country.population.population}</p>
      <p>
        Area : {country.area.area}
        {country.area.area > 30000 ? " Big Country" : " Small Country"}
      </p>
      <button onClick={() => handleVisited()} className="btn-handle">
        {visited ? "Visited" : "Not Visited"}
      </button>
    </div>
  );
};

export default Countrie;

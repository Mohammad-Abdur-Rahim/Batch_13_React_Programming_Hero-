import { use, useState } from "react";
import Countrie from "./Countrie";
import "./Countrie.css";

// 3rd step receive data distructure & Load ....
const Countries = ({ countries_Promise }) => {
  const [visitedCountries, setVisitedCountries] = useState([]);
  const handleVisitedCountries = (country, isVisited) => {
    if (isVisited) {
      const newVisitedCountries = [...visitedCountries, country];
      setVisitedCountries(newVisitedCountries);
    } else {
      const remainingCountries = visitedCountries.filter(
        (visited) => visited.cca3.cca3 !== country.cca3.cca3,
      );

      setVisitedCountries(remainingCountries);
    }
  };

  const api_Countries = use(countries_Promise);
  return (
    <div>
      <h1>Countries Length : {api_Countries.length}</h1>
      <h2>Total Country Visited : {visitedCountries.length}</h2>
      <ol className="ol-design">
        {visitedCountries.map((visited) => (
          <li key={visited.cca3.cca3}>{visited.name.common}</li>
        ))}
      </ol>
      <div className="countries">
        {api_Countries.map((country) => (
          <Countrie
            key={country.ccn3.ccn3}
            country={country}
            handleVisitedCountries={handleVisitedCountries}
          ></Countrie>
        ))}
      </div>
    </div>
  );
};

export default Countries;

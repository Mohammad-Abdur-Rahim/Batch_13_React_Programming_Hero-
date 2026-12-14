import { use } from "react";
import Countrie from "./Countrie";
import "./Countrie.css";

// 3rd step receive data distructure & Load ....
const Countries = ({ countries_Promise }) => {
  const api_Countries = use(countries_Promise);
  return (
    <div>
      <h1>Countries Length : {api_Countries.length}</h1>
      <div className="countries">
        {api_Countries.map((country) => (
          <Countrie key={country.ccn3.ccn3} country={country}></Countrie>
        ))}
      </div>
    </div>
  );
};

export default Countries;

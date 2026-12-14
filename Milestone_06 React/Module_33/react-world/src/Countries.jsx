import { use } from "react";
import Country from "./country";

// 3rd step receive data distructure & Load ....
const Countries = ({countries_Promise}) => {
  const api_Countries = use(countries_Promise);
  return (
    <div>
      <h1>Countries Length : {api_Countries.length}</h1>
      {
        api_Countries.map((country) => <Country country={country}></Country>)
      }
    </div>
  );
};

export default Countries;
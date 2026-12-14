import { use } from "react";
import Countrie from "./Countrie";



// 3rd step receive data distructure & Load ....
const Countries = ({countries_Promise}) => {
  const api_Countries = use(countries_Promise);
  return (
    <div>
      <h1>Countries Length : {api_Countries.length}</h1>
      {
        api_Countries.map((country)=><Countrie country={country}></Countrie>)
      }
    </div>
  );
};

export default Countries;
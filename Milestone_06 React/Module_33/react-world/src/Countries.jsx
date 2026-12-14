import { use } from "react";

// 3rd step receive data distructure & Load ....
const Countries = ({countries_Promise}) => {
  const api_Countries = use(countries_Promise);
  console.log(api_Countries[0]);
  console.log(api_Countries[0].name.common);
  return (
    <div>
      <h1>Countries Length : {api_Countries.length}</h1>
    </div>
  );
};

export default Countries;
import "./Countrie.css";
const Countrie = ({ country }) => {
  console.log(country.name.common);
  return (
    <div className="country">
      <img src={country.flags.flags.png} alt="" />
      <h2>Country : {country.name.common} </h2>
      <p>Population : {country.population.population}</p>
      <p>
        Area : {country.area.area}
        {country.area.area > 30000 ? " Big Country" : " Small Country"}
      </p>
    </div>
  );
};

export default Countrie;

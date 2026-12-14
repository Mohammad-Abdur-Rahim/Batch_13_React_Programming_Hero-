import './Countrie.css'
const Countrie = ({ country }) => {
  console.log(country.name.common);
  return (
    <div className="country">
        <img src={country.flags.flags.png} alt="" />
      <h2>Country : {country.name.common} </h2>
    </div>
  );
};

export default Countrie;

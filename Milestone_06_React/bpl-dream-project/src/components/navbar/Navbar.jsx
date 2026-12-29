import currency from "../../assets/Currency.png";
import logo from "../../assets/logo.png";
const Navbar = ({coin}) => {
  return (
    <div className="navbar bg-base-100 py-10 w-10/12 mx-auto">
      <div className="flex-1">
        <a className="btn btn-ghost text-xl">
          <img src={logo} alt="Logo" />
        </a>
      </div>
      <div className="flex-none">
        <button className=" flex justify-between items-center gap-2 font-bold text-xl">
         
         $ {coin}
          <img src={currency} alt="Currency" className="w-6 h-6" />
        </button>
      </div>
    </div>
  );
};

export default Navbar;

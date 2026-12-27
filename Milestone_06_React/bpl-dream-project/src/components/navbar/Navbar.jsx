import currency from "../../assets/Currency.png";
import logo from "../../assets/logo.png";
const Navbar = () => {
  return (
   <div className="navbar bg-base-100 shadow-sm p-8">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl"><img src={logo} alt="Logo" /></a>
  </div>
  <div className="flex-none">
    <button className=" flex justify-between items-center gap-2 font-bold text-xl"> 0 coins
      <img src={currency} alt="Currency" className="w-6 h-6" />
    </button>
  </div>
</div>
  );
};

export default Navbar;

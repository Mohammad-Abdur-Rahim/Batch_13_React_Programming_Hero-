import bgShadow from "../../assets/bg-shadow.png";
import cricket from "../../assets/banner-main.png";

const Hero = () => {
  return (
    <div
      className="hero  bg-[#111827] w-10/12 mx-auto rounded-xl  overflow-hidden"
      //    style={{ backgroundImage: `url(${bgShadow})` }}
    >
      {/* Background Shadow Image */}
      <img src={bgShadow} alt="" className="w-full h-full object-cover" />
      <div className="hero-content text-neutral-content text-center p-10">
        <div className="">
          <img src={cricket} alt="Cricket" className="mx-auto mb-5" />
          <h1 className="mb-5 text-3xl md:text-5xl  font-bold">
            Assemble Your Ultimate Dream 11 Cricket Team
          </h1>
          <p className="mb-5">Beyond Boundaries Beyond Limits</p>
          <button className="btn btn-warning text-black font-semibold  text-sm md:text-xl hover:bg-[#f73b35] hover:scale-105 transition-all duration-300 hover:text-white hover:border-red-500">
            Claim Free Credit
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;

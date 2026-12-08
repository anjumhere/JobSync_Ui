const FindHire = () => {
  return (
    <div className=" flex ">
      <div className="pl-10 flex flex-col gap-2">
        <p className="text-[#f9a8d4] text-lg font-semibold ">For Companies</p>
        <h1 className="text-6xl font-bold tracking-tight text-white">
          Build the team
        </h1>
        <h1 className=" text-6xl font-bold tracking-tight text-white ">
          that
          <span className="font-normal text-[#f9a8d4] "> defines</span>
        </h1>
        <h1 className=" font-normal text-[#f9a8d4]  text-6xl ">what's next </h1>
        <p className="py-5 text-white max-w-xl  font-semibold leading-relaxed text-balance text-white/80">
          {" "}
          The team you hire is the company you become. Wellfound is where
          startup people come to be found, and where AI finds the ones who fit
          your roles.
        </p>
        <div className="flex gap-5 my-5">
          <button
            className="bg-[#d11f68]  py-4 px-8 rounded-full text-white font-bold"
            type=""
          >
            {" "}
            Find your next hire{" "}
          </button>
          <button
            type=""
            className=" py-4 px-8 border-2 border-gray-500  text-white  font-bold rounded-full"
          >
            {" "}
            Schedule Demo
          </button>
        </div>
      </div>
      <div></div>
    </div>
  );
};

export default FindHire;

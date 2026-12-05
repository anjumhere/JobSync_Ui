import { ForCandidates } from "./ForCandidates";
import { ForCompanies } from "./ForCompanies.jsx";
import LogoMarquee from "./LogoMarquee";

const Hero = () => {
  return (
    <section className="bg-[#fef8fa]">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-6 py-8 text-center">
        <h1 className="text-5xl font-semibold leading-tight tracking-tight text-[#051316] md:text-7xl">
          Where talent finds work
          <br />
          <span className="italic text-[#e8317f]">and work finds talent.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#545454]">
          JobSync is the simple job board where anyone can post jobs and anyone
          can apply. Create your company, hire for free, or apply with your
          saved resume and track every application.
        </p>
      </div>
      <div className="flex gap-5 mx-5 justify-center items-center">
        <ForCandidates />
        <ForCompanies />
      </div>
      <div className="py-10  border-y  border-gray-300 my-3 ">
        <LogoMarquee />
      </div>
    </section>
  );
};

export default Hero;

import Faqs from "./Faqs.jsx";
import FindHire from "./FindHire";
import FindWork from "./FindWork";
import Footer from "./Footer";
import { ForCandidates } from "./ForCandidates";
import { ForCompanies } from "./ForCompanies.jsx";
import LogoMarquee from "./LogoMarquee";

const stats = [
  { value: "10k+", label: "Active jobs" },
  { value: "2.5k", label: "Companies hiring" },
  { value: "Free", label: "To post and apply" },
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#fef8fa]">
      {/* background glows */}
      <div className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#e8317f]/15 blur-3xl" />
      <div className="pointer-events-none absolute top-40 -left-24 h-72 w-72 rounded-full bg-[#f9a8c9]/30 blur-3xl" />
      <div className="pointer-events-none absolute top-60 -right-24 h-72 w-72 rounded-full bg-[#ffd6e7]/50 blur-3xl" />

      {/* subtle dotted grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(#e8317f22 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse at top, black 30%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at top, black 30%, transparent 70%)",
        }}
      />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 pb-10 pt-16 text-center md:pt-24">
        {/* badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-[#e8317f]/20 bg-white/70 px-4 py-1.5 text-sm font-medium text-[#e8317f] shadow-sm backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#e8317f] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#e8317f]" />
          </span>
          Hiring is open, for everyone
        </span>

        <h1 className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight text-[#051316] md:text-7xl">
          Where talent finds work
          <br />
          <span className="relative inline-block italic text-[#e8317f]">
            and work finds talent.
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 300 12"
              fill="none"
              preserveAspectRatio="none"
            >
              <path
                d="M2 8C60 2 140 2 298 8"
                stroke="#e8317f"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.35"
              />
            </svg>
          </span>
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#545454] md:text-xl">
          JobSync is the simple job board where anyone can post jobs and anyone
          can apply. Create your company, hire for free, or apply with your
          saved resume and track every application.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
          <ForCandidates />
          <ForCompanies />
        </div>

        {/* stats */}
        <div className="mt-14 grid w-full max-w-2xl grid-cols-3 divide-x divide-[#e8317f]/15 rounded-2xl border border-[#e8317f]/10 bg-white/70 py-5 shadow-sm backdrop-blur">
          {stats.map((s) => (
            <div key={s.label} className="px-2">
              <div className="text-2xl font-semibold text-[#051316] md:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs text-[#545454] md:text-sm">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* trusted by */}
      <div className="relative border-y border-[#e8317f]/10 bg-white/40 py-8 backdrop-blur-sm">
        <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.2em] text-[#545454]/70">
          Trusted by teams at
        </p>
        <LogoMarquee />
      </div>

      <div className="   flex flex-col gap-5 pt-15">
        <FindHire />
        <FindWork />

        <Faqs />
        <Footer />
      </div>
    </section>
  );
};

export default Hero;

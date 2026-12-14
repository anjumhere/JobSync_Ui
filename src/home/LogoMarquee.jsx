import MarqueeModule from "react-fast-marquee";
const Marquee = MarqueeModule.default || MarqueeModule;

const logos = ["Peloton", "Scale", "Brex", "Stripe", "Notion", "Linear"];

const fade =
  "linear-gradient(to right, transparent, black 15%, black 85%, transparent)";

const LogoMarquee = () => (
  <section className="border-y border-[#051316]/10 bg-[#fef8fa] py-12">
    <p className="mb-6 text-center text-xs font-medium uppercase tracking-[0.25em] text-[#051316]/50">
      Trusted by fast-growing teams
    </p>

    <div style={{ maskImage: fade, WebkitMaskImage: fade }}>
      <Marquee
        speed={40}
        pauseOnHover
        gradient={false}
        autoFill
        className="py-4"
      >
        {logos.map((name) => (
          <span
            key={name}
            className="group mx-3 flex items-center gap-3 rounded-full border border-[#051316]/10 bg-white/60 px-6 py-3 text-lg font-semibold tracking-tight text-[#051316]/50 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#e8317f]/40 hover:bg-white hover:text-[#e8317f] hover:shadow-lg hover:shadow-[#e8317f]/10"
          >
            <span className="h-2 w-2 rounded-full bg-[#e8317f]/40 transition-all duration-300 group-hover:scale-125 group-hover:bg-[#e8317f]" />
            {name}
          </span>
        ))}
      </Marquee>
    </div>
  </section>
);

export default LogoMarquee;

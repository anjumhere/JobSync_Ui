import MarqueeModule from "react-fast-marquee";
const Marquee = MarqueeModule.default || MarqueeModule;

const logos = ["Peloton", "Scale", "Brex", "Stripe", "Notion", "Linear"];

const LogoMarquee = () => (
  <Marquee
    speed={40}
    pauseOnHover
    gradient
    gradientColor="#fef8fa"
    gradientWidth={120}
  >
    {logos.map((name) => (
      <span
        key={name}
        className="mx-10 flex items-center gap-2 text-2xl font-semibold tracking-tight text-[#051316]/40 transition-colors duration-300 hover:text-[#e8317f]"
      >
        <span className="h-2 w-2 rounded-full bg-[#e8317f]/40" />
        {name}
      </span>
    ))}
  </Marquee>
);

export default LogoMarquee;

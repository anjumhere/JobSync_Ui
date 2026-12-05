import MarqueeModule from "react-fast-marquee";
const Marquee = MarqueeModule.default || MarqueeModule;

const LogoMarquee = () => (
  <Marquee
    speed={40}
    pauseOnHover
    gradient
    gradientColor="#fef8fa"
    gradientWidth={80}
  >
    <span className="mx-8 text-2xl font-semibold">Peloton</span>
    <span className="mx-8 text-2xl font-semibold">Scale</span>
    <span className="mx-8 text-2xl font-semibold">Brex</span>
  </Marquee>
);

export default LogoMarquee;

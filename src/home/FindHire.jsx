const features = [
  {
    num: "01",
    tag: "JobSync Jobs",
    title: "Post once. Reach every applicant.",
    text: "Create your company, post jobs for free, and start receiving applications right away.",
  },
  {
    num: "02",
    tag: "JobSync Applicants",
    title: "Review everyone in one place.",
    text: "See each applicant's profile and resume, and update their status from applied to accepted.",
  },
  {
    num: "03",
    tag: "JobSync Dashboard",
    title: "Hire faster, stay organised.",
    text: "Manage all your companies and open roles from one dashboard, with nothing lost in your inbox.",
  },
];

const FindHire = () => {
  return (
    <div className="mx-auto grid max-w-7xl items-center py-10  bg-[#051316] gap-14 px-6 md:px-10 lg:grid-cols-2 lg:gap-20">
      {/* left */}
      <div className="flex flex-col items-start">
        <p className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-[#f9a8d4]">
          For Companies
        </p>

        <h2 className="mt-4 text-5xl font-medium leading-[1.05] tracking-tight text-white md:text-7xl">
          Hire the people who
          <span className="font-light italic text-[#f9a8d4]">
            {" "}
            move you forward.
          </span>
        </h2>

        <p className="mt-8 max-w-lg text-lg leading-relaxed text-gray-400">
          The team you hire is the company you become. JobSync is where anyone
          can post a job, review applicants, and track every hire in one place.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <button className="cursor-pointer rounded-full bg-[#d11f68] px-8 py-4 text-base font-bold text-white shadow-[0_8px_30px_rgba(209,31,104,0.35)] transition hover:bg-[#b81a5b]">
            Post a job →
          </button>
          <button className="cursor-pointer rounded-full border border-white/25 px-8 py-4 text-base font-bold text-white transition hover:border-white/50">
            See how it works
          </button>
        </div>
      </div>

      {/* right */}
      <div className="divide-y divide-white/10">
        {features.map((f) => (
          <div key={f.num} className="py-8 first:pt-0 last:pb-0">
            <p className="font-mono text-sm font-bold uppercase tracking-widest text-[#f9a8d4]">
              <span className="mr-3 font-normal text-[#f9a8d4]/70">
                {f.num}
              </span>
              {f.tag}
            </p>
            <h3 className="mt-3 text-2xl font-bold text-white">{f.title}</h3>
            <p className="mt-2 text-lg leading-relaxed text-gray-400">
              {f.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FindHire;

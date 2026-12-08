const jobs = [
  {
    company: "Nexa Labs",
    letter: "N",
    logoBg: "bg-violet-600",
    blurb: "Building tools that help small teams ship software faster.",
    tags: ["Software", "Growing fast", "Responds quickly"],
    role: "Frontend Developer",
    meta: "Islamabad · PKR 120K – 180K · Hybrid",
  },
  {
    company: "Bloom Studio",
    letter: "B",
    logoBg: "bg-orange-500",
    blurb: "A design and marketing studio working with brands across Pakistan.",
    tags: ["Creative", "Remote friendly"],
    role: "Customer Support Associate",
    meta: "Rawalpindi · PKR 60K – 80K · On-site",
  },
];

const Chevron = () => (
  <svg
    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-gray-500"
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 8l5 5 5-5" />
  </svg>
);

const Select = ({ options }) => (
  <div className="relative">
    <select className="cursor-pointer appearance-none rounded-xl border border-gray-200 bg-white py-2 pl-3 pr-9 text-sm font-semibold text-[#051316] outline-none focus:border-[#d11f68]">
      {options.map((o) => (
        <option key={o}>{o}</option>
      ))}
    </select>
    <Chevron />
  </div>
);

const FindWork = () => {
  return (
    <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-16 md:px-10 lg:grid-cols-2 lg:gap-20">
      {/* left */}
      <div className="flex flex-col items-start">
        <p className="font-mono text-sm font-bold uppercase tracking-[0.2em] text-[#d6246e]">
          For Candidates
        </p>

        <h2 className="mt-4 text-5xl font-medium leading-[1.05] tracking-tight text-[#051316] md:text-7xl">
          Get hired by
          <span className="block font-light italic text-[#e8317f]">
            people who care.
          </span>
        </h2>

        <p className="mt-8 max-w-md text-lg leading-relaxed text-[#545454]">
          Save your resume once, apply to jobs in a click, and track every
          application from applied to accepted.
        </p>

        <div className="mt-10 flex flex-wrap gap-4">
          <button className="cursor-pointer rounded-full bg-[#d11f68] px-8 py-4 text-base font-bold text-white shadow-[0_8px_30px_rgba(209,31,104,0.3)] transition hover:bg-[#b81a5b]">
            Sign up for free →
          </button>
          <button className="cursor-pointer rounded-full border border-[#051316] px-8 py-4 text-base font-bold text-[#051316] transition hover:bg-[#051316] hover:text-white">
            Learn more
          </button>
        </div>
      </div>

      {/* right */}
      <div className="rounded-[2rem] border border-pink-200 bg-linear-to-br from-[#fbd9e8] via-[#fde8f1] to-[#fff6fa] p-6 shadow-[0_30px_60px_rgba(214,36,110,0.12)] md:p-8">
        <div className="h-[440px] overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
          {/* filter bar */}
          <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 bg-gray-50 px-5 py-4 text-sm font-bold text-[#051316]">
            <span>Show me</span>
            <Select
              options={["Frontend Developer", "Office Assistant", "IT Support"]}
            />
            <span>roles in</span>
            <Select options={["Islamabad", "Rawalpindi", "Lahore"]} />
            <button className="ml-1 cursor-pointer rounded-xl bg-[#051316] px-4 py-2 text-sm font-bold text-white">
              Search
            </button>
          </div>

          {/* results */}
          <div className="px-5 pt-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-bold text-[#051316]">
                Matches for you
              </p>
              <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-emerald-700">
                <span className="size-2 rounded-full bg-emerald-400" />
                Recruiters active now
              </p>
            </div>

            <div className="flex flex-col gap-4">
              {jobs.map((j) => (
                <div
                  key={j.company}
                  className="overflow-hidden rounded-xl border border-gray-200"
                >
                  <div className="flex gap-4 p-4">
                    <div
                      className={`flex size-14 shrink-0 items-center justify-center rounded-xl text-2xl font-bold text-white ${j.logoBg}`}
                    >
                      {j.letter}
                    </div>
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2 text-base font-bold text-[#051316]">
                        {j.company}
                        <span className="flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                          <span className="size-2 rounded-full bg-emerald-600" />
                          Actively hiring
                        </span>
                      </p>
                      <p className="mt-1 text-sm text-[#545454]">{j.blurb}</p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {j.tags.map((t) => (
                          <span
                            key={t}
                            className="rounded-md bg-pink-50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#7a1f4a]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 bg-gray-50 px-4 py-4">
                    <div>
                      <p className="text-sm font-bold text-[#051316]">
                        {j.role}
                      </p>
                      <p className="mt-1 text-xs text-[#545454]">{j.meta}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="cursor-pointer rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-bold text-[#051316]">
                        Save
                      </button>
                      <button className="cursor-pointer rounded-lg bg-[#051316] px-3.5 py-2 text-xs font-bold text-white">
                        View role
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FindWork;

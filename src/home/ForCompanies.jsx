export const ForCompanies = () => {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl  border-ink-200 bg-linear-to-br from-[#fbd9e8] via-[#fde8f1] to-[#fff6fa] px-10 py-10  text-[#051316] md:px-9 md:pt-9">
      <div className="flex flex-col items-start">
        <p className="font-mono text-base font-bold uppercase tracking-widest text-[#d6246e]">
          For Companies
        </p>
        <h2 className="mt-3 whitespace-nowrap text-5xl font-semibold tracking-tight">
          Find your{" "}
          <span className="font-light italic text-[#d6246e]">next hire.</span>
        </h2>{" "}
        <p className="mt-4 max-w-md text-lg leading-relaxed text-[#545454]">
          Post jobs free, review every applicant, and update their status in one
          place.
        </p>
        <button className=" cursor-pointer mt-8 rounded-full bg-[#d11f68] px-8 py-4 text-lg font-bold text-white shadow-[0_8px_30px_rgba(209,31,104,0.3)] transition hover:bg-[#b81a5b]">
          Start hiring →
        </button>
      </div>

      <div className="mt-auto pt-10">
        <div className="rounded-t-2xl border border-b-0 border-pink-100 bg-white px-5 pt-4 pb-6 shadow-sm">
          <p className="border-b border-gray-200 pb-3 font-mono text-xs font-semibold uppercase tracking-widest text-gray-500">
            Applicants · Today
          </p>

          <div className="flex items-center gap-3 border-b border-gray-200 py-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-pink-200 text-sm font-bold text-[#a3195b]">
              A
            </div>
            <p className="min-w-0 flex-1 truncate text-sm">
              <span className="font-semibold">Ayesha Malik</span>{" "}
              <span className="text-gray-500">Backend Engineer · 5 YOE</span>
            </p>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold tracking-wider text-emerald-600">
              ACCEPTED
            </span>
          </div>

          <div className="flex items-center gap-3 py-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-200 text-sm font-bold text-blue-800">
              D
            </div>
            <p className="min-w-0 flex-1 truncate text-sm">
              <span className="font-semibold">Daniel Brooks</span>{" "}
              <span className="text-gray-500">Product Designer · 8 YOE</span>
            </p>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold tracking-wider text-gray-500">
              REVIEWED
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

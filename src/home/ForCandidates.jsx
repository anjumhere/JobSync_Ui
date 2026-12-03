export const ForCandidates = () => {
  return (
    <div className="flex flex-col overflow-hidden rounded-3xl bg-linear-to-b from-[#3a1824] via-[#111a1e] to-[#0b1215] px-8 pt-10 text-white md:px-9 md:pt-9">
      <div className="flex flex-col items-start">
        <p className="font-mono text-base font-bold uppercase tracking-widest text-[#f9a8d4]">
          For Candidates
        </p>

        <h2 className="mt-3 text-5xl font-semibold tracking-tight">
          Find your{" "}
          <span className="font-light italic text-[#f9a8d4]">next job.</span>
        </h2>

        <p className="mt-4 max-w-md text-lg leading-relaxed text-gray-400">
          Apply directly to founders and hiring managers at startups building
          what&apos;s next.
        </p>

        <button className=" cursor-pointer mt-8 rounded-full bg-[#d11f68] px-8 py-4 text-lg font-bold shadow-[0_8px_30px_rgba(209,31,104,0.35)] transition hover:bg-[#b81a5b]">
          Sign up to find a job →
        </button>
      </div>

      <div className="mt-auto pt-10">
        <div className="rounded-t-2xl border border-b-0 border-white/10 bg-white/5 px-5 pt-4 pb-6">
          <p className="border-b border-white/10 pb-3 font-mono text-xs font-semibold uppercase tracking-widest text-gray-400">
            Matched to you · Today
          </p>

          <div className="flex items-center gap-3 border-b border-white/10 py-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-emerald-400 text-sm font-bold text-black">
              A
            </div>
            <p className="min-w-0 flex-1 truncate text-sm">
              <span className="font-semibold">Senior Backend Engineer</span>{" "}
              <span className="text-gray-500">Acme · Remote · $90–120K</span>
            </p>
            <span className="rounded-full bg-[#3a1f2e] px-3 py-1 text-xs font-bold tracking-wider text-[#f9a8d4]">
              NEW
            </span>
          </div>

          <div className="flex items-center gap-3 py-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-orange-400 text-sm font-bold text-black">
              N
            </div>
            <p className="min-w-0 flex-1 truncate text-sm">
              <span className="font-semibold">Founding Product Designer</span>{" "}
              <span className="text-gray-500">Nova · Lahore · $60–80K</span>
            </p>
            <span className="rounded-full bg-[#3a1f2e] px-3 py-1 text-xs font-bold tracking-wider text-[#f9a8d4]">
              NEW
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

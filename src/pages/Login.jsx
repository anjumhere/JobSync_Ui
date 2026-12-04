import { useState } from "react";
import { Link } from "react-router";

const Register = () => {
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form); // API call goes here later
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-400 p-4 md:p-8">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-linear-to-b from-[#e9ebef] via-[#f1f1ee] to-[#fbe9a0] p-3 shadow-2xl md:grid-cols-2">
        {/* LEFT: form */}
        <div className="flex flex-col justify-between px-6 py-6 md:px-10">
          <Link
            to="/"
            className="w-fit rounded-full border border-gray-400 px-4 py-2 text-sm font-medium text-gray-700"
          >
            JobSync
          </Link>

          <div className="mx-auto w-full max-w-xs py-10">
            <h1 className="text-center text-2xl font-medium text-[#051316]">
              Create an account
            </h1>
            <p className="mt-1 text-center text-xs text-gray-500">
              Sign up and start hiring or applying today
            </p>

            <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
              <div>
                <label htmlFor="fullName" className="text-[11px] text-gray-500">
                  Full name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="mt-1 w-full rounded-full bg-[#f7f6f1] px-4 py-3 text-xs outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#fdd85d]"
                />
              </div>

              <div>
                <label htmlFor="email" className="text-[11px] text-gray-500">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="mt-1 w-full rounded-full bg-[#f7f6f1] px-4 py-3 text-xs outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#fdd85d]"
                />
              </div>

              <div>
                <label htmlFor="password" className="text-[11px] text-gray-500">
                  Password
                </label>
                <div className="relative mt-1">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    required
                    className="w-full rounded-full bg-[#f7f6f1] px-4 py-3 pr-14 text-xs outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-[#fdd85d]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((s) => !s)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] text-gray-500 hover:text-black"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="mt-2 rounded-full bg-[#fdd85d] py-3 text-sm font-semibold text-[#051316] transition hover:bg-[#f5cc3f]"
              >
                Submit
              </button>
            </form>
          </div>

          <div className="flex items-center justify-between text-[11px] text-gray-500">
            <p>
              Have an account?{" "}
              <Link to="/login" className="underline">
                Sign in
              </Link>
            </p>
            <a href="#" className="underline">
              Terms &amp; Conditions
            </a>
          </div>
        </div>

        {/* RIGHT: image panel */}
        <div className="relative hidden min-h-[560px] overflow-hidden rounded-3xl bg-linear-to-br from-[#3a4a52] via-[#6b5b4b] to-[#c9a46a] md:block">
          <Link
            to="/"
            aria-label="Close"
            className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-white/90 text-lg text-gray-700 hover:bg-white"
          >
            ✕
          </Link>

          <div className="absolute left-6 top-8 rounded-xl bg-[#fdd85d] px-4 py-2 shadow-lg">
            <p className="text-xs font-semibold text-[#051316]">
              New applicant received
            </p>
            <p className="text-[10px] text-[#051316]/70">09:30am – 10:00am</p>
          </div>

          <div className="absolute bottom-8 left-6 rounded-xl bg-white px-4 py-3 shadow-lg">
            <p className="text-xs font-semibold text-[#051316]">
              Interview scheduled
            </p>
            <p className="text-[10px] text-gray-500">12:00pm – 01:00pm</p>
          </div>

          <div className="absolute bottom-24 right-6 rounded-xl bg-white/20 px-4 py-3 text-white backdrop-blur">
            <p className="text-xs font-semibold">12 applicants today</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

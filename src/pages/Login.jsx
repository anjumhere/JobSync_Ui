import { useState } from "react";
import { Link } from "react-router";

const inputClass =
  "mt-1.5 w-full rounded-lg border border-[#051316]/15 bg-white px-3.5 py-2.5 text-sm text-[#051316] outline-none transition placeholder:text-[#051316]/40 focus:border-[#e8317f] focus:ring-4 focus:ring-[#e8317f]/10";

const labelClass = "text-sm font-medium text-[#051316]";

const Login = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(form); // API call goes here later
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#fef8fa] px-4 py-10">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e8317f] focus-visible:ring-offset-2"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#e8317f] text-lg font-bold text-white">
          J
        </span>
        <span className="text-xl font-bold tracking-tight text-[#051316]">
          Jobsync
        </span>
      </Link>

      <div className="w-full max-w-sm rounded-2xl border border-[#051316]/10 bg-white p-8 shadow-sm">
        <h1 className="text-center text-2xl font-semibold tracking-tight text-[#051316]">
          Welcome back
        </h1>
        <p className="mt-1.5 text-center text-sm text-[#051316]/60">
          Log in to continue to your account.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-5">
          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="password" className={labelClass}>
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                value={form.password}
                onChange={handleChange}
                placeholder="Your password"
                required
                className={`${inputClass} pr-16`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#051316]/50 hover:text-[#e8317f] focus:outline-none focus-visible:text-[#e8317f]"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="mt-1 cursor-pointer rounded-lg bg-[#e8317f] py-2.5 text-sm font-semibold text-white transition hover:bg-[#d02a70] focus:outline-none focus-visible:ring-4 focus-visible:ring-[#e8317f]/30"
          >
            Log in
          </button>
        </form>
      </div>

      <p className="mt-6 text-sm text-[#051316]/60">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="font-medium text-[#e8317f] hover:underline focus:outline-none focus-visible:underline"
        >
          Create one
        </Link>
      </p>
    </div>
  );
};

export default Login;

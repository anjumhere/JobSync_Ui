import { Link, NavLink } from "react-router";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-sm font-semibold ${
    isActive ? "text-black" : "text-gray-600 hover:text-black"
  }`;

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 flex h-20 items-center justify-between border-b border-gray-200 bg-white px-4 md:px-10">
      <Link to="/" className="text-3xl font-bold">
        JobSync <span className="text-purple-800">:</span>
      </Link>

      <nav className="hidden md:block">
        <ul className="flex items-center gap-5">
          <li>
            <NavLink to="/companies" className={navLinkClass}>
              For Companies
            </NavLink>
          </li>
          <li>
            <NavLink to="/jobs" className={navLinkClass}>
              For Job Seekers
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="flex items-center gap-3 md:gap-5">
        <Link
          to="/login"
          className="rounded-full px-3 py-2 text-sm hover:bg-gray-100"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="rounded-full bg-black px-3 py-2 text-sm text-white hover:bg-gray-800"
        >
          Signup
        </Link>
      </div>
    </header>
  );
};

export default Navbar;

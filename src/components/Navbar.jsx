import { Link } from "react-router";

const Navbar = () => {
  return (
    <header className="flex sticky top-0 z-50 bg-white items-center justify-between h-20 border-b border-gray-200">
      <Link to="/" className=" cursor-pointer text-3xl font-bold pl-10">
        JobSync <span className="text-purple-800 font-bold text-3xl">:</span>
      </Link>

      <nav>
        <ul className="flex items-center gap-5">
          <li>
            <Link
              to="/companies"
              className="text-sm font-semibold text-gray-600 hover:text-black"
            >
              For Companies
            </Link>
          </li>
          <li>
            <Link
              to="/jobs"
              className="text-sm font-semibold text-gray-600 hover:text-black"
            >
              For Job Seekers
            </Link>
          </li>
        </ul>
      </nav>

      <div className="flex items-center gap-5 pr-10">
        <button className="cursor-pointer text-sm py-2 px-3 rounded-full hover:bg-gray-100">
          <Link to="/login"> Login</Link>
        </button>

        <button className="cursor-pointer text-sm py-2 px-3 rounded-full bg-black text-white hover:bg-gray-800">
          Signup
        </button>
      </div>
    </header>
  );
};

export default Navbar;

import { Routes, Route } from "react-router";
import Home from "./pages/Home.jsx";
import Jobs from "./pages/Jobs.jsx";
import Comapnies from "./pages/Companies.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Notfound from "./pages/Notfound.jsx";
import Layout from "./components/Layout.jsx";
const App = () => {
  return (
    <div>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/companies" element={<Comapnies />} />
        </Route>
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Notfound />} />
      </Routes>
    </div>
  );
};

export default App;

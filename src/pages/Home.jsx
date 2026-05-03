import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
const Home = () => {
  return (
    <div>
      Home
      <Navbar />
      <Outlet />
    </div>
  );
};

export default Home;

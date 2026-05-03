import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const Dashboard = () => {
  return (
    <div className="page page-fade">
      <Navbar />
      <section className="content-wrap">
        <p className="eyebrow">Workspace</p>
        <h1 className="section-title">Dashboard Overview</h1>
        <div>
          <Outlet />
        </div>
      </section>
    </div>
  );
};

export default Dashboard;

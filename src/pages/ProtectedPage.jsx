import React from "react";
import { Navigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const ProtectedPage = ({ isAuthenticated }) => {
  console.log(isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to={"/login"} replace />;
  }

  return (
    <div className="page page-fade">
      <Navbar />
      <section className="content-wrap">
        <p className="eyebrow">Private Area</p>
        <h1 className="section-title">Protected Page</h1>
        <div className="info-box">
          Authentication succeeded. This is protected content with placeholder
          text and polished styling.
        </div>
      </section>
    </div>
  );
};

export default ProtectedPage;

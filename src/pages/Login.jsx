import React from "react";
import Navbar from "../components/Navbar";

const Login = () => {
  return (
    <div className="page page-fade">
      <Navbar />
      <section className="content-wrap">
        <p className="eyebrow">Access Required</p>
        <h1 className="section-title">Login Page</h1>
        <div className="product-header">
          <div className="info-box">
            <h3>Welcome back</h3>
            <p className="meta" style={{ marginTop: "0.55rem" }}>
              Please login because you are not authenticated.
            </p>
            <p style={{ marginTop: "0.8rem" }}>
              Demo credentials: <strong>demo@example.com / 123456</strong>
            </p>
          </div>
          <img
            className="hero-image"
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1200&q=80"
            alt="User logging in on a laptop"
          />
        </div>
      </section>
    </div>
  );
};

export default Login;

import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import { highlights, services } from "./mockData";

const Home = () => {
  return (
    <div className="page page-fade">
      <Navbar />
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Creative Product Studio</span>
          <h1>Build interfaces that people actually remember.</h1>
          <p>
            This demo home page uses placeholder content and imagery to simulate
            a production-ready landing experience while keeping your existing
            routing behavior unchanged.
          </p>
        </div>
        <img
          className="hero-image"
          src="https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=1200&q=80"
          alt="Team discussing ideas around a table"
        />
      </section>
      <ul className="quick-stats">
        {highlights.map((item) => (
          <li key={item.label}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
      <section className="content-wrap">
        <h2 className="section-title">Featured Services</h2>
        <div className="grid-cards">
          {services.map((item) => (
            <article className="card" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="card-body">
                <h3>{item.title}</h3>
                <p className="meta">{item.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
   
    </div>
  );
};

export default Home;

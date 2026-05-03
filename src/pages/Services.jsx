import React from "react";
import Navbar from "../components/Navbar";
import { services } from "./mockData";

const Services = () => {
  return (
    <div className="page page-fade">
      <Navbar />
      <section className="content-wrap">
        <p className="eyebrow">What We Offer</p>
        <h1 className="section-title">Services</h1>
        <p className="meta" style={{ marginBottom: "1rem" }}>
          Dummy content for a polished services page. Replace these with real
          offerings whenever needed.
        </p>
        <div className="grid-cards">
          {services.map((item) => (
            <article className="card" key={item.id}>
              <img src={item.image} alt={item.title} />
              <div className="card-body">
                <h3>{item.title}</h3>
                <p className="meta">{item.summary}</p>
                <a className="button-link secondary" href="#top">
                  Learn More
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Services;

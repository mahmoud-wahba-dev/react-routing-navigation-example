import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import { products } from "./mockData";

const Products = () => {
  return (
    <div className="page page-fade">
      <Navbar />
      <section className="content-wrap">
        <p className="eyebrow">Catalog</p>
        <h1 className="section-title">Products</h1>
        <div className="grid-cards">
          {products.map((item) => (
            <article className="card" key={item.id}>
              <img src={item.image} alt={item.name} />
              <div className="card-body">
                <h3>{item.name}</h3>
                <p className="meta">{item.description}</p>
                <strong>{item.price}</strong>
                <Link className="button-link" to={`/products/${item.id}`}>
                  View Details
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Products;

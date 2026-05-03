import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { products } from "./mockData";

const ProductDetails = () => {
  const navigate = useNavigate();
  //   params = { id: "1" };
  const { id } = useParams();
  console.log(id);

  const handleNavigate = () => {
    navigate("/products", { replace: true });
  };

  const selectedProduct = products.find((item) => item.id === id);

  return (
    <div className="page page-fade">
      <section className="content-wrap">
        <p className="eyebrow">Product Details</p>
        <h1 className="section-title">
          You are viewing product ID: <span style={{ color: "var(--danger)" }}>{id}</span>
        </h1>

        {selectedProduct ? (
          <div className="product-header">
            <img
              className="hero-image"
              src={selectedProduct.image}
              alt={selectedProduct.name}
            />
            <div className="info-box">
              <h2>{selectedProduct.name}</h2>
              <p className="meta" style={{ marginTop: "0.7rem" }}>
                {selectedProduct.description}
              </p>
              <p style={{ marginTop: "0.7rem", fontWeight: 700 }}>
                Price: {selectedProduct.price}
              </p>
            </div>
          </div>
        ) : (
          <div className="info-box">No dummy data found for this product id.</div>
        )}

        <div className="action-row" style={{ marginTop: "1rem" }}>
          <button onClick={handleNavigate}>
            Go to products with replace navigation
          </button>
          <button
            className="secondary"
            onClick={() => navigate("/profile", { state: { userId: 42 } })}
          >
            Navigate to profile and send userId: 42
          </button>
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;

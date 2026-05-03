import React from "react";
import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

const Products = () => {
  return (
    <div>
      Products
      <Navbar />
      <div>
        product 1
        <div>
          <Link to="/products/1">product 1 details</Link>
        </div>
        <div>
          <Link to="/products/2">product 2 details</Link>
        </div>
        <div>
          <Link to="/products/3">product 3 details</Link>
        </div>
      </div>
    </div>
  );
};

export default Products;

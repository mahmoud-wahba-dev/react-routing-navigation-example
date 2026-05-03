import React from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

const ProductDetails = () => {
  const navigate = useNavigate();
  //   params = { id: "1" };
  const { id } = useParams();
  console.log(id);

  const handleNavigate = () => {
    navigate("/products", { replace: true });
  };
  return (
    <div>
      ProductDetails we are in product details for product{" "}
      <span style={{ color: "red" }}>{id}</span>
      <div>
        {/* <Link to={"/products"}>go back to roducts</Link> */}

        <button onClick={handleNavigate}>
          click to navigate to the product page using useNavigate Hook and u
          canot go back from the browser back btn as replace is true
        </button>
      </div>
      <div>
        <button onClick={() => navigate("/profile", { state: { userId: 42 } })}>
          navigate and send state between routes and userId is 42
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;

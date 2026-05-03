import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="page page-fade not-found">
      <div>
        <p className="eyebrow">Route Missing</p>
        <h1>404</h1>
        <p className="meta" style={{ margin: "0.8rem 0 1.1rem" }}>
          The page you requested does not exist in this demo app.
        </p>
        <Link className="button-link" to="/">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
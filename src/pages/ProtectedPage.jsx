import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedPage = ({ isAuthenticated }) => {
  console.log(isAuthenticated);

  if (!isAuthenticated) {
    return <Navigate to={"/login"} replace />;
  }

  return <div>ProtectedPage</div>;
};

export default ProtectedPage;

import { Fragment } from "react";
import "./App.css";
import Counters from "./Counters";
import { PictureFrame } from "./PictureFrame";
import RefComp from "./RefComp";
import FormComp from "./FormComp";
import FormikYup from "./FormikYup";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Products from "./pages/Products";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Profile from "./pages/Profile";
import Setting from "./pages/Setting";
import ProductDetails from "./pages/ProductDetails";
import ProtectedPage from "./pages/ProtectedPage";
import Login from "./pages/Login";

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <Home /> },
    { path: "/services", element: <Services /> },
    { path: "/profile", element: <Profile /> },
    { path: "/login", element: <Login /> },
    {
      path: "/protected-page",
      element: <ProtectedPage isAuthenticated={false} />,
    },

    { path: "/products", element: <Products /> },
    { path: "/products/:id", element: <ProductDetails /> },
    {
      path: "/dashboard",
      element: <Home />,
      children: [
        { path: "profile", element: <Profile /> },
        { path: "setting", element: <Setting /> },
      ],
    },
  ]);
  return (
    <div style={{ marginTop: "4rem" }}>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;

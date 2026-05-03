import "./App.css";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Products from "./pages/Products";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Profile from "./pages/Profile";
import Setting from "./pages/Setting";
import ProductDetails from "./pages/ProductDetails";
import ProtectedPage from "./pages/ProtectedPage";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import "./pages/pages.css";
import Dashboard from "./pages/Dashboard";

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
      element: <Dashboard />,
      children: [
        { path: "profile", element: <Profile /> },
        { path: "setting", element: <Setting /> },
      ],
    },
    { path: "*", element: <NotFound /> },
  ]);
  return (
    <div className="app-shell">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;

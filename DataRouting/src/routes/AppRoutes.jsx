import React from "react";
import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import Home from "../pages/Home";
import About from "../pages/About";
import Contact from "../pages/Contact";
import MainLayout from "../layouts/MainLayout";
import Product from "../pages/Product";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import ProtectedRoute from "./ProtectedRoute";
import PublicProtected from "./PublicProtected";
import User from "../pages/User";
const AppRoutes = () => {
  const router = createBrowserRouter([
    {
      path:"/",
      element:<PublicProtected />,
      children:[
        {
          path:"",
          element:<AuthLayout />,
          children:[
            {
          index:true,
          element:<Navigate to={"/login"} replace />
        },
        {
          path: "login",
          element: <Login />,
        },
        {
          path: "register",
          element: <Register />,
        },
          ]
        }
      ]
    },
    {
      path: "/main",
      element: <ProtectedRoute />,
      children: [
        {
          element: <MainLayout />,
          children: [
            { index: true, element: <Home /> },
            {
              path: "products",
              element: <Product />,
            },
            {
              path:"users",
              element:<User />
            },
            {
              path: "about",
              element: <About />,
            },
            {
              path: "contact",
              element: <Contact />,
            },
          ],
        },
      ],
    },
  ]);
  return <RouterProvider router={router} />;
};

export default AppRoutes;

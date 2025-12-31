import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import { routes } from "./App";
import { AuthProvider } from "./context/authContext";
import "./index.css";

const router = createBrowserRouter([
  {
    element: <AuthProvider><App /></AuthProvider>,
    children: routes,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <RouterProvider router={router} />
);

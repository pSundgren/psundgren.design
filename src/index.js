import ReactDOM from "react-dom/client";
import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";

/* Styling */
import "./index.css";

/* Wrapper view */
import App from "./App";

/* Pages */
import Home from "./views/Home";
import CatalogueProject from "./views/catalogue/CatalogueProject";
import { projects } from "./data/projects";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <App>
        <Home />
      </App>
    ),
  },
  ...projects.map((project) => ({
    path: project.path,
    element: (
      <App>
        <CatalogueProject project={project} />
      </App>
    ),
  })),
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
    <Analytics />
  </React.StrictMode>,
);

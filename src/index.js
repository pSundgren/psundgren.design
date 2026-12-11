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

window.history.scrollRestoration = "manual";

window.addEventListener(
  "click",
  (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const link =
      event.target instanceof Element ? event.target.closest("a[href]") : null;
    if (!link || link.target === "_blank" || link.hasAttribute("download")) {
      return;
    }

    const destination = new URL(link.href, window.location.href);
    if (
      destination.origin !== window.location.origin ||
      (destination.pathname === window.location.pathname &&
        destination.search === window.location.search)
    ) {
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  },
  true,
);

window.addEventListener("popstate", () => {
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
});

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

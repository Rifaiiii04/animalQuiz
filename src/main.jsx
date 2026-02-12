import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "@fontsource/poppins";
import { RouterProvider } from "react-router-dom";
import { router } from "./app/router.jsx";
import Providers from "./app/providers.jsx";

createRoot(document.getElementById("root")).render(
  <Providers>
    <RouterProvider router={router} />
  </Providers>,
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

import Skills from "./components/skills/skills.jsx";
// router
import ReactDOM from "react-dom/client";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";

const router = createBrowserRouter([
  {
    path: "/",
    element: <div>Hello World</div>,
  },
  {
    path: "/about",
    element: <div>about me </div>,
  },
  {
    path: "/skills",
    Component: Skills,
  },
]);
createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App />
     */}
    <RouterProvider router={router} />
  </StrictMode>,
);

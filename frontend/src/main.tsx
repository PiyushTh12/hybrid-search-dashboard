import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "./App";
import SearchPage from "./SearchPage";
import KPIsPage from "./KPIsPage";
import EvalPage from "./EvalPage";
import DebugPage from "./DebugPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { path: "/", element: <SearchPage /> },
      { path: "/kpis", element: <KPIsPage /> },
      { path: "/eval", element: <EvalPage /> },
      { path: "/debug", element: <DebugPage /> },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);

import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import AppStore from "./App";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AppStore />
  </React.StrictMode>
);

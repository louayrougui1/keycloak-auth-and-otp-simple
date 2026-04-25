import { StrictMode } from "react";
import "./index.css";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import keycloak from "./keycloak";

keycloak.init({ onLoad: "login-required" }).then((authenticated) => {
  if (authenticated) {
    ReactDOM.createRoot(document.getElementById("root")).render(
      <StrictMode>
        <App />
      </StrictMode>,
    );
  }
});

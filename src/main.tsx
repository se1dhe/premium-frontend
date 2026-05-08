import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

// Точка входа приложения.
// Весь UI собран без Tailwind/PostCSS, чтобы не ловить конфликты версий.
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

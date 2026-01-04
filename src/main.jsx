import { StrictMode } from "react";
import { createRoot, ReactDOM } from "react-dom/client";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import NavBar from "./Components/NavBar/NavBar.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <NavBar />
    <App />
  </StrictMode>
);

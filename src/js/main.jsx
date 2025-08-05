import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./components/Home"; // ✅ Make sure this path is correct
import './components/style.css';


ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Home />
  </React.StrictMode>
);

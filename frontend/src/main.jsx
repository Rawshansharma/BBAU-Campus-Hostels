import React from "react";
import { createRoot } from "react-dom/client";
import "./css/index.css";
import App from "./App";
import "./css/bootstrap.min.css";

const root = createRoot(document.getElementById("root"));
root.render(<App />);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./css/base.css";
import "./css/header.css";
import "./css/footer.css";
import "./css/home.css";
import "./css/about.css";
import "./css/resume.css";
import "./css/projects.css";
import "./css/notes.css";
import "./css/contact.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App theme="light" />
  </StrictMode>,
);

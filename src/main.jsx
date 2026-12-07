import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { App } from "./App.jsx";
import { getLanguage, messages } from "./locales.js";
import "./styles.css";

const language = getLanguage(window.location.pathname);
const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <App language={language} />
  </React.StrictMode>
);

document.documentElement.lang = language.code;
document.title = messages[language.code].title;

if (container.dataset.language === language.code) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}

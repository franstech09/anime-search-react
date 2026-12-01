import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { HashRouter } from "react-router-dom";
import { WatchListProvider } from "./context/WatchListProvider.jsx";
import App from "./App.jsx";
import "./index.css";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <WatchListProvider>
        <App />
      </WatchListProvider>
    </HashRouter>
  </StrictMode>,
);

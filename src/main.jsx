import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App";
import { StoreContext } from "./store/StoreContext";
import CounterStore from "./store/CounterStore";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <StoreContext.Provider value={{ CounterStore }}>
      <App />
    </StoreContext.Provider>
  </StrictMode>
);

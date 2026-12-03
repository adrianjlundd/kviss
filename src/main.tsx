import { createRoot } from "react-dom/client";
import "@fontsource-variable/dm-sans/index.css";
import App from "./App";
import "./style.css";
createRoot(document.getElementById("root")!).render(<App />);
if (import.meta.env.PROD && "serviceWorker" in navigator) {
  navigator.serviceWorker.register(import.meta.env.BASE_URL + "sw.js").catch(() => {
    // Browsing and local progress also work when offline installation is unavailable.
  });
}

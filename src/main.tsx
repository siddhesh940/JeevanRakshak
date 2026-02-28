import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./contexts/AuthContext";
import { OfflineProvider } from "./contexts/OfflineContext";
import { SOSProvider } from "./contexts/SOSContext";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <OfflineProvider>
      <AuthProvider>
        <SOSProvider>
          <App />
        </SOSProvider>
      </AuthProvider>
    </OfflineProvider>
  </StrictMode>,
);

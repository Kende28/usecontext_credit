import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { CreditProvider } from "./providers/CreditProvider.tsx";
import { ThemeProvider } from "./providers/ThemeProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <CreditProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </CreditProvider>
  </StrictMode>
);

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { QuizProvider } from "./context/QuizContext";
import "./styles/globals.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      <QuizProvider>
        <BrowserRouter>
          <App />
          <Toaster
            position="bottom-center"
            toastOptions={{
              duration: 3500,
              style: {
                background: "var(--surface)",
                color: "var(--ink)",
                border: "1px solid var(--line)",
                borderRadius: "14px",
                padding: "12px 16px",
                boxShadow: "var(--shadow)",
                fontWeight: 700,
              },
              success: {
                style: {
                  background: "#e8f8ee",
                  color: "#1d7142",
                  border: "1px solid #82d6a3",
                },
              },
              error: {
                style: {
                  background: "#fff0f3",
                  color: "#a72c4d",
                  border: "1px solid #f0a3b6",
                },
              },
            }}
          />
        </BrowserRouter>
      </QuizProvider>
    </ThemeProvider>
  </StrictMode>,
);

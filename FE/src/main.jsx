import { StrictMode, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from "react-router-dom";
import "./styles/theme.css";
import "./styles/global.css";


// Theme loader
function ThemeProvider({ children }) {

  useEffect(() => {

    const savedTheme = localStorage.getItem("theme") || "light";

    document.documentElement.setAttribute(
      "data-theme",
      savedTheme
    );

  }, []);

  return children;
}


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>

      <ThemeProvider>
        <App />
      </ThemeProvider>

    </BrowserRouter>
  </StrictMode>,
)
import { createRoot } from "react-dom/client";
import "./index.css";
import { ToastContainer } from "react-toastify";

import AppRoutes from "./routes/AppRoutes.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { ThemeProvider } from "./context/ThemeContext.jsx";

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <AuthProvider>
      <AppRoutes />
      <ToastContainer />
    </AuthProvider>
  </ThemeProvider>,
);

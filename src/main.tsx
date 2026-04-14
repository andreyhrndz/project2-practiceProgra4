import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import "./index.css";
import { router } from "./routes/router";

// Punto de entrada de React.
// Monta toda la app en el div con id "root".
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* RouterProvider conecta las rutas con los componentes de pagina. */}
    <RouterProvider router={router} />
  </StrictMode>,
);

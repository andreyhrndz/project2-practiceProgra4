import { Link, Outlet } from "@tanstack/react-router";
import { useCounter } from "../contexts/CounterContext";
import { useTheme } from "../contexts/ThemeContext";

function AppLayout() {
  // Estado global del tema.
  const { isDarkMode, toggleTheme } = useTheme();
  // Estado global del contador.
  const { count, increment, decrement, reset } = useCounter();

  return (
    // Cambia clase CSS segun el tema activo.
    <div className={`app-shell ${isDarkMode ? "theme-dark" : "theme-light"}`}>
      <header className="app-header">
        <h1 className="app-title">Bases de React </h1>

        {/* Navegacion principal entre pantallas */}
        <nav className="app-nav">
          <Link to="/">Inicio</Link>
          <Link to="/products">Productos</Link>
        </nav>

        {/* Acciones globales del tema y del contador */}
        <div className="app-actions">
          <button type="button" onClick={toggleTheme}>
            Cambiar a {isDarkMode ? "claro" : "oscuro"}
          </button>
          <p>Contador global: {count}</p>
          <button type="button" onClick={decrement}>
            -1
          </button>
          <button type="button" onClick={increment}>
            +1
          </button>
          <button type="button" onClick={reset}>
            Reset
          </button>
        </div>
      </header>

      {/* Aqui se renderiza la pagina de la ruta actual */}
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;

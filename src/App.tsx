import "./App.css";
import AppLayout from "./components/AppLayout";
import { CounterProvider } from "./contexts/CounterContext";
import { ThemeProvider } from "./contexts/ThemeContext";

function App() {
  return (
    // Los providers envuelven toda la app para compartir estado global.
    <ThemeProvider>
      <CounterProvider>
        {/* AppLayout muestra header/nav y la pagina actual con Outlet */}
        <AppLayout />
      </CounterProvider>
    </ThemeProvider>
  );
}

export default App;

import Counter from "../components/Counter";
import { useCounter } from "../contexts/CounterContext";
import { useTheme } from "../contexts/ThemeContext";

function HomePage() {
  // Leemos el contador global desde el contexto.
  const { count } = useCounter();
  // Leemos el tema global desde el contexto.
  const { isDarkMode } = useTheme();

  return (
    <section>
      <h2>Inicio</h2>
      {/* Datos globales para confirmar que el contexto funciona en toda la app */}
      <p>Tema actual: {isDarkMode ? "Oscuro" : "Claro"}</p>
      <p>Contador global actual: {count}</p>
      {/* Counter es un contador local, independiente del contador global */}
      <Counter />
    </section>
  );
}

export default HomePage;

import { createContext, useContext, useState, type ReactNode } from "react";

type CounterContextValue = {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
};

const CounterContext = createContext<CounterContextValue | null>(null);

type CounterProviderProps = {
  children: ReactNode;
};

export function CounterProvider({ children }: CounterProviderProps) {
  // Estado compartido por toda la app.
  const [count, setCount] = useState(0);

  // Funciones simples para modificar el contador global.
  const increment = () => setCount((prevCount) => prevCount + 1);
  const decrement = () => setCount((prevCount) => prevCount - 1);
  const reset = () => setCount(0);

  return (
    <CounterContext.Provider value={{ count, increment, decrement, reset }}>
      {children}
    </CounterContext.Provider>
  );
}

export function useCounter() {
  // Hook de conveniencia para consumir el contexto.
  const context = useContext(CounterContext);

  if (!context) {
    // Protege de uso incorrecto fuera del provider.
    throw new Error("useCounter must be used inside CounterProvider.");
  }

  return context;
}

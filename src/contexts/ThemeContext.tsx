import { createContext, useContext, useState, type ReactNode } from "react";

type ThemeContextValue = {
  isDarkMode: boolean;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

type ThemeProviderProps = {
  children: ReactNode;
};

export function ThemeProvider({ children }: ThemeProviderProps) {
  // Estado compartido para definir el tema activo.
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Alterna entre modo claro y oscuro.
  const toggleTheme = () => setIsDarkMode((prevValue) => !prevValue);

  return <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  // Hook de conveniencia para consumir el contexto.
  const context = useContext(ThemeContext);

  if (!context) {
    // Protege de uso incorrecto fuera del provider.
    throw new Error("useTheme must be used inside ThemeProvider.");
  }

  return context;
}

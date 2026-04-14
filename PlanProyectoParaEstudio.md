#### **Parte 1: Configuración Inicial del Proyecto**

Crea un nuevo proyecto React usando Vite, con TypeScript. Incluye las dependencias esenciales para router (TanStack Router), fetching (nativo con fetch), y contextos. Mantén la configuración mínima y organizada. No agregues dependencias innecesarias.

Instrucciones detalladas:

- Usa `npm create vite@latest` para inicializar el proyecto con React + TypeScript.
- Instala dependencias: `@tanstack/react-router` para el router, y nada más (usa fetch nativo para APIs).
- Configura ESLint básico y TypeScript con configuraciones estándar (sin personalizaciones complejas).
- Estructura inicial: carpeta `src/` con `main.tsx`, `App.tsx`, `index.css`.
- En `main.tsx`, renderiza la app con el router.
- En `App.tsx`, crea un layout simple con un header y un outlet para las rutas.
- Asegúrate de que el proyecto compile sin errores y sea lo más simple posible.

Código esperado:

- `package.json`: Solo dependencias necesarias.
- `vite.config.ts`: Configuración básica.
- `tsconfig.json`: Configuración estándar de TypeScript.

---

#### **Parte 2: Tipos y Estructura de Datos Básica**

Define tipos TypeScript simples y reutilizables para productos y estados de petición. Organiza en una carpeta `types/` para mantener la separación de responsabilidades. Evita redundancias definiendo solo lo esencial.

Instrucciones detalladas:

- Crea una carpeta `src/types/`.
- Define un tipo `Product` con campos básicos: `id` (number), `title` (string), `price` (number), `description` (string).
- Define un tipo genérico `RequestState<T>` para manejar estados de carga: `data: T`, `status: 'idle' | 'loading' | 'success' | 'error'`, `error: string`.
- Usa estos tipos en todo el proyecto para consistencia, sin duplicar definiciones.

Código esperado:

- `src/types/product.type.ts`: Exporta `Product`.
- `src/types/request-state.type.ts`: Exporta `RequestState<T>`.

---

#### **Parte 3: Componentes Básicos y Reutilizables**

Crea componentes simples y modulares que demuestren props, estado local y efectos. Organiza en `src/components/`. Elimina cualquier repetición (ej. no múltiples contadores similares; usa uno genérico).

Instrucciones detalladas:

- Crea un componente `Counter` que use `useState` y `useEffect` para logging (como en tu proyecto actual, pero simplificado: log en mount, update y unmount).
- Crea un componente `ProductCard` que reciba un producto como prop y lo renderice (título, precio, descripción).
- Crea un componente `Loader` simple (un spinner o texto "Cargando...").
- Crea un componente `ErrorMessage` que muestre un mensaje de error.
- Asegúrate de que los componentes sean funcionales, usen props correctamente y no tengan lógica duplicada.

Código esperado:

- `src/components/Counter.tsx`: Estado local, efectos para logging.
- `src/components/ProductCard.tsx`: Props para producto.
- `src/components/Loader.tsx` y `src/components/ErrorMessage.tsx`: Reutilizables.

---

#### **Parte 4: Contextos para Estado Global**

Implementa contextos simples para temas y contadores globales. Organiza en `src/contexts/`. Mantén la lógica mínima y evita sobreingeniería.

Instrucciones detalladas:

- Crea un contexto `ThemeContext` con un provider que maneje un estado booleano para modo oscuro/claro, y un toggle.
- Crea un contexto `CounterContext` que comparta un contador global con increment/decrement/reset.
- Usa `useContext` en componentes para acceder a estos estados.
- Incluye providers en `App.tsx` para envolver la app.

Código esperado:

- `src/contexts/ThemeContext.tsx`: Provider y hook `useTheme`.
- `src/contexts/CounterContext.tsx`: Provider y hook `useCounter`.
- Actualiza `App.tsx` para incluir los providers.

---

#### **Parte 5: Servicios para Fetching de Datos**

Crea servicios simples para interactuar con una API externa (usa dummyjson.com como en tu proyecto). Organiza en `src/services/`. Mantén las funciones puras y enfocadas en una sola responsabilidad.

Instrucciones detalladas:

- Crea funciones para obtener productos: `fetchProducts()` y `fetchProductById(id)`.
- Maneja errores básicos (throw new Error si falla la petición).
- Usa fetch nativo, sin librerías adicionales.
- Exporta URLs como constantes para reutilización.

Código esperado:

- `src/services/product.service.ts`: Funciones de fetch con tipos.

---

#### **Parte 6: Hooks Personalizados para Lógica Reutilizable**

Crea custom hooks que encapsulen fetching y estado. Organiza en `src/hooks/`. Combina con servicios para evitar duplicación.

Instrucciones detalladas:

- Crea `useProducts`: Hook que use `useState` y `useEffect` para cargar productos, manejando loading/error. Incluye `refetch`.
- Crea `useProductById(id)`: Similar, pero para un producto específico.
- Usa los servicios dentro de los hooks para separación de responsabilidades.
- Devuelve objetos consistentes (data, loading, error, refetch).

Código esperado:

- `src/hooks/useProducts.ts`: Lógica de fetching para lista.
- `src/hooks/useProductById.ts`: Para un producto.

---

#### **Parte 7: Router y Páginas con Integración Completa**

Configura el router con TanStack Router y crea páginas simples. Organiza en `src/pages/` y `src/routes/`. Integra todo lo anterior para un flujo completo.

Instrucciones detalladas:

- Define rutas: `/` (home con counter y tema), `/products` (lista de productos), `/products/$id` (detalles).
- En páginas, usa hooks y contextos: Home usa `useCounter` y `useTheme`; Products usa `useProducts`; Details usa `useProductById`.
- Incluye navegación con `Link`.
- Asegúrate de que el proyecto sea funcional: navega, carga datos, cambia temas, etc.
- Limpia: Elimina cualquier código no usado, mantén nombres claros y comentarios mínimos.

Código esperado:

- `src/routes/router.tsx`: Definición de rutas.
- `src/pages/HomePage.tsx`: Usa contextos.
- `src/pages/ProductsPage.tsx`: Lista con `useProducts`.
- `src/pages/ProductDetailsPage.tsx`: Detalles con `useProductById`.
- Actualiza `main.tsx` para usar el router.

---

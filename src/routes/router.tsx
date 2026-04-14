import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import App from "../App";
import HomePage from "../pages/HomePage";
import ProductDetailsPage from "../pages/ProductDetailsPage";
import ProductsPage from "../pages/ProductsPage";

// Ruta raiz: App contiene el layout comun y el Outlet para paginas hijas.
const rootRoute = createRootRoute({
  component: App,
});

// Ruta "/" -> HomePage
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

// Ruta "/products" -> listado de productos
const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  component: ProductsPage,
});

// Ruta "/products/$id" -> detalle de un producto por id
const productDetailsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products/$id",
  component: ProductDetailsPage,
});

// Arbol final de rutas que usa el RouterProvider.
const routeTree = rootRoute.addChildren([indexRoute, productsRoute, productDetailsRoute]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

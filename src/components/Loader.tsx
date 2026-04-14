type LoaderProps = {
  label?: string;
};

function Loader({ label = "Cargando..." }: LoaderProps) {
  // aria-live avisa cambios de texto sin recargar la pagina.
  return <p aria-live="polite">{label}</p>;
}

export default Loader;

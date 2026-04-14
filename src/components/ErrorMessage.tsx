type ErrorMessageProps = {
  message: string;
};

function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    // role="alert" ayuda a lectores de pantalla a anunciar errores.
    <p role="alert" style={{ color: "#b91c1c" }}>
      {message}
    </p>
  );
}

export default ErrorMessage;

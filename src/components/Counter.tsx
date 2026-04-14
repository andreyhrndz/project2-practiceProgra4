import { useEffect, useRef, useState } from "react";

type CounterProps = {
  initialValue?: number;
};

function Counter({ initialValue = 0 }: CounterProps) {
  // Estado local del componente.
  const [count, setCount] = useState(initialValue);
  // Bandera para saber si ya paso el primer render.
  const hasMountedRef = useRef(false);

  useEffect(() => {
    // Se ejecuta una vez al montar.
    console.log("Counter mounted");

    return () => {
      // Se ejecuta al desmontar.
      console.log("Counter unmounted");
    };
  }, []);

  useEffect(() => {
    // Evitamos loggear "updated" en el primer render.
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    // Se ejecuta cuando cambia count despues del montaje.
    console.log("Counter updated:", count);
  }, [count]);

  return (
    <section>
      <h2>Counter</h2>
      <p>Valor actual: {count}</p>
      <button type="button" onClick={() => setCount((prevCount) => prevCount - 1)}>
        -1
      </button>
      <button type="button" onClick={() => setCount((prevCount) => prevCount + 1)}>
        +1
      </button>
      <button type="button" onClick={() => setCount(initialValue)}>
        {/* Vuelve al valor inicial recibido por props */}
        Reset
      </button>
    </section>
  );
}

export default Counter;

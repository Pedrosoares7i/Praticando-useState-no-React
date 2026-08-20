import { useState } from "react";

function ContadorSimples() {
  const [contador, setContador] = useState(0);

  function aumentarContador() {
    setContador(contador + 1);
  }

  return (
    <section className="card">
      <h2>Exercício 1: Contador Simples</h2>

      <p className="valor">{contador}</p>

      <button onClick={aumentarContador}>
        Somar +1
      </button>
    </section>
  );
}

export default ContadorSimples;
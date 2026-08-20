import { useState } from "react";

function AlterandoNome() {
  const [nome, setNome] = useState("Maria");

  function alterarNome() {
    setNome("João");
  }

  return (
    <section className="card">
      <h2>Exercício 2: Alterando Nome</h2>

      <p className="nome">{nome}</p>

      <button onClick={alterarNome}>
        Alterar para João
      </button>
    </section>
  );
}

export default AlterandoNome;
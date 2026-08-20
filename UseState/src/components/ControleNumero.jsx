import { useState } from "react";

function ControleNumero() {
  const [numero, setNumero] = useState(10);

  function aumentarNumero() {
    setNumero(numero + 5);
  }

  function diminuirNumero() {
    setNumero((valorAtual) => Math.max(0, valorAtual - 5));
  }

  return (
    <section className="card">
      <h2>Desafio Extra</h2>

      <p className="valor">{numero}</p>

      <div className="botoes">
        <button onClick={aumentarNumero}>
          Aumentar +5
        </button>

        <button
          className="botao-diminuir"
          onClick={diminuirNumero}
          disabled={numero === 0}
        >
          Diminuir -5
        </button>
      </div>

      {numero === 0 && (
        <p className="aviso">
          O número não pode ficar negativo.
        </p>
      )}
    </section>
  );
}

export default ControleNumero;
import "./App.css";
import ContadorSimples from "./components/ContadorSimples";
import AlterandoNome from "./components/AlterandoNome";
import ControleNumero from "./components/ControleNumero";

function App() {
  return (
    <main className="container">
      <header>
        <h1>Exercícios React com useState</h1>
        <p>Atividades desenvolvidas utilizando React e Vite</p>
      </header>

      <div className="exercicios">
        <ContadorSimples />
        <AlterandoNome />
        <ControleNumero />
      </div>
    </main>
  );
}

export default App;
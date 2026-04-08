import "./App.css";
import Sobre from "./components/Sobre";
import Projetos from "./components/Projetos";

function App() {
  return (
    <div className="App">
      <h1>Meu Portfólio</h1>
      <Sobre />
      <Projetos />
    </div>
  );
}

export default App;
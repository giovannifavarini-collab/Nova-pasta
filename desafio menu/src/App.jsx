import { useState } from "react"
import "./App.css"

function App() {

  const [menuAberto, setMenuAberto] = useState(false)
  const [abaAtiva, setAbaAtiva] = useState("games")
  const [aberto, setAberto] = useState(null)

  function toggle(index) {
    if (aberto === index) {
      setAberto(null)
    } else {
      setAberto(index)
    }
  }

  return (
    <div className="app">

      <h1>GeekHub</h1>

      {/* MENU */}
      <button className="menu-btn" onClick={() => setMenuAberto(!menuAberto)}>
        ☰ Menu
      </button>

      {menuAberto && (
        <ul className="menu">
          <li>🏠 Início</li>
          <li>🎮 Jogos</li>
          <li>💻 Programação</li>
          <li>📞 Contato</li>
        </ul>
      )}

      <hr />

      {/* TABS */}
      <div className="tabs">

        <button onClick={() => setAbaAtiva("games")}>
          Games
        </button>

        <button onClick={() => setAbaAtiva("tecnologia")}>
          Tecnologia
        </button>

        <button onClick={() => setAbaAtiva("programacao")}>
          Programação
        </button>

      </div>

      <div className="conteudo">

        {abaAtiva === "games" && (
          <p>🎮 Jogos favoritos: GTA, Zelda, Minecraft</p>
        )}

        {abaAtiva === "tecnologia" && (
          <p>💻 Curiosidade: O primeiro computador ocupava uma sala inteira.</p>
        )}

        {abaAtiva === "programacao" && (
          <p>👨‍💻 Linguagens: JavaScript, Python, Java</p>
        )}

      </div>

      <hr />

      {/* ACCORDION */}
      <h2>❓ Perguntas Frequentes</h2>

      <div className="accordion">

        <h3 onClick={() => toggle(1)}>
          O que é React?
        </h3>

        {aberto === 1 && (
          <p>React é uma biblioteca JavaScript para criar interfaces.</p>
        )}

      </div>

      <div className="accordion">

        <h3 onClick={() => toggle(2)}>
          Para que serve o useState?
        </h3>

        {aberto === 2 && (
          <p>useState permite controlar estados dentro do componente.</p>
        )}

      </div>

      <div className="accordion">

        <h3 onClick={() => toggle(3)}>
          O que são eventos em interfaces?
        </h3>

        {aberto === 3 && (
          <p>Eventos são ações do usuário como clique, digitação etc.</p>
        )}

      </div>

    </div>
  )
}

export default App
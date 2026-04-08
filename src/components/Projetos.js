function Projetos() {
  const projetos = [
    { nome: "Portfólio", descricao: "Meu primeiro site profissional" },
    { nome: "Sistema Web", descricao: "Projeto acadêmico com banco de dados" },
    { nome: "App Mobile", descricao: "Protótipo em desenvolvimento" }
  ];

  return (
    <section>
      <h2>Meus Projetos</h2>
      <div className="projetos-grid">
        {projetos.map((p, i) => (
          <div className="card" key={i}>
            <h3>{p.nome}</h3>
            <p>{p.descricao}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projetos;
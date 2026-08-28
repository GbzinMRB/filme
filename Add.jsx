import { useState } from "react";

const formularioInicial = {
  titulo: "",
  genero: "Drama",
  ano: new Date().getFullYear(),
  nota: 8,
  duracao: "1h 45min",
  descricao: "",
};

export default function Add({ onAdicionar, generos }) {
  const [dados, setDados] = useState(formularioInicial);
  const [erro, setErro] = useState("");

  const atualizarCampo = (event) => {
    const { name, value } = event.target;
    setDados((atual) => ({ ...atual, [name]: value }));
    setErro("");
  };

  const submeter = (event) => {
    event.preventDefault();

    if (!dados.titulo.trim()) {
      setErro("Escreve o título do filme.");
      return;
    }

    onAdicionar({
      ...dados,
      titulo: dados.titulo.trim(),
      ano: Number(dados.ano),
      nota: Number(dados.nota),
      descricao: dados.descricao.trim() || "Ainda não existe uma descrição para este filme.",
    });
    setDados(formularioInicial);
    setErro("");
  };

  return (
    <section className="add-section" id="adicionar">
      <div className="add-heading">
        <p className="eyebrow"><span /> novo filme</p>
        <h2>Adiciona uma<br /><em>história.</em></h2>
        <p>Preenche os campos abaixo para acrescentar um filme ao teu catálogo.</p>
      </div>

      <form className="add-form" onSubmit={submeter}>
        <label>
          Título do filme
          <input name="titulo" value={dados.titulo} onChange={atualizarCampo} placeholder="Ex.: O nome do filme" />
        </label>

        <div className="form-row">
          <label>
            Género
            <select name="genero" value={dados.genero} onChange={atualizarCampo}>
              {generos.filter((genero) => genero !== "Todos").map((genero) => <option key={genero} value={genero}>{genero}</option>)}
            </select>
          </label>
          <label>
            Ano
            <input name="ano" type="number" min="1888" max="2100" value={dados.ano} onChange={atualizarCampo} />
          </label>
        </div>

        <div className="form-row">
          <label>
            Duração
            <input name="duracao" value={dados.duracao} onChange={atualizarCampo} placeholder="Ex.: 2h 10min" />
          </label>
          <label>
            Avaliação
            <input name="nota" type="number" min="0" max="10" step="0.1" value={dados.nota} onChange={atualizarCampo} />
          </label>
        </div>

        <label>
          Descrição
          <textarea name="descricao" rows="3" value={dados.descricao} onChange={atualizarCampo} placeholder="Conta um pouco sobre o filme..." />
        </label>

        {erro && <p className="form-error" role="alert">{erro}</p>}
        <button className="primary-button add-submit" type="submit">Adicionar ao catálogo <span>↗</span></button>
      </form>
    </section>
  );
}

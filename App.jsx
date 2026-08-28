import { useEffect, useMemo, useState } from "react";
import Add from "./components/Add";
import Header from "./components/Header";
import List from "./components/List";
import Poster from "./components/Poster";
import { filmes as filmesIniciais, generos as generosIniciais } from "./data/filmes";

const coresDosPosters = ["#c85d4b", "#2f5b72", "#277a80", "#624a88", "#806649", "#53748a", "#9b4b3c", "#426e55"];
const simbolosDosPosters = ["◉", "◇", "≈", "✦", "◌", "☂", "↗", "✿"];

function Hero({ filme, onDetalhes }) {
  const irParaCatalogo = () => {
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow"><span /> filme em destaque</p>
        <h1>Histórias que<br /><em>ficam</em> contigo.</h1>
        <p className="hero-text">Uma seleção cuidadosa de filmes para descobrir, guardar e rever. O cinema começa aqui.</p>
        <div className="hero-actions">
          <button className="primary-button" onClick={() => onDetalhes(filme)}>Ver filme <span>↗</span></button>
          <button className="text-button" onClick={irParaCatalogo}>Explorar catálogo <span>↓</span></button>
        </div>
      </div>
      <div className="hero-poster-wrap">
        <div className="hero-number">01 <span>/ 08</span></div>
        <Poster filme={filme} grande />
        <div className="hero-caption">
          <span>Agora em destaque</span>
          <strong>{filme.titulo}</strong>
          <small>{filme.genero} · {filme.ano}</small>
        </div>
      </div>
    </section>
  );
}

function MovieModal({ filme, favorito, onFavorito, onFechar }) {
  return (
    <div className="modal-backdrop" onClick={onFechar} role="presentation">
      <div className="modal" onClick={(event) => event.stopPropagation()} role="dialog" aria-modal="true" aria-label={`Detalhes de ${filme.titulo}`}>
        <button className="modal-close" onClick={onFechar} aria-label="Fechar detalhes">×</button>
        <Poster filme={filme} grande />
        <div className="modal-content">
          <p className="eyebrow">detalhes do filme</p>
          <h2>{filme.titulo}</h2>
          <div className="modal-meta">
            <span>★ {filme.nota}</span><span>{filme.ano}</span><span>{filme.duracao}</span><span>{filme.genero}</span>
          </div>
          <p>{filme.descricao}</p>
          <button className="primary-button" onClick={() => onFavorito(filme.id)}>
            {favorito ? "Remover dos favoritos" : "Guardar nos favoritos"} <span>{favorito ? "♥" : "♡"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [filmes, setFilmes] = useState(() => {
    try {
      const filmesGuardados = localStorage.getItem("cineclube-catalogo");
      return filmesGuardados ? JSON.parse(filmesGuardados) : filmesIniciais;
    } catch {
      return filmesIniciais;
    }
  });
  const [busca, setBusca] = useState("");
  const [genero, setGenero] = useState("Todos");
  const [favoritos, setFavoritos] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("filme-favoritos") || "[]");
    } catch {
      return [];
    }
  });
  const [selecionado, setSelecionado] = useState(null);
  const [mostrarFavoritos, setMostrarFavoritos] = useState(false);

  const generos = [...new Set([...generosIniciais, ...filmes.map((filme) => filme.genero)])];
  const destaque = filmes.find((filme) => filme.destaque) || filmes[0] || filmesIniciais[0];

  useEffect(() => {
    localStorage.setItem("cineclube-catalogo", JSON.stringify(filmes));
  }, [filmes]);

  useEffect(() => {
    localStorage.setItem("filme-favoritos", JSON.stringify(favoritos));
  }, [favoritos]);

  useEffect(() => {
    const fecharComEscape = (event) => {
      if (event.key === "Escape") setSelecionado(null);
    };
    window.addEventListener("keydown", fecharComEscape);
    return () => window.removeEventListener("keydown", fecharComEscape);
  }, []);

  const adicionarFilme = (dados) => {
    const proximoNumero = filmes.length;
    const novoFilme = {
      ...dados,
      id: Date.now(),
      cor: coresDosPosters[proximoNumero % coresDosPosters.length],
      simbolo: simbolosDosPosters[proximoNumero % simbolosDosPosters.length],
    };
    setFilmes((atuais) => [...atuais, novoFilme]);
    document.getElementById("catalogo")?.scrollIntoView({ behavior: "smooth" });
  };

  const removerFilme = (id) => {
    setFilmes((atuais) => atuais.filter((filme) => filme.id !== id));
    setFavoritos((atuais) => atuais.filter((favorito) => favorito !== id));
    if (selecionado?.id === id) setSelecionado(null);
  };

  const alternarFavorito = (id) => {
    setFavoritos((atuais) => atuais.includes(id) ? atuais.filter((item) => item !== id) : [...atuais, id]);
  };

  const filtrados = useMemo(() => {
    const texto = busca.trim().toLowerCase();
    return filmes.filter((filme) => {
      const combinaBusca = `${filme.titulo} ${filme.genero}`.toLowerCase().includes(texto);
      const combinaGenero = genero === "Todos" || filme.genero === genero;
      const combinaFavorito = !mostrarFavoritos || favoritos.includes(filme.id);
      return combinaBusca && combinaGenero && combinaFavorito;
    });
  }, [busca, genero, mostrarFavoritos, favoritos, filmes]);

  const limparFiltros = () => {
    setBusca("");
    setGenero("Todos");
    setMostrarFavoritos(false);
  };

  return (
    <div className="app-shell">
      <Header favoritos={favoritos} mostrarFavoritos={mostrarFavoritos} onMostrarFavoritos={() => setMostrarFavoritos((atual) => !atual)} />
      <main id="inicio">
        <Hero filme={destaque} onDetalhes={setSelecionado} />

        <section className="catalog-section" id="catalogo">
          <div className="section-heading">
            <div><p className="eyebrow">a tua coleção</p><h2>Catálogo <span>de filmes</span></h2></div>
            <p className="section-note">{filtrados.length} de {filmes.length} títulos</p>
          </div>

          <div className="toolbar">
            <label className="search-box"><span>⌕</span><input type="search" value={busca} onChange={(event) => setBusca(event.target.value)} placeholder="Procurar um filme..." aria-label="Procurar um filme" /></label>
            <div className="genre-pills" aria-label="Filtrar por género">
              {generos.map((item) => <button key={item} className={genero === item ? "selected" : ""} onClick={() => setGenero(item)} aria-pressed={genero === item}>{item}</button>)}
            </div>
            <button className={`filter-button ${mostrarFavoritos ? "selected" : ""}`} onClick={() => setMostrarFavoritos((atual) => !atual)} aria-pressed={mostrarFavoritos}>♡ Favoritos</button>
          </div>

          {filtrados.length > 0 ? <List filmes={filtrados} favoritos={favoritos} onFavorito={alternarFavorito} onDetalhes={setSelecionado} onRemover={removerFilme} /> : <div className="empty-state"><span>⌁</span><h3>Nenhum filme encontrado</h3><p>Tenta outra pesquisa ou remove os filtros.</p><button className="text-button" onClick={limparFiltros}>Limpar filtros ↗</button></div>}
        </section>

        <Add onAdicionar={adicionarFilme} generos={generos} />
        <section className="quote-section" id="sobre"><span className="quote-mark">“</span><blockquote>O cinema não é apenas o que vemos.<br /><em>É o que levamos connosco.</em></blockquote><p>— cineclube, desde 2024</p></section>
      </main>
      <footer><span>© 2024 cineclube</span><span>feito para quem gosta de histórias</span><span className="footer-links">Instagram &nbsp; · &nbsp; Letterboxd</span></footer>
      {selecionado && <MovieModal filme={selecionado} favorito={favoritos.includes(selecionado.id)} onFavorito={alternarFavorito} onFechar={() => setSelecionado(null)} />}
    </div>
  );
}

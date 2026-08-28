import Poster from "./Poster";

export default function MovieCard({ filme, favorito, onFavorito, onDetalhes, onRemover }) {
  return (
    <article className="movie-card">
      <div className="card-poster-wrap">
        <Poster filme={filme} />
        <button
          className={`favorite-button ${favorito ? "saved" : ""}`}
          onClick={() => onFavorito(filme.id)}
          aria-label={favorito ? `Remover ${filme.titulo} dos favoritos` : `Adicionar ${filme.titulo} aos favoritos`}
          aria-pressed={favorito}
        >
          {favorito ? "♥" : "♡"}
        </button>
        <button className="quick-view" onClick={() => onDetalhes(filme)}>
          ver detalhes <span>↗</span>
        </button>
        {onRemover && (
          <button className="remove-button" onClick={() => onRemover(filme.id)}>
            remover
          </button>
        )}
      </div>
      <div className="card-info">
        <div>
          <h3>{filme.titulo}</h3>
          <p>
            {filme.genero} <span>·</span> {filme.ano}
          </p>
        </div>
        <strong className="rating">★ {filme.nota}</strong>
      </div>
    </article>
  );
}

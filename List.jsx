import MovieCard from "./MovieCard";

export default function List({ filmes, favoritos, onFavorito, onDetalhes, onRemover }) {
  return (
    <div className="movie-grid">
      {filmes.map((filme) => (
        <MovieCard
          key={filme.id}
          filme={filme}
          favorito={favoritos.includes(filme.id)}
          onFavorito={onFavorito}
          onDetalhes={onDetalhes}
          onRemover={onRemover}
        />
      ))}
    </div>
  );
}

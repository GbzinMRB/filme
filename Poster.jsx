export default function Poster({ filme, grande = false }) {
  return (
    <div
      className={`poster ${grande ? "poster-grande" : ""}`}
      style={{ "--poster": filme.cor }}
    >
      <div className="poster-glow" />
      <span className="poster-mark" aria-hidden="true">
        {filme.simbolo}
      </span>
      <div className="poster-copy">
        <span className="poster-kicker">
          CATÁLOGO / {String(filme.ano).slice(2)}
        </span>
        <strong>{filme.titulo}</strong>
        <span>{filme.genero}</span>
      </div>
    </div>
  );
}

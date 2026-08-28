export default function Header({ favoritos, mostrarFavoritos, onMostrarFavoritos }) {
  return (
    <header className="topbar">
      <a className="brand" href="#inicio">
        <span className="brand-dot" />
        cineclube
      </a>

      <nav className="nav-links" aria-label="Navegação principal">
        <a className="active" href="#inicio">Explorar</a>
        <a href="#catalogo">Catálogo</a>
        <a href="#adicionar">Adicionar</a>
        <a href="#sobre">Sobre</a>
      </nav>

      <div className="top-actions">
        <button
          className={`icon-button ${mostrarFavoritos ? "is-active" : ""}`}
          onClick={onMostrarFavoritos}
          aria-label="Mostrar favoritos"
          aria-pressed={mostrarFavoritos}
        >
          ♡ <span>{favoritos.length}</span>
        </button>
        <div className="avatar" aria-label="Perfil de MC">MC</div>
      </div>
    </header>
  );
}

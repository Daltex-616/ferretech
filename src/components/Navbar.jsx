export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top shadow-sm py-3">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center fw-bold text-uppercase" href="#hero">
          <i className="bi bi-tools text-warning me-2"></i>
          Ferro<span className="text-warning">Tech</span>
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto justify-content-center gap-3">
            <li className="nav-item"><a className="nav-link" href="#categorias">Categorías</a></li>
            <li className="nav-item"><a className="nav-link" href="#asesoramiento">Asesoramiento</a></li>
            <li className="nav-item"><a className="nav-link" href="#contacto">Contacto</a></li>
          </ul>
          <a href="https://wa.me/#" target="_blank" rel="noreferrer" className="btn btn-warning fw-bold d-flex align-items-center gap-2 px-3">
            <i className="bi bi-whatsapp"></i> WhatsApp
          </a>
        </div>
      </div>
    </nav>
  );
}
export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4 border-top border-secondary border-opacity-25">
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <p className="mb-0 text-muted small">&copy; 2026 FerroTech. Todos los derechos reservados.</p>
          <div className="d-flex gap-4 fs-5">
            <a href="#hero" className="text-muted hover-text-warning"><i className="bi bi-facebook"></i></a>
            <a href="#hero" className="text-muted hover-text-warning"><i className="bi bi-instagram"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
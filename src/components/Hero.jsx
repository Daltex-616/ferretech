export default function Hero() {
  return (
    <header id="hero" className="position-relative bg-dark text-white d-flex align-items-center justify-content-center py-5" style={{ minHeight: '75vh' }}>
      <div className="position-absolute w-100 h-100 bg-black opacity-75 top-0 start-0"></div>
      <div className="container position-relative z-1 py-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-7 text-center text-lg-start">
            <span className="badge bg-warning text-dark fw-bold mb-3 px-3 py-2 text-uppercase">Stock Permanente</span>
            <h1 className="display-4 fw-extrabold mb-3 text-white">
              Herramientas profesionales para tus proyectos, <span className="text-warning">sin vueltas.</span>
            </h1>
            <p className="lead mb-4 opacity-90">
              Todo lo que necesitas para el hogar, el taller o la obra. Envíos rápidos en el día y el asesoramiento técnico que estás buscando.
            </p>
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
              <a href="#categorias" className="btn btn-warning btn-lg fw-bold px-4 py-3">Ver Catálogo Digital</a>
              <a href="https://wa.me/#" target="_blank" rel="noreferrer" className="btn btn-outline-light btn-lg px-4 py-3">Consultar por WhatsApp</a>
            </div>
          </div>
          <div className="col-lg-5 d-none d-lg-block">
            <div className="p-4 rounded-4 text-center" style={{ background: 'linear-gradient(145deg, #222, #11)', border: '1px solid #333' }}>
              <i className="bi bi-cone-striped display-1 text-warning"></i>
              <h3 className="h5 mt-3 fw-bold">¿Presupuestos de Obra?</h3>
              <p className="text-white small">Mándanos tu lista de materiales y la cotizamos en menos de 2 horas de forma digital.</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
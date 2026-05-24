const CATEGORIES_DATA = [
  { title: "Herramientas Eléctricas", desc: "Taladros, amoladoras, soldadoras e inalámbricos de alta potencia.", icon: "bi-lightning-charge" },
  { title: "Construcción y Pinturería", desc: "Materiales gruesos, membranas, impermeabilizantes y brochas.", icon: "bi-paint-bucket" },
  { title: "Plomería y Electricidad", desc: "Tuberías termofusión, cables normalizados y grifería.", icon: "bi-droplet" },
  { title: "Jardín y Seguridad", desc: "Herramientas de mano, riego e indumentaria de trabajo EPP.", icon: "bi-shield-lock" }
];

export default function Categories() {
  return (
    <section id="categorias" className="py-5 bg-white">
      <div className="container py-4">
        <div className="text-center mb-5">
          <h2 className="fw-bold display-6">Nuestros Sectores Destacados</h2>
          <p className="text-muted">Insumos listos para responder a cualquier tipo de desafío.</p>
        </div>
        <div className="row g-4">
          {CATEGORIES_DATA.map((item, index) => (
            <div className="col-md-6 col-lg-3" key={index}>
              <div className="card h-100 border-0 bg-light p-4 rounded-4 shadow-sm">
                <div className="bg-dark text-warning rounded-3 d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '50px', height: '50px' }}>
                  <i className={`bi ${item.icon} fs-4`}></i>
                </div>
                <h3 className="h5 fw-bold mb-2">{item.title}</h3>
                <p className="text-muted small flex-grow-1">{item.desc}</p>
                <a href="#contacto" className="text-warning fw-bold text-decoration-none small d-flex align-items-center gap-1 mt-3">
                  Consultar stock <i className="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default function Contact() {
  return (
    <section id="contacto" className="py-5 bg-white">
      <div className="container py-4">
        <div className="row g-5">
          <div className="col-lg-5">
            <h2 className="fw-bold mb-4">Visítanos o Escríbenos</h2>
            <p className="text-muted mb-4">Pasa por nuestro local comercial o solicita tu cotización de manera online.</p>
            
            <div className="d-flex align-items-center mb-4 gap-3">
              <div className="bg-light p-3 rounded-3 text-warning"><i className="bi bi-geo-alt-fill fs-4"></i></div>
              <div>
                <h4 className="h6 fw-bold mb-1">Dirección Central</h4>
                <p className="text-muted small mb-0">Av. Industrial 1450, Zona Comercial</p>
              </div>
            </div>

            <div className="d-flex align-items-center gap-3">
              <div className="bg-light p-3 rounded-3 text-warning"><i className="bi bi-clock-fill fs-4"></i></div>
              <div>
                <h4 className="h6 fw-bold mb-1">Horarios de Atención</h4>
                <p className="text-muted small mb-0">Lunes a Sábados: 08:00 a 19:00 hs (Corrido)</p>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="bg-light p-4 p-md-5 rounded-4 border">
              <h3 className="h4 fw-bold mb-3">¿Buscas algo específico?</h3>
              <form onSubmit={(e) => e.preventDefault()}>
                <div className="row g-3">
                  <div className="col-md-6">
                    <input type="text" className="form-control border-2 py-2" placeholder="Tu nombre" required />
                  </div>
                  <div className="col-md-6">
                    <input type="tel" className="form-control border-2 py-2" placeholder="WhatsApp / Teléfono" required />
                  </div>
                  <div className="col-12">
                    <textarea className="form-control border-2" rows="3" placeholder="¿Qué herramientas o materiales necesitas?" required></textarea>
                  </div>
                  <div className="col-12">
                    <button type="submit" className="btn btn-dark btn-lg w-100 fw-bold py-3 text-warning">Enviar Consulta</button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
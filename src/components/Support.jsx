export default function Support() {
  return (
    <section id="asesoramiento" className="py-5 bg-light border-top border-bottom">
      <div className="container py-4">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="p-5 bg-dark text-warning rounded-4 shadow text-center">
              <i className="bi bi-chat-square-quote display-2 mb-3"></i>
              <h3 className="fw-bold h4 text-white">¿No sabes qué medida llevar?</h3>
              <p className="text-white opacity-75 mb-0">Trae tu idea o plano. Nuestro equipo técnico te asesora en el mostrador o por chat para que lleves lo justo.</p>
            </div>
          </div>
          <div className="col-lg-6">
            <h2 className="fw-bold display-6 mb-3">Atención experta, ahora digital</h2>
            <p className="text-muted mb-4">
              Sabemos que cada reparación tiene su dificultad. Por eso no solo vendemos un producto: te ayudamos a elegir la solución correcta.
            </p>
            <ul className="list-unstyled mb-4">
              <li className="mb-3"><i className="bi bi-check-circle-fill text-warning me-2"></i> <strong>Cómputo exacto:</strong> Calculamos la cantidad de materiales que requiere tu espacio.</li>
              <li><i className="bi bi-check-circle-fill text-warning me-2"></i> <strong>Garantía de cambio:</strong> Si le erraste a la medida, te lo cambiamos al instante.</li>
            </ul>
            <a href="https://wa.me/#" target="_blank" rel="noreferrer" className="text-dark fw-bold text-decoration-none border-bottom border-2 border-warning pb-1">
              Hablar con un asesor técnico ahora <i className="bi bi-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
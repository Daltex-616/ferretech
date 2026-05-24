export default function TrustBar() {
  return (
    <section className="bg-warning text-dark py-3 fw-bold shadow-sm">
      <div className="container">
        <div className="row text-center g-3">
          <div className="col-md-4 d-flex align-items-center justify-content-center gap-2">
            <i className="bi bi-truck fs-4"></i>
            <span>ENVÍOS RÁPIDOS EN LA CIUDAD</span>
          </div>
          <div className="col-md-4 d-flex align-items-center justify-content-center gap-2 border-start border-end border-dark border-opacity-25">
            <i className="bi bi-credit-card fs-4"></i>
            <span>3 Y 6 CUOTAS SIN INTERÉS</span>
          </div>
          <div className="col-md-4 d-flex align-items-center justify-content-center gap-2">
            <i className="bi bi-shield-check fs-4"></i>
            <span>GARANTÍA ESCRITA OFICIAL</span>
          </div>
        </div>
      </div>
    </section>
  );
}
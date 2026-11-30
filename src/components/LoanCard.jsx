export default function LoanCard({ loan }) {
  return (
    <article className="loan-card">
      <div className="loan-card-header">
        <h2>{loan.item || "Material deportivo"}</h2>
        <span className={`status-badge status-${(loan.estatus || "").toLowerCase()}`}>
          {loan.estatus}
        </span>
      </div>
      <dl className="loan-details">
        <div><dt>Cantidad</dt><dd>{loan.cantidad}</dd></div>
        <div><dt>Cancha o actividad</dt><dd>{loan.canchaOActividad || "No especificada"}</dd></div>
        <div><dt>Hora de salida</dt><dd>{loan.horaSalida || "No disponible"}</dd></div>
      </dl>
    </article>
  );
}

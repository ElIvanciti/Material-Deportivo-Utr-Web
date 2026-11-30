import { useState } from "react";
import { createLoan } from "../services/sportsService.js";

export default function LoanRequestModal({ item, onClose, onCreated }) {
  const [form, setForm] = useState({ cantidad: "1", canchaOActividad: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const cantidad = Number(form.cantidad);
    const disponibles = Number(item.disponibles);
    if (!Number.isInteger(cantidad) || cantidad < 1) {
      setError("La cantidad debe ser un número entero mayor que cero.");
      return;
    }
    if (cantidad > disponibles) {
      setError(`Solo hay ${disponibles} unidades disponibles.`);
      return;
    }
    if (!form.canchaOActividad.trim()) {
      setError("Indica la cancha o actividad.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    try {
      await createLoan({
        itemId: item.id,
        cantidad,
        canchaOActividad: form.canchaOActividad.trim(),
      });
      onCreated();
    } catch (requestError) {
      setError(requestError.message || "No se pudo enviar la solicitud.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget && !isSubmitting) onClose();
    }}>
      <section
        aria-labelledby="loan-modal-title"
        aria-modal="true"
        className="modal"
        role="dialog"
      >
        <button
          aria-label="Cerrar"
          className="modal-close"
          disabled={isSubmitting}
          onClick={onClose}
          type="button"
        >
          ×
        </button>
        <p className="eyebrow">Disponibles: {item.disponibles}</p>
        <h2 id="loan-modal-title">Solicitar {item.nombre}</h2>
        <form className="form-stack" onSubmit={handleSubmit}>
          <label>
            Cantidad
            <input
              max={item.disponibles}
              min="1"
              name="cantidad"
              onChange={handleChange}
              type="number"
              value={form.cantidad}
            />
          </label>
          <label>
            Cancha o actividad
            <input
              autoComplete="off"
              name="canchaOActividad"
              onChange={handleChange}
              placeholder="Ej. Cancha 2 - Torneo"
              value={form.canchaOActividad}
            />
          </label>
          {error ? <p className="form-error" role="alert">{error}</p> : null}
          <div className="form-actions">
            <button
              className="button button-quiet"
              disabled={isSubmitting}
              onClick={onClose}
              type="button"
            >
              Cancelar
            </button>
            <button className="button button-primary" disabled={isSubmitting} type="submit">
              {isSubmitting ? "Enviando…" : "Enviar solicitud"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}

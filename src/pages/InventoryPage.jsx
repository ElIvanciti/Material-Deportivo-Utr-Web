import { useEffect, useState } from "react";
import ItemCard from "../components/ItemCard.jsx";
import LoanRequestModal from "../components/LoanRequestModal.jsx";
import PageFeedback from "../components/PageFeedback.jsx";
import { getItems } from "../services/sportsService.js";
import { SPORTS } from "../utils/constants.js";

export default function InventoryPage() {
  const [items, setItems] = useState([]);
  const [filters, setFilters] = useState({ deporte: "", disponible: false });
  const [selectedItem, setSelectedItem] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    let active = true;
    getItems(filters)
      .then((result) => {
        if (active) setItems(Array.isArray(result) ? result : []);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "No se pudo cargar el inventario.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [filters, refreshKey]);

  function handleChange(event) {
    const { name, value, checked, type } = event.target;
    setIsLoading(true);
    setError("");
    setFilters((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
    setMessage("");
  }

  function handleSelect(item) {
    setSelectedItem(item);
    setMessage("");
  }

  function handleCreated() {
    setSelectedItem(null);
    setIsLoading(true);
    setMessage("Solicitud de préstamo enviada correctamente.");
    setRefreshKey((current) => current + 1);
  }

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Proyecto B · UTR</p>
          <h1>Inventario deportivo</h1>
          <p className="muted">Consulta disponibilidad y solicita el material que necesitas.</p>
        </div>
      </div>

      <div className="filter-bar">
        <label>
          Deporte
          <select name="deporte" onChange={handleChange} value={filters.deporte}>
            <option value="">Todos los deportes</option>
            {SPORTS.map((sport) => <option key={sport} value={sport}>{sport}</option>)}
          </select>
        </label>
        <label className="checkbox-label">
          <input checked={filters.disponible} name="disponible" onChange={handleChange} type="checkbox" />
          Solo disponibles
        </label>
      </div>

      {message ? <p className="notice notice-success" role="status">{message}</p> : null}
      <PageFeedback
        emptyMessage={!isLoading && !error && items.length === 0 ? "No hay artículos para los filtros seleccionados." : ""}
        error={error}
        loading={isLoading}
      />
      {!isLoading && !error && items.length > 0 ? (
        <div className="item-grid">
          {items.map((item) => (
            <ItemCard item={item} key={item.id} onSelect={handleSelect} />
          ))}
        </div>
      ) : null}
      {selectedItem ? (
        <LoanRequestModal
          item={selectedItem}
          key={selectedItem.id}
          onClose={() => setSelectedItem(null)}
          onCreated={handleCreated}
        />
      ) : null}
    </section>
  );
}

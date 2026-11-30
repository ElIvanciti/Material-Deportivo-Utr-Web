export default function ItemCard({ item, onSelect }) {
  return (
    <article className="item-card">
      <div>
        <p className="eyebrow">{item.codigo} · {item.deporte}</p>
        <h2>{item.nombre}</h2>
        <p className="muted">Estado físico: {item.estadoFisico}</p>
      </div>
      <div className="item-card-actions">
        <span className="stock-count">{item.disponibles} disponibles</span>
        <button
          className="button button-primary"
          disabled={item.disponibles < 1}
          onClick={() => onSelect(item)}
          type="button"
        >
          {item.disponibles > 0 ? "Solicitar préstamo" : "Agotado"}
        </button>
      </div>
    </article>
  );
}

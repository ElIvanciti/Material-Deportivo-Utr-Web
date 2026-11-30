import { useEffect, useState } from "react";
import PageFeedback from "../components/PageFeedback.jsx";
import {
  createItem,
  getItems,
  getLoans,
  returnLoan,
  updateItem,
} from "../services/sportsService.js";
import { getUsers, updateUserRole } from "../services/usersService.js";
import { ITEM_CONDITIONS, RETURN_CONDITIONS, SPORTS, USER_ROLES } from "../utils/constants.js";

const TABS = [
  { id: "items", label: "Alta y edición" },
  { id: "returns", label: "Recepción de material" },
  { id: "users", label: "Usuarios y roles" },
];

const EMPTY_ITEM = {
  codigo: "",
  nombre: "",
  deporte: SPORTS[0],
  estadoFisico: ITEM_CONDITIONS[0],
  cantidadTotal: "",
};

function ItemManagement() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(EMPTY_ITEM);
  const [selectedItemId, setSelectedItemId] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadItems = async () => {
    try {
      const result = await getItems();
      setItems(Array.isArray(result) ? result : []);
    } catch (requestError) {
      setError(requestError.message || "No se pudo cargar el inventario.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    getItems()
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
  }, []);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
    setMessage("");
  }

  function handleSelect(event) {
    const item = items.find((entry) => String(entry.id) === event.target.value);
    setSelectedItemId(item ? String(item.id) : "");
    setForm(item ? {
      codigo: item.codigo || "",
      nombre: item.nombre || "",
      deporte: item.deporte || SPORTS[0],
      estadoFisico: item.estadoFisico || ITEM_CONDITIONS[0],
      cantidadTotal: String(item.cantidadTotal ?? ""),
    } : EMPTY_ITEM);
    setMessage("");
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const cantidadTotal = Number(form.cantidadTotal);
    if (!form.codigo.trim() || !form.nombre.trim() || !Number.isInteger(cantidadTotal) || cantidadTotal < 0) {
      setError("Completa código, nombre y una cantidad total válida.");
      return;
    }
    setIsSubmitting(true);
    setIsLoading(true);
    setError("");
    setMessage("");
    try {
      if (selectedItemId) {
        await updateItem(selectedItemId, { estadoFisico: form.estadoFisico, cantidadTotal });
        setMessage("Artículo actualizado correctamente.");
      } else {
        await createItem({
          codigo: form.codigo.trim(),
          nombre: form.nombre.trim(),
          deporte: form.deporte,
          estadoFisico: form.estadoFisico,
          cantidadTotal,
        });
        setMessage("Artículo creado correctamente.");
      }
      setSelectedItemId("");
      setForm(EMPTY_ITEM);
      await loadItems();
    } catch (requestError) {
      setError(requestError.message || "No se pudo guardar el artículo.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="admin-section">
      <div className="admin-form-panel">
        <h2>{selectedItemId ? "Editar artículo" : "Dar de alta artículo"}</h2>
        <label>
          Editar existente
          <select onChange={handleSelect} value={selectedItemId}>
            <option value="">Nuevo artículo</option>
            {items.map((item) => <option key={item.id} value={item.id}>{item.codigo} · {item.nombre}</option>)}
          </select>
        </label>
        <form className="form-stack" onSubmit={handleSubmit}>
          <label>Código<input disabled={Boolean(selectedItemId)} name="codigo" onChange={handleChange} required value={form.codigo} /></label>
          <label>Nombre<input disabled={Boolean(selectedItemId)} name="nombre" onChange={handleChange} required value={form.nombre} /></label>
          <label>
            Deporte
            <select disabled={Boolean(selectedItemId)} name="deporte" onChange={handleChange} value={form.deporte}>
              {SPORTS.map((sport) => <option key={sport} value={sport}>{sport}</option>)}
            </select>
          </label>
          <label>
            Estado físico
            <select name="estadoFisico" onChange={handleChange} value={form.estadoFisico}>
              {ITEM_CONDITIONS.map((condition) => <option key={condition} value={condition}>{condition}</option>)}
            </select>
          </label>
          <label>Cantidad total<input min="0" name="cantidadTotal" onChange={handleChange} required type="number" value={form.cantidadTotal} /></label>
          {error ? <p className="form-error" role="alert">{error}</p> : null}
          {message ? <p className="notice notice-success" role="status">{message}</p> : null}
          <button className="button button-primary" disabled={isSubmitting} type="submit">
            {isSubmitting ? "Guardando…" : selectedItemId ? "Guardar cambios" : "Crear artículo"}
          </button>
        </form>
      </div>
      <div>
        <h2>Inventario actual</h2>
        <PageFeedback loading={isLoading} error={error} />
        {!isLoading && items.length ? (
          <div className="table-scroll">
            <table>
              <thead><tr><th>Código</th><th>Artículo</th><th>Deporte</th><th>Estado</th><th>Disponibles</th></tr></thead>
              <tbody>{items.map((item) => (
                <tr key={item.id}>
                  <td>{item.codigo}</td><td>{item.nombre}</td><td>{item.deporte}</td>
                  <td>{item.estadoFisico}</td><td>{item.disponibles}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        ) : null}
      </div>
    </div>
  );
}

function ReturnManagement() {
  const [loans, setLoans] = useState([]);
  const [returnForms, setReturnForms] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [submittingId, setSubmittingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadLoans = async () => {
    try {
      const result = await getLoans();
      setLoans(Array.isArray(result) ? result.filter((loan) => loan.estatus === "ACTIVO") : []);
    } catch (requestError) {
      setError(requestError.message || "No se pudieron cargar los préstamos activos.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    getLoans()
      .then((result) => {
        if (active) {
          setLoans(Array.isArray(result) ? result.filter((loan) => loan.estatus === "ACTIVO") : []);
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "No se pudieron cargar los préstamos activos.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  function handleChange(loanId, event) {
    const { name, value } = event.target;
    setReturnForms((current) => ({
      ...current,
      [loanId]: { estadoDevolucion: "BUENO", notas: "", ...current[loanId], [name]: value },
    }));
    setError("");
    setMessage("");
  }

  async function handleReturn(loanId) {
    const details = returnForms[loanId] || { estadoDevolucion: "BUENO", notas: "" };
    setSubmittingId(loanId);
    setIsLoading(true);
    setError("");
    setMessage("");
    try {
      await returnLoan(loanId, details);
      setMessage(`El préstamo ${loanId} fue recibido y finalizado.`);
      await loadLoans();
    } catch (requestError) {
      setError(requestError.message || "No se pudo registrar la devolución.");
    } finally {
      setSubmittingId(null);
    }
  }

  return (
    <div>
      {message ? <p className="notice notice-success" role="status">{message}</p> : null}
      <PageFeedback
        emptyMessage={!isLoading && !error && loans.length === 0 ? "No hay préstamos activos por recibir." : ""}
        error={error}
        loading={isLoading}
      />
      {!isLoading && !error ? (
        <div className="loan-list">
          {loans.map((loan) => {
            const details = returnForms[loan.loanId] || { estadoDevolucion: "BUENO", notas: "" };
            return (
              <article className="loan-card" key={loan.loanId}>
                <div className="loan-card-header">
                  <h2>{loan.item} · Préstamo #{loan.loanId}</h2>
                  <span className="status-badge status-activo">ACTIVO</span>
                </div>
                <p className="muted">{loan.usuario} · {loan.cantidad} unidades · {loan.canchaOActividad || "Sin actividad indicada"}</p>
                <div className="return-controls">
                  <label>
                    Estado de devolución
                    <select name="estadoDevolucion" onChange={(event) => handleChange(loan.loanId, event)} value={details.estadoDevolucion}>
                      {RETURN_CONDITIONS.map((condition) => <option key={condition} value={condition}>{condition}</option>)}
                    </select>
                  </label>
                  <label>
                    Notas
                    <input name="notas" onChange={(event) => handleChange(loan.loanId, event)} placeholder="Observaciones opcionales" value={details.notas} />
                  </label>
                  <button
                    className="button button-primary"
                    disabled={submittingId === loan.loanId}
                    onClick={() => handleReturn(loan.loanId)}
                    type="button"
                  >
                    {submittingId === loan.loanId ? "Registrando…" : "Recibir material"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      ) : null}
      {error ? <p className="form-error" role="alert">{error}</p> : null}
    </div>
  );
}

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [pendingId, setPendingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    getUsers()
      .then((result) => {
        if (active) setUsers(Array.isArray(result) ? result : []);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "No se pudieron cargar los usuarios.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleChange(userId, event) {
    const rol = event.target.value;
    setPendingId(userId);
    setError("");
    setMessage("");
    try {
      await updateUserRole(userId, rol);
      setUsers((current) => current.map((user) => (
        user.id === userId ? { ...user, rol } : user
      )));
      setMessage(`Rol actualizado correctamente a ${rol}.`);
    } catch (requestError) {
      setError(requestError.message || "No se pudo actualizar el rol.");
    } finally {
      setPendingId(null);
    }
  }

  const normalizedSearch = search.trim().toLocaleLowerCase();
  const visibleUsers = users.filter((user) => (
    `${user.nombre || ""} ${user.matricula || ""}`.toLocaleLowerCase().includes(normalizedSearch)
  ));

  return (
    <div>
      <label className="search-field">
        Buscar por nombre o matrícula
        <input onChange={(event) => setSearch(event.target.value)} placeholder="Escribe para buscar…" value={search} />
      </label>
      {message ? <p className="notice notice-success" role="status">{message}</p> : null}
      <PageFeedback
        emptyMessage={!isLoading && !error && visibleUsers.length === 0 ? "No hay usuarios que coincidan con la búsqueda." : ""}
        error={error}
        loading={isLoading}
      />
      {!isLoading && !error && visibleUsers.length ? (
        <div className="table-scroll">
          <table>
            <thead><tr><th>Nombre</th><th>Matrícula</th><th>Correo</th><th>Estatus</th><th>Rol</th></tr></thead>
            <tbody>{visibleUsers.map((user) => (
              <tr key={user.id}>
                <td>{user.nombre}</td><td>{user.matricula}</td><td>{user.email}</td>
                <td>{user.activo ? "Activo" : "Inactivo"}</td>
                <td>
                  <select
                    aria-label={`Rol de ${user.nombre}`}
                    disabled={pendingId === user.id}
                    onChange={(event) => handleChange(user.id, event)}
                    value={user.rol}
                  >
                    {USER_ROLES.map((role) => <option key={role} value={role}>{role}</option>)}
                  </select>
                </td>
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : null}
    </div>
  );
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("items");
  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Coordinación deportiva</p>
          <h1>Panel de administración</h1>
          <p className="muted">Administra el inventario, las devoluciones y los roles de usuario.</p>
        </div>
      </div>
      <div className="tabs" role="tablist" aria-label="Secciones de administración">
        {TABS.map((tab) => (
          <button
            aria-selected={activeTab === tab.id}
            className={`tab-button${activeTab === tab.id ? " is-active" : ""}`}
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            role="tab"
            type="button"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="admin-content">
        {activeTab === "items" ? <ItemManagement /> : null}
        {activeTab === "returns" ? <ReturnManagement /> : null}
        {activeTab === "users" ? <UserManagement /> : null}
      </div>
    </section>
  );
}

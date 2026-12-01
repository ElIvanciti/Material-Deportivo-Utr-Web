import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/authService.js";

const INITIAL_FORM = {
  nombre: "",
  matricula: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (Object.values(form).some((value) => !value.trim())) {
      setError("Completa todos los campos.");
      return;
    }
    if (form.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setIsSubmitting(true);
    setError("");
    try {
      await register({
        nombre: form.nombre.trim(),
        matricula: form.matricula.trim(),
        email: form.email.trim(),
        password: form.password,
        rol: "USER",
      });
      setSuccess("Registro exitoso. Ahora puedes iniciar sesión.");
      window.setTimeout(() => navigate("/login", { replace: true }), 900);
    } catch (requestError) {
      setError(requestError.message || "No se pudo completar el registro.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <p className="eyebrow">Material Deportivo UTR</p>
        <h1>Crear cuenta</h1>
        <form className="form-stack" onSubmit={handleSubmit}>
          <label>Nombre<input autoComplete="name" name="nombre" onChange={handleChange} required value={form.nombre} /></label>
          <label>Matrícula<input name="matricula" onChange={handleChange} required value={form.matricula} /></label>
          <label>Correo electrónico<input autoComplete="email" name="email" onChange={handleChange} required type="email" value={form.email} /></label>
          <label>Contraseña<input autoComplete="new-password" name="password" onChange={handleChange} required type="password" value={form.password} /></label>
          <label>Confirmar contraseña<input autoComplete="new-password" name="confirmPassword" onChange={handleChange} required type="password" value={form.confirmPassword} /></label>
          {error ? <p className="form-error" role="alert">{error}</p> : null}
          {success ? <p className="notice notice-success" role="status">{success}</p> : null}
          <button className="button button-primary button-full" disabled={isSubmitting} type="submit">
            {isSubmitting ? "Registrando…" : "Crear cuenta"}
          </button>
        </form>
        <p className="auth-switch">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
      </section>
    </main>
  );
}

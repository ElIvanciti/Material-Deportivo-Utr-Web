import { useEffect, useState } from "react";
import LoanCard from "../components/LoanCard.jsx";
import PageFeedback from "../components/PageFeedback.jsx";
import { getLoans } from "../services/sportsService.js";

export default function MyLoansPage() {
  const [loans, setLoans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getLoans()
      .then((result) => {
        if (active) setLoans(Array.isArray(result) ? result : []);
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || "No se pudieron cargar los préstamos.");
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Actividad de tu cuenta</p>
          <h1>Mis préstamos</h1>
          <p className="muted">Consulta el material solicitado y el estado de cada préstamo.</p>
        </div>
      </div>
      <PageFeedback
        emptyMessage={!isLoading && !error && loans.length === 0 ? "Todavía no tienes préstamos registrados." : ""}
        error={error}
        loading={isLoading}
      />
      {!isLoading && !error && loans.length > 0 ? (
        <div className="loan-list">
          {loans.map((loan) => <LoanCard key={loan.loanId} loan={loan} />)}
        </div>
      ) : null}
    </section>
  );
}

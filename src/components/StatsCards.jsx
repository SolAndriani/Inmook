// src/components/StatsCards.jsx
import "../pages/styles/DashboardPage.css";
import { getPaymentStatus } from "../utils/paymentStatus";

function StatsCards({ tenants, month }) {
  const total = tenants.length;

  const paid = tenants.filter(
    (t) => getPaymentStatus(t, month) === "paid"
  ).length;

  const debt = tenants.filter(
    (t) => {
      const status = getPaymentStatus(t, month);
      return status === "overdue" || status === "warning";
    }
  ).length;

  const totalCollected = tenants.reduce(
    (sum, t) => (getPaymentStatus(t, month) === "paid" ? sum + t.amount : sum),
    0
  );

  return (
    <div className="stats-grid header-stats">
      <div className="stat-card">
        <span className="stat-label">Total inquilinos</span>
        <strong className="stat-value">{total}</strong>
      </div>

      <div className="stat-card success">
        <span className="stat-label">Pagaron</span>
        <strong className="stat-value">{paid}</strong>
      </div>

      <div className="stat-card danger">
        <span className="stat-label">Deben</span>
        <strong className="stat-value">{debt}</strong>
      </div>

      <div className="stat-card">
        <span className="stat-label">Total recaudado</span>
        <strong className="stat-value">${totalCollected.toLocaleString()}</strong>
      </div>
    </div>
  );
}

export default StatsCards;

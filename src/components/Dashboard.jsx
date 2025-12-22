import React from "react";
import { getPaymentStatus } from "../utils/paymentStatus";
import "../pages/styles/DashboardPage.css";

const Dashboard = ({ tenants, month }) => {
  const total = tenants.length;
  const paid = tenants.filter(
    (t) => getPaymentStatus(t, month) === "paid"
  ).length;
  const overdue = tenants.filter(
    (t) => getPaymentStatus(t, month) === "overdue"
  ).length;
  const warning = tenants.filter(
    (t) => getPaymentStatus(t, month) === "warning"
  ).length;

  return (
    <div className="stats-grid">
      <div className="stat-card">
        <span className="stat-label">Total inquilinos</span>
        <strong className="stat-value">{total}</strong>
      </div>

      <div className="stat-card success">
        <span className="stat-label">Pagaron</span>
        <strong className="stat-value">{paid}</strong>
      </div>

      <div className="stat-card danger">
        <span className="stat-label">Vencidos</span>
        <strong className="stat-value">{overdue}</strong>
      </div>

      <div className="stat-card warning">
        <span className="stat-label">Por vencer</span>
        <strong className="stat-value">{warning}</strong>
      </div>
    </div>
  );
};

export default Dashboard;

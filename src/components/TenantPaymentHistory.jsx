import React from "react";
import "../pages/styles/DashboardPage.css";

function TenantPaymentHistory({ tenant }) {
  const months = Object.keys(tenant.payments || {}).sort();

  if (months.length === 0) {
    return <p>No hay pagos registrados.</p>;
  }

  return (
    <div className="tenant-history-table">
      <table className="tenant-table">
        <thead>
          <tr>
            <th>Mes</th>
            <th>Monto</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {months.map((m) => {
            const paid = tenant.payments[m]?.paid;
            return (
              <tr key={m} className={paid ? "paid" : "overdue"}>
                <td>{m}</td>
                <td>${tenant.amount.toLocaleString()}</td>
                <td className="status">
                  {paid ? " Pagado" : " Pendiente"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TenantPaymentHistory;

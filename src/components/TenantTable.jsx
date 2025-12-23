import { useState } from "react";
import { getPaymentStatus } from "../utils/paymentStatus";
import TenantDetail from "./TenantDetail";

function TenantTable({ tenants, month, onTogglePayment, onEditTenant, onDeleteTenant }) {
  const [editingTenant, setEditingTenant] = useState(null);

  return (
    <div className="tenant-table-wrapper">
      <table className="tenant-table">
        <thead>
          <tr>
            <th>Inquilino</th>
            <th>Unidad</th>
            <th className="amount">Monto</th>
            <th className="due-day">Día de vencimiento</th>
            <th>Estado</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {tenants.map((tenant) => {
            const status = getPaymentStatus(tenant, month);
            return (
              <tr key={tenant.id} className={`tenant-row ${status}`}>
                <td>{tenant.name}</td>
                <td>{tenant.unit}</td>
                <td className="amount">${tenant.amount.toLocaleString()}</td>
                <td className="due-day">{tenant.dueDay}</td>
                <td className="status">
                  {status === "paid" && "Pagado"}
                  {status === "pending" && "Pendiente"}
                  {status === "warning" && "Por vencer"}
                  {status === "overdue" && "Vencido"}
                </td>
                <td className="actions-cell">
                  <button
                    className="info"
                    onClick={() => onTogglePayment(tenant.id)}
                    style={{ flex: "1 1 45%", minWidth: "90px" }}
                  >
                    {status === "paid" ? "Desmarcar" : "Marcar pago"}
                  </button>
                  <button
                    className="options-btn"
                    onClick={() => setEditingTenant(tenant)}
                    style={{ flex: "0 0 auto", minWidth: "40px" }}
                  >
                    ⋮
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {editingTenant && (
        <TenantDetail
          tenant={editingTenant}
          onClose={() => setEditingTenant(null)}
          onEditTenant={onEditTenant}
          onDelete={(id) => {
            onDeleteTenant(id);
            setEditingTenant(null);
          }}
        />
      )}
    </div>
  );
}

export default TenantTable;

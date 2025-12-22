// src/pages/DashboardPage.jsx
import { useState, useEffect } from "react";
import Header from "../components/Header";
import StatsCards from "../components/StatsCards";
import MonthCalendar from "../components/MonthCalendar";
import AlertsBanner from "../components/AlertsBanner";
import TenantTable from "../components/TenantTable";
import AddTenantModal from "../components/AddTenantModal";
import MonthlyChart from "../components/MonthlyChart";

function DashboardPage() {
  const today = new Date();
  const initialMonth = `${today.getFullYear()}-${String(
    today.getMonth() + 1
  ).padStart(2, "0")}`;

  // 🔹 Inquilinos demo + LocalStorage
  const [tenants, setTenants] = useState(() => {
    const saved = localStorage.getItem("tenants");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            name: "Juan Pérez",
            unit: "Depto 1A",
            amount: 120000,
            dueDay: 5,
            payments: { [initialMonth]: { paid: true } },
          },
          {
            id: 2,
            name: "María López",
            unit: "Depto 2B",
            amount: 98000,
            dueDay: 10,
            payments: { [initialMonth]: { paid: false } },
          },
          {
            id: 3,
            name: "Lucía Fernández",
            unit: "Depto 3C",
            amount: 150000,
            dueDay: 15,
            payments: {}, // pendiente
          },
        ];
  });

  const [month, setMonth] = useState(initialMonth);
  const [showAddTenant, setShowAddTenant] = useState(false);

  // 🔹 Persistencia
  useEffect(() => {
    localStorage.setItem("tenants", JSON.stringify(tenants));
  }, [tenants]);

  const togglePayment = (tenantId) => {
    setTenants((prev) =>
      prev.map((t) =>
        t.id === tenantId
          ? {
              ...t,
              payments: {
                ...t.payments,
                [month]: { paid: !t.payments?.[month]?.paid },
              },
            }
          : t
      )
    );
  };

  const addTenant = (tenant) => {
    setTenants((prev) => [...prev, tenant]);
  };

  const editTenant = (updatedTenant) => {
    setTenants((prev) =>
      prev.map((t) => (t.id === updatedTenant.id ? updatedTenant : t))
    );
  };

  const deleteTenant = (tenantId) => {
    setTenants((prev) => prev.filter((t) => t.id !== tenantId));
  };

  return (
    <div className="dashboard-page">
      {/* Header */}
      <Header month={month} />

      {/* KPIs */}
      <StatsCards tenants={tenants} month={month} />

      {/* Calendario */}
      <MonthCalendar month={month} setMonth={setMonth} />

      {/* Alertas */}
      <AlertsBanner tenants={tenants} month={month} />

      <div style={{ marginBottom: "16px" }}>
        <button className="primary" onClick={() => setShowAddTenant(true)}>
          + Agregar inquilino
        </button>
      </div>

      {/* Tabla */}
      <TenantTable
        tenants={tenants}
        month={month}
        onTogglePayment={togglePayment}
        onEditTenant={editTenant}
        onDeleteTenant={deleteTenant}
      />

      {/* Gráfico */}
      <MonthlyChart tenants={tenants} />

      {/* Modal */}
      {showAddTenant && (
        <AddTenantModal
          currentMonth={month}
          onAddTenant={addTenant}
          onClose={() => setShowAddTenant(false)}
        />
      )}
    </div>
  );
}

export default DashboardPage;

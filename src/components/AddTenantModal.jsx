import { useState } from "react";
import "../pages/styles/DashboardPage.css";

function AddTenantModal({ onClose, onAddTenant, currentMonth }) {
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDay, setDueDay] = useState(10);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !unit || !amount) return;

    const newTenant = {
      id: Date.now(),
      name,
      unit,
      amount: Number(amount),
      dueDay: Number(dueDay),
      payments: { [currentMonth]: { paid: false } },
    };

    onAddTenant(newTenant);
    onClose();
  };

  return (
    <div className="tenant-detail-overlay">
      <div className="tenant-detail-card tenant-detail-animate">
        <header className="tenant-detail-header">
          <h3>Agregar nuevo inquilino</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </header>

        <form onSubmit={handleSubmit} className="tenant-form">
          <div className="form-group">
            <label>Nombre</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Juan Pérez"
            />
          </div>

          <div className="form-group">
            <label>Unidad / Departamento</label>
            <input
              type="text"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              placeholder="Depto 1A"
            />
          </div>

          <div className="form-group">
            <label>Monto mensual</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="120000"
            />
          </div>

          <div className="form-group">
            <label>Día de vencimiento del alquiler</label>
            <input
              type="number"
              value={dueDay}
              onChange={(e) => setDueDay(e.target.value)}
              min={1}
              max={31}
              placeholder="10"
            />
          </div>

          <div className="tenant-actions" style={{ justifyContent: "flex-end", gap: "12px" }}>
            <button type="button" className="secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="primary">Agregar</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTenantModal;

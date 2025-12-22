import { useState, useEffect } from "react";
import "../pages/styles/DashboardPage.css";

function TenantDetail({ tenant, onClose, onDelete, onEditTenant }) {
  const [name, setName] = useState("");
  const [unit, setUnit] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDay, setDueDay] = useState(10);

  useEffect(() => {
    if (tenant) {
      setName(tenant.name);
      setUnit(tenant.unit);
      setAmount(tenant.amount);
      setDueDay(tenant.dueDay);
    }
  }, [tenant]);

  const handleDelete = () => {
    onDelete(tenant.id);
    onClose();
  };

  const handleSave = (e) => {
    e.preventDefault();
    onEditTenant({
      ...tenant,
      name,
      unit,
      amount: Number(amount),
      dueDay: Number(dueDay),
    });
    onClose();
  };

  if (!tenant) return null;

  return (
    <div className="tenant-detail-overlay">
      <div className="tenant-detail-card tenant-detail-animate">
        <div className="tenant-detail-header">
          <h3>Detalle del inquilino</h3>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSave} className="tenant-form">
          <div className="form-group">
            <label>Nombre</label>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Unidad</label>
            <input value={unit} onChange={(e) => setUnit(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Monto mensual</label>
            <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Día de vencimiento</label>
            <input type="number" min={1} max={31} value={dueDay} onChange={(e) => setDueDay(e.target.value)} />
          </div>

          <div className="tenant-actions">
            <button type="button" className="secondary" onClick={handleDelete}>
              Eliminar
            </button>
            <button type="submit" className="primary">
              Guardar cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default TenantDetail;

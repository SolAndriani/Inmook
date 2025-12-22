import { getPaymentStatus } from "../utils/paymentStatus";
import "../pages/styles/DashboardPage.css";

function AlertsBanner({ tenants, month }) {
  const overdue = tenants.filter(
    (t) => getPaymentStatus(t, month) === "overdue"
  );

  if (!overdue.length) return null;

  return (
    <div className="alerts-banner">
      ⚠️ {overdue.length} inquilino(s) con pago vencido este mes
    </div>
  );
}

export default AlertsBanner;

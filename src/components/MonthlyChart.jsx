import {
  Line,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
  ComposedChart,
} from "recharts";

function MonthlyChart({ tenants }) {
  // Calculamos totales por mes
  const monthlyTotals = {};

  tenants.forEach((tenant) => {
    Object.entries(tenant.payments || {}).forEach(([month, payment]) => {
      if (!monthlyTotals[month]) {
        monthlyTotals[month] = { month, total: 0, paid: 0 };
      }
      monthlyTotals[month].total += Number(tenant.amount || 0);
      if (payment.paid) monthlyTotals[month].paid += Number(tenant.amount || 0);
    });
  });

  // Convertimos a array y garantizamos que los valores sean números
  const data = Object.values(monthlyTotals)
    .sort((a, b) => a.month.localeCompare(b.month))
    .map((m) => ({
      month: m.month,
      paid: Number(m.paid || 0),
      debt: Number((m.total || 0) - (m.paid || 0)),
    }));

  if (data.length === 0) return null;

  return (
    <div
      className="chart-card"
      style={{
        height: "350px",
        background: "#f9fafb",
        padding: "24px",
        borderRadius: "14px",
        boxShadow: "0 6px 18px rgba(0,0,0,0.05)",
      }}
    >
      <div className="chart-header" style={{ marginBottom: "12px" }}>
        <h3 style={{ margin: 0, color: "#1e3a8a" }}>Evolución de cobranzas</h3>
        <span style={{ fontSize: "14px", color: "#6b7280" }}>Cobrado vs Adeudado</span>
      </div>

      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart
          data={data}
          margin={{ top: 20, right: 20, left: 0, bottom: 20 }}
        >
          <CartesianGrid stroke="#e5e7eb" strokeDasharray="3 3" />
          <XAxis
            dataKey="month"
            tickFormatter={(month) =>
              new Date(month + "-01").toLocaleString("es-AR", {
                month: "short",
                year: "numeric",
              })
            }
            tick={{ fontSize: 12, fill: "#374151" }}
          />
          <YAxis
            tickFormatter={(v) => `$${v.toLocaleString()}`}
            tick={{ fontSize: 12, fill: "#374151" }}
          />
          <Tooltip
            formatter={(value) => `$${value.toLocaleString()}`}
            contentStyle={{
              background: "#fff",
              borderRadius: "8px",
              border: "1px solid #d1d5db",
            }}
          />
          <Legend verticalAlign="top" height={36} />

          {/* Área de deuda */}
          <Area
            type="monotone"
            dataKey="debt"
            name="Adeudado"
            stroke="#b91c1c"
            fill="rgba(185, 29, 29, 0.2)"
            strokeWidth={2}
          />

          {/* Línea de pagos */}
          <Line
            type="monotone"
            dataKey="paid"
            name="Cobrado"
            stroke="#15803d"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
          />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export default MonthlyChart;

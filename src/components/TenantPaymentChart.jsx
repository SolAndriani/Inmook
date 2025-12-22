import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function TenantPaymentChart({ tenant }) {
  const months = Object.keys(tenant.payments || {}).sort();
  const data = {
    labels: months,
    datasets: [
      {
        label: "Pago mensual",
        data: months.map((m) => (tenant.payments[m]?.paid ? tenant.amount : 0)),
        backgroundColor: months.map((m) =>
          tenant.payments[m]?.paid ? "#15803d" : "#b91c1c"
        ),
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => `$${context.raw.toLocaleString()}`,
        },
      },
      title: {
        display: true,
        text: "Gráfico de pagos del inquilino",
        font: { size: 16, weight: "600" },
        color: "#1e3a8a",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { callback: (value) => `$${value.toLocaleString()}` },
      },
      x: {
        ticks: { font: { size: 14 } },
      },
    },
  };

  return (
    <section style={{ marginTop: "20px" }}>
      <Bar data={data} options={options} />
    </section>
  );
}

export default TenantPaymentChart;

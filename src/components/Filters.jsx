// Filters.jsx
import React from "react";
import "../pages/styles/DashboardPage.css";

const Filters = ({ month, setMonth }) => {
  const months = [
    "2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06",
    "2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2025-12"
  ];

  return (
    <div className="months-row">
      {months.map((m) => (
        <div
          key={m}
          className={`month-chip ${month === m ? "active" : ""}`}
          onClick={() => setMonth(m)}
        >
          {m.split("-")[1]} / {m.split("-")[0]}
        </div>
      ))}
    </div>
  );
};

export default Filters;

import "../pages/styles/DashboardPage.css";

const MONTHS = [
  { value: "01", label: "Ene" },
  { value: "02", label: "Feb" },
  { value: "03", label: "Mar" },
  { value: "04", label: "Abr" },
  { value: "05", label: "May" },
  { value: "06", label: "Jun" },
  { value: "07", label: "Jul" },
  { value: "08", label: "Ago" },
  { value: "09", label: "Sep" },
  { value: "10", label: "Oct" },
  { value: "11", label: "Nov" },
  { value: "12", label: "Dic" },
];

function MonthCalendar({ month, setMonth }) {
  const [year, currentMonth] = month.split("-");

  const changeYear = (diff) => {
    setMonth(`${Number(year) + diff}-${currentMonth}`);
  };

  return (
    <div className="period-selector">
      <div className="year-selector">
        <button onClick={() => changeYear(-1)}>‹</button>
        <strong>{year}</strong>
        <button onClick={() => changeYear(1)}>›</button>
      </div>

      <div className="months-row">
        {MONTHS.map((m) => (
          <button
            key={m.value}
            className={`month-chip ${
              currentMonth === m.value ? "active" : ""
            }`}
            onClick={() => setMonth(`${year}-${m.value}`)}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default MonthCalendar;

import "../pages/styles/DashboardPage.css"; // CSS unificado

function TenantFilters({ search, onSearchChange, filterStatus, onFilterChange }) {
  return (
    <div className="filters-bar">
      <input
        type="text"
        placeholder="Buscar inquilino o unidad..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="search-input"
      />

      <div className="filter-buttons">
        {[
          { key: "all", label: "Todos" },
          { key: "paid", label: "Pagados" },
          { key: "debt", label: "Deudores" },
        ].map((f) => (
          <button
            key={f.key}
            type="button"
            className={filterStatus === f.key ? "active" : ""}
            onClick={() => onFilterChange(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default TenantFilters;

// src/components/Header.jsx
import "../pages/styles/DashboardPage.css";

function Header({ month }) {
  return (
    <header className="header">
      <div className="header-title">
        <img
          src="/icono-casa.png"
          alt="InmoOK logo"
          className="logo-icon"
        />
        <h1 className="main-title">InmoOK</h1>
      </div>
    </header>
  );
}

export default Header;

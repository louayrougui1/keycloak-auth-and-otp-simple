import keycloak from "./keycloak";
import "./App.css";

function App() {
  const roles = keycloak.tokenParsed?.realm_access?.roles || [];
  const isAdmin = roles.includes("admin");

  const callApi = async (url) => {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${keycloak.token}` },
    });
    const data = await res.json();
    console.log(data);
  };

  return (
    <div className="app-wrapper">
      {/* Ambient blobs */}
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      {/* ── Navbar ── */}
      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">🚗</div>
          <span className="brand-name">
            Auto<span>Check</span> Tunisie
          </span>
        </div>
        <div className="nav-right">
          <span className={`badge-role ${isAdmin ? "admin" : "user"}`}>
            {isAdmin ? "👑 Admin" : "👤 User"}
          </span>
          <button className="btn ghost" onClick={() => keycloak.logout()}>
            Logout
          </button>
        </div>
      </nav>

      {/* ── Main ── */}
      <main className="main">
        {/* Hero */}
        <div className="hero">
          <p className="hero-eyebrow">Vehicle Inspection Platform</p>
          <h1 className="hero-title">
            {isAdmin ? (
              <>
                Welcome back, <span className="gold">Admin</span> 👑
              </>
            ) : (
              <>
                Your <span className="accent">AutoCheck</span> Portal
              </>
            )}
          </h1>
          <p className="hero-sub">
            {isAdmin
              ? "Manage inspection records, users, and platform settings from your control center."
              : "Track your vehicle inspections, schedule visits, and view your reports all in one place."}
          </p>
        </div>

        <div className="divider" />

        {/* Admin-only banner */}
        {isAdmin && (
          <div className="admin-section">
            <div className="admin-header">
              <span>⚡</span>
              <h2>Admin Control Center</h2>
            </div>
            <p className="admin-desc">
              You have elevated access. Manage users, review pending
              inspections, and configure platform parameters.
            </p>
          </div>
        )}

        {/* Action buttons */}
        <div className="actions">
          <button
            className="btn primary"
            onClick={() => callApi("http://localhost:4000/api/protected")}
          >
            🔒 Call Protected API
          </button>

          {isAdmin ? (
            <button
              className="btn"
              onClick={() => callApi("http://localhost:4000/api/admin")}
            >
              ⚙️ Call Admin API
            </button>
          ) : (
            <button
              className="btn"
              onClick={() => callApi("http://localhost:4000/api/user")}
            >
              ⚙️ Call User API
            </button>
          )}

          <button className="btn ghost">📄 View Reports</button>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="footer">
        © {new Date().getFullYear()} AutoCheck Tunisie — Vehicle Inspection
        Management
      </footer>
    </div>
  );
}

export default App;

import { Link, Outlet } from "react-router-dom";

export default function App() {
  return (
    <div>
      <h1>Hybrid Search Dashboard</h1>
      <nav style={{ marginBottom: "1rem" }}>
        <Link to="/">Search</Link> |{" "}
        <Link to="/kpis">KPIs</Link> |{" "}
        <Link to="/eval">Evaluation</Link> |{" "}
        <Link to="/debug">Debug</Link>
      </nav>
      {/* This is where the active page will be rendered */}
      <Outlet />
    </div>
  );
}

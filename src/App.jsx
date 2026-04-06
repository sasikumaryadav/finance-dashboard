import { useState } from "react";
import SummaryCards from "./components/SummaryCards";
import TransactionsTable from "./components/TransactionsTable";
import Charts from "./components/Charts";

function App() {
  const [role, setRole] = useState("Admin");

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ fontSize: "32px", marginBottom: "10px" }}>
  Finance Dashboard
</h1>

<p style={{ color: "#ccc", marginBottom: "20px" }}>
  Personal Expense Tracker
</p>

      <div
  style={{
    marginBottom: "20px",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  }}
>
        <label>Role: </label>

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option>Admin</option>
          <option>Viewer</option>
        </select>
      </div>

      <SummaryCards />

      <Charts />

      {role === "Admin" && <TransactionsTable />}

    </div>
  );
}

export default App;
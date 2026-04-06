function SummaryCards() {
  const income = 5000;
  const expenses = 2000;
  const balance = income - expenses;

  return (
    <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
      
      <div style={{ padding: "20px", background: "#d4edda", borderRadius: "8px" }}>
        <h3>Total Balance</h3>
        <p>₹ {balance}</p>
      </div>

      <div style={{ padding: "20px", background: "#cce5ff", borderRadius: "8px" }}>
        <h3>Income</h3>
        <p>₹ {income}</p>
      </div>

      <div style={{ padding: "20px", background: "#f8d7da", borderRadius: "8px" }}>
        <h3>Expenses</h3>
        <p>₹ {expenses}</p>
      </div>

    </div>
  );
}

export default SummaryCards;
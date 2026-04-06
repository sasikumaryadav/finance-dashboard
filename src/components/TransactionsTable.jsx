function TransactionsTable() {
  const transactions = [
    {
      id: 1,
      date: "2026-04-01",
      amount: 2500,
      category: "Salary",
      type: "Income"
    },
    {
      id: 2,
      date: "2026-04-02",
      amount: 500,
      category: "Food",
      type: "Expense"
    },
    {
      id: 3,
      date: "2026-04-03",
      amount: 1200,
      category: "Shopping",
      type: "Expense"
    }
  ];

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Transactions</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Date</th>
            <th>Amount</th>
            <th>Category</th>
            <th>Type</th>
          </tr>
        </thead>

        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td>{t.date}</td>
              <td>₹ {t.amount}</td>
              <td>{t.category}</td>
              <td>{t.type}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default TransactionsTable;
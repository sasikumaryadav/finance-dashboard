import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";

function Charts() {
  const data = [
    { name: "Jan", amount: 4000 },
    { name: "Feb", amount: 3000 },
    { name: "Mar", amount: 5000 },
    { name: "Apr", amount: 2000 }
  ];

  const pieData = [
    { name: "Food", value: 500 },
    { name: "Shopping", value: 1200 },
    { name: "Bills", value: 800 }
  ];

  return (
    <div style={{ marginTop: "40px" }}>
      <h2>Charts</h2>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "40px" }}>
        
        <LineChart width={400} height={200} data={data}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="amount" />
        </LineChart>

        <PieChart width={300} height={200}>
          <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={80}>
            {pieData.map((entry, index) => (
              <Cell key={index} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>

      </div>
    </div>
  );
}

export default Charts;
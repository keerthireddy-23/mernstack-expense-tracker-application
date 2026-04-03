import { Pie } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";

Chart.register(ArcElement, Tooltip, Legend);

function ExpenseChart({ transactions }) {

  const categories = {};

  transactions.forEach((t) => {
    if (t.amount < 0) {
      const cat = t.category || "General";
      categories[cat] = (categories[cat] || 0) + Math.abs(t.amount);
    }
  });

  const data = {
    labels: Object.keys(categories),
    datasets: [
      {
        data: Object.values(categories),
      },
    ],
  };

  return (
    <div style={{ width: "300px", margin: "auto" }}>
      <h3>Expense Breakdown</h3>
      <Pie data={data} />
    </div>
  );
}

export default ExpenseChart;

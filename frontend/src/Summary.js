function Summary({ total, income, expense }) {
  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Total Amount: ₹{total}</h3>
      <h4 style={{ color: "green" }}>Income: ₹{income}</h4>
      <h4 style={{ color: "red" }}>Expense: ₹{expense}</h4>
    </div>
  );
}

export default Summary;

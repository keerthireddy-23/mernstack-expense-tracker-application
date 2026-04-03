function TransactionList({ transactions, deleteTransaction, editTransaction }) {
  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {transactions.map((t) => (
        <li
          key={t.id}
          style={{
            margin: "5px 0",
            color: t.amount < 0 ? "red" : "green",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            background: "#f9f9f9",
            padding: "10px",
            borderRadius: "8px"
          }}
        >
          {/* TEXT + CATEGORY */}
          <span>
            {t.text} ({t.category || "General"}) - ₹{Math.abs(t.amount)}
          </span>

          {/*  BUTTONS */}
          <div>
            <button
              onClick={() => editTransaction(t)}
              style={{ marginRight: "8px" }}
            >
              Edit
            </button>

            <button
              onClick={() => deleteTransaction(t.id)}
              style={{ color: "red" }}
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TransactionList;

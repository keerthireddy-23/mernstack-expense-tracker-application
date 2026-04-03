import { useState, useEffect } from "react";
import AddTransaction from "./AddTransaction";
import TransactionList from "./TransactionList";
import Summary from "./Summary";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

function Dashboard() {

  // Load from localStorage
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("transactions");
    return saved ? JSON.parse(saved) : [];
  });

  const [filter, setFilter] = useState("all");
  const [editing, setEditing] = useState(null); // ✅ for edit feature

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  //  Add Transaction (with category)
  const addTransaction = (text, amount, category) => {
    const newTransaction = {
      id: Date.now(),
      text,
      amount: Number(amount),
      category
    };
    setTransactions([...transactions, newTransaction]);
  };

  //  Delete
  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  // Edit trigger
  const editTransaction = (t) => {
    setEditing(t);
  };

  //  Update after edit
  const updateTransaction = (updated) => {
    setTransactions(
      transactions.map((t) =>
        t.id === updated.id ? updated : t
      )
    );
    setEditing(null);
  };

  // Clear all
  const clearAll = () => {
    setTransactions([]);
  };

  //  Filter logic
  const filteredTransactions = transactions.filter((t) => {
    if (filter === "income") return t.amount > 0;
    if (filter === "expense") return t.amount < 0;
    return true;
  });

  //  Calculations
  const total = transactions.reduce((sum, t) => sum + t.amount, 0);

  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.amount < 0)
    .reduce((sum, t) => sum + t.amount, 0);
const exportToExcel = () => {

  const data = transactions.map((t) => ({
    Description: t.text,
    Amount: t.amount,
    Type: t.amount > 0 ? "Income" : "Expense",
    Category: t.category || "General"
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(workbook, worksheet, "Expenses");

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array"
  });

  const fileData = new Blob([excelBuffer], {
    type: "application/octet-stream"
  });

  saveAs(fileData, "Expense_Report.xlsx");
};

  return (
    <div className="container">
      <h2>Expense Tracker Dashboard</h2>

      {/*  Add / Edit Form */}
      <AddTransaction
        addTransaction={addTransaction}
        editing={editing}
        updateTransaction={updateTransaction}
      />

      {/*  Filter Buttons */}
      <div style={{ margin: "20px 0" }}>
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("income")}>Income</button>
        <button onClick={() => setFilter("expense")}>Expense</button>
<button
  onClick={exportToExcel}
  style={{
    marginLeft: "10px",
    backgroundColor: "green",
    color: "white"
  }}
>
  Download Excel
</button>

        <button
          onClick={clearAll}
          style={{
            marginLeft: "10px",
            backgroundColor: "red",
            color: "white"
          }}
        >
          Clear All
        </button>
      </div>

      <h3>Transactions</h3>

      {/*  Transaction List */}
      <TransactionList
        transactions={filteredTransactions}
        deleteTransaction={deleteTransaction}
        editTransaction={editTransaction}
      />

      {/* Summary */}
      <Summary
        total={total}
        income={income}
        expense={Math.abs(expense)}
      />
     

    </div>
  );
}

export default Dashboard;

import { useState } from "react";

function AddTransaction({ addTransaction }) {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("income"); // "income" or "expense"
const [category, setCategory] = useState("General");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!text || !amount) return alert("Please enter both fields");

    const signedAmount = type === "expense" ? -Math.abs(amount) : Math.abs(amount);
    addTransaction(text, signedAmount, category);


    setText("");
    setAmount("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter Description"
        value={text}
        onChange={(e) => setText(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <input
        type="number"
        placeholder="Enter Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
  <option>Food</option>
  <option>Travel</option>
  <option>Shopping</option>
  <option>Bills</option>
  <option>General</option>
</select>

      <select value={type} onChange={(e) => setType(e.target.value)} style={{ marginRight: "10px" }}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>
      <button type="submit">Add Transaction</button>
    </form>
  );
}

export default AddTransaction;

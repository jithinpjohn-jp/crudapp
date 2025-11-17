import React, { useEffect, useState } from "react";
import { Button, Card, Col, Form, Row } from "react-bootstrap";
import {
  addTransaction,
  deleteTransaction,
  getTransactions,
} from "./services/AllApi";
import { GiMoneyStack } from "react-icons/gi";

const TransactionPage = () => {
  const [transactions, setTransactions] = useState([]);
  const [type, setType] = useState("Expense");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getTransactions();
    if (res.status === 200) setTransactions(res.data.reverse());
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    const newTransac = {
      type,
      category,
      amount: Number(amount),
      date: new Date().toLocaleString(),
    };

    await addTransaction(newTransac);
    setAmount("");
    setCategory("");
    loadData();
  };

  const handleDelete = async (id) => {
    await deleteTransaction(id);
    loadData();
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">
        <GiMoneyStack /> Manage Transactions
      </h2>

      <Card className="p-3 mb-4 shadow-sm border-0">
        <h5 className="mb-3">Add Transaction</h5>

        <Form onSubmit={handleAdd}>
          <Row className="g-3">
            <Col md={4}>
              <Form.Select
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="Income">Income</option>
                <option value="Expense">Expense</option>
              </Form.Select>
            </Col>

            <Col md={4}>
              <Form.Control
                type="text"
                placeholder="Category "
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              />
            </Col>

            <Col md={4}>
              <Form.Control
                type="number"
                placeholder="Amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </Col>

            <Col md={12}>
              <Button type="submit" className="w-100">
                Add Transaction
              </Button>
            </Col>
          </Row>
        </Form>
      </Card>

      <Row className="g-4">
        {transactions.map((txn) => (
          <Col md={4} key={txn.id}>
            <Card
              className="shadow-sm border-0"
              style={{
                backgroundColor:
                  txn.type === "Income" ? "lightblue" : "lightcoral", // Light blue for income, light coral (pinkish) for expense
              }}
            >
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span
                    className="badge px-3 py-2"
                    style={{
                      backgroundColor: txn.type === "Income" ? "blue" : "red", // Badge color
                      color: "white",
                    }}
                  >
                    {txn.type}
                  </span>
                  <span
                    style={{
                      fontSize: "1.2rem",
                      fontWeight: "bold",
                      color: txn.type === "Income" ? "darkblue" : "darkred", // Text color based on type
                    }}
                  >
                    ₹{txn.amount}
                  </span>
                </div>

                <p className="mb-2 text-secondary">
                  Category: <span className="text-dark">{txn.category}</span>
                </p>

                <p className="mb-3 text-muted">{txn.date}</p>

                <Button
                  variant="outline-danger"
                  size="sm"
                  onClick={() => handleDelete(txn.id)}
                >
                  Delete
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default TransactionPage;

import React, { useEffect, useState } from "react";
import { Card, Row, Col } from "react-bootstrap";
import { getTransactions } from "./services/AllApi";
import { GrMoney } from "react-icons/gr";
import { GiReceiveMoney } from "react-icons/gi";
import { GiTakeMyMoney } from "react-icons/gi";

const Home = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const res = await getTransactions();
    if (res.status === 200) setTransactions(res.data);
  };

  const income = transactions
    .filter((t) => t.type === "Income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "Expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  return (
    <>
      <div className="container mt-4">
        <h2 className="mb-4 text-center">Expense Tracker Dashboard</h2>

        <Row className="g-4">
          <Col md={4}>
            <Card className="shadow-sm border-0 p-3">
              <Card.Title>
                <GrMoney /> Balance
              </Card.Title>
              <h3>₹ {balance}</h3>
            </Card>
          </Col>

          <Col md={4}>
            <Card
              className="shadow-sm border-0 p-3"
              style={{ background: "#e3fcec" }}
            >
              <Card.Title>
                <GiReceiveMoney /> Total Income
              </Card.Title>
              <h3 className="text-success">₹ {income}</h3>
            </Card>
          </Col>

          <Col md={4}>
            <Card
              className="shadow-sm border-0 p-3"
              style={{ background: "#fdeaea" }}
            >
              <Card.Title>
                <GiTakeMyMoney /> Total Expense
              </Card.Title>
              <h3 className="text-danger">₹ {expense}</h3>
            </Card>
          </Col>
        </Row>
      </div>
    </>
  );
};

export default Home;

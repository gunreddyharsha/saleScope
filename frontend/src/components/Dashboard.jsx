import React, { useState, useEffect } from "react";
import axios from "axios";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const Dashboard = () => {
  const [startDate, setStartDate] = useState(new Date("2024-01-01"));
  const [endDate, setEndDate] = useState(new Date("2025-12-31"));
  const [revenue, setRevenue] = useState(0);
  const [topProducts, setTopProducts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const start = startDate.toISOString().split("T")[0];
      const end = endDate.toISOString().split("T")[0];

      const rev = await axios.get(`http://localhost:5000/api/revenue?startDate=${start}&endDate=${end}`);
      setRevenue(rev.data.totalRevenue || 0);

      const tp = await axios.get(`http://localhost:5000/api/top-products?startDate=${start}&endDate=${end}`);
      setTopProducts(tp.data);
    };
    fetchData();
  }, [startDate, endDate]);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Sales Analytics Dashboard</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        <DatePicker selected={startDate} onChange={(date) => setStartDate(date)} />
        <DatePicker selected={endDate} onChange={(date) => setEndDate(date)} />
      </div>

      <h3>Total Revenue: ${revenue}</h3>

      <h3>Top Products</h3>
      <BarChart width={500} height={300} data={topProducts}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="totalSales" fill="#8884d8" />
      </BarChart>
    </div>
  );
};

export default Dashboard;

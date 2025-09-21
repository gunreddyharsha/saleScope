const db = require("./models");

const seed = () => {
  db.serialize(() => {
    // Clear old data
    db.run("DELETE FROM customers");
    db.run("DELETE FROM products");
    db.run("DELETE FROM sales");

    // Customers
    const customers = [
      ["John Doe", "North", "Individual"],
      ["Jane Smith", "South", "Business"],
      ["Acme Corp", "West", "Business"],
    ];
    customers.forEach(c => {
      db.run("INSERT INTO customers (name, region, type) VALUES (?, ?, ?)", c);
    });

    // Products
    const products = [
      ["Laptop", "Electronics", 1200],
      ["Phone", "Electronics", 800],
      ["Shoes", "Fashion", 100],
    ];
    products.forEach(p => {
      db.run("INSERT INTO products (name, category, price) VALUES (?, ?, ?)", p);
    });

    // Sales – spread across 2 years
    const sales = [
      [1, 1, 2, 2400, "2024-05-12"],
      [2, 2, 1, 800, "2024-11-22"],
      [3, 3, 5, 500, "2025-03-10"],
      [1, 2, 1, 800, "2025-07-05"],
    ];
    sales.forEach(s => {
      db.run(
        "INSERT INTO sales (customer_id, product_id, quantity, total_revenue, report_date) VALUES (?, ?, ?, ?, ?)",
        s
      );
    });
  });
};

seed();

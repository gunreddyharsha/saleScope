const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./sales.db");

module.exports = db;

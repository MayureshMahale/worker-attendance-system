const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "mayuresh@#1807",
  database: "worker_attendance"
});

db.connect(err => {
  if (err) console.log("DB ERROR:", err);
  else console.log("DB Connected ✅");
});

module.exports = db;
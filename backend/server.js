const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Server Running ✅");
});

/* LOGIN */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  db.query(
    "SELECT * FROM admin WHERE username=? AND password=?",
    [username, password],
    (err, result) => {
      if (err) return res.json({ success: false });
      res.json({ success: result.length > 0 });
    }
  );
});

/* ADD WORKER */
app.post("/add-worker", (req, res) => {
  const { name, phone, role } = req.body;

  if (!name || !phone || !role)
    return res.send("All fields required");

  db.query(
    "INSERT INTO workers (name, phone, role) VALUES (?, ?, ?)",
    [name, phone, role],
    (err) => {
      if (err) return res.send("Error");
      res.send("Worker Added");
    }
  );
});

/* GET WORKERS */
app.get("/workers", (req, res) => {
  db.query("SELECT * FROM workers", (err, result) => {
    if (err) return res.json([]);
    res.json(result);
  });
});

/* DELETE */
app.delete("/delete-worker/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM attendance WHERE worker_id=?", [id], () => {
    db.query("DELETE FROM workers WHERE worker_id=?", [id], (err) => {
      if (err) return res.send("Error deleting");
      res.send("Deleted");
    });
  });
});

/* ADD ATTENDANCE */
app.post("/attendance", (req, res) => {
  const { worker_id, date, status } = req.body;

  if (!worker_id || !date || !status)
    return res.send("All fields required");

  db.query(
    "INSERT INTO attendance (worker_id, date, status) VALUES (?, ?, ?)",
    [worker_id, date, status],
    (err) => {
      if (err) return res.send("Error");
      res.send("Marked");
    }
  );
});

/* GET ATTENDANCE (WITH FILTER) */
app.get("/attendance", (req, res) => {
  const { date, status } = req.query;

  let sql = `
    SELECT workers.name, attendance.date, attendance.status
    FROM attendance
    JOIN workers ON workers.worker_id = attendance.worker_id
    WHERE 1=1
  `;

  let params = [];

  if (date) {
    sql += " AND attendance.date=?";
    params.push(date);
  }

  if (status) {
    sql += " AND LOWER(attendance.status)=LOWER(?)";
    params.push(status);
  }

  db.query(sql, params, (err, result) => {
    if (err) return res.json([]);
    res.json(result);
  });
});

app.listen(3000, () => {
  console.log("🚀 http://localhost:3000");
});
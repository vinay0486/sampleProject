const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// ---------------------------------------
// CREATE Employee  (POST)
// ---------------------------------------
app.post("/api/createnew", (req, res) => {
  const { id, name, dept, city, salary } = req.body;
  console.log(req.body)

  const sql = "INSERT INTO employee (id, name, dept, city, salary) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [id, name, dept, city, salary], (err, result) => {
    if (err) return res.status(500).send(err);

    res.send({ message: "Employee Created", insertId: result.insertId });
  });
});

// ---------------------------------------
// READ All Employees  (GET)
// ---------------------------------------
app.get("/api/viewemployee", (req, res) => {
  const sql = "SELECT * FROM employee";
  db.query(sql, (err, rows) => {
    if (err) return res.status(500).send(err);
    res.send(rows);
  });
});

// ---------------------------------------
// UPDATE Employee  (PUT)
// ---------------------------------------
app.put("/api/updateemployee", (req, res) => {
  const { id, name, dept, city, salary } = req.body;

  const sql =
    "UPDATE employee SET name=?, dept=?, city=?, salary=? WHERE id=?";

  db.query(sql, [name, dept, city, salary, id], (err, result) => {
    if (err) return res.status(500).send(err);

    res.send({ message: "Employee Updated" });
  });
});

// ---------------------------------------
// DELETE Employee  (DELETE)
// ---------------------------------------
app.delete("/api/deleteemployee", (req, res) => {
  const { id } = req.body;

  const sql = "DELETE FROM employee WHERE id=?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).send(err);

    res.send({ message: "Employee Deleted" });
  });
});

// ---------------------------------------
// Start Server
// ---------------------------------------
app.listen(5000, () => {
  console.log("Server running on port 5000");
});

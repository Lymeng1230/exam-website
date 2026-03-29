const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));

const db = new sqlite3.Database("./database.db");

// Create table
db.run(`
CREATE TABLE IF NOT EXISTS results (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  student_id TEXT,
  name TEXT,
  gender TEXT,
  school TEXT,
  score INTEGER
)`);

// Sample 50 questions (auto generate)
let questions = [];
for (let i = 1; i <= 50; i++) {
  questions.push({
    question: "Question " + i,
    answers: ["A", "B", "C", "D"],
    correct: Math.floor(Math.random() * 4)
  });
}

// API
app.get("/questions", (req, res) => {
  res.json(questions);
});

app.post("/submit", (req, res) => {
  const { student_id, name, gender, school, score } = req.body;
  db.run(
    `INSERT INTO results (student_id, name, gender, school, score)
     VALUES (?, ?, ?, ?, ?)`,
    [student_id, name, gender, school, score]
  );
  res.json({ message: "Saved" });
});

app.get("/results", (req, res) => {
  db.all("SELECT * FROM results ORDER BY score DESC", (err, rows) => {
    res.json(rows);
  });
});

app.listen(3000, () => console.log("http://localhost:3000"));
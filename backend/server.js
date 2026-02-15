require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();

app.use(cors());
app.use(express.json());

// =========================
// DATABASE CONNECTION
// =========================
const db = mysql.createConnection({
  host: "127.0.0.1",
  user: "root",
  password: "",
  database: "accident_system"
});

db.connect(err => {
  if (err) console.error("DB ERROR:", err);
  else console.log("Database Connected");
});

// =========================
// AUTH MIDDLEWARE
// =========================
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  jwt.verify(token, "secretkey", (err, decoded) => {
    if (err) return res.status(403).json({ message: "Invalid token" });

    req.user = decoded;
    next();
  });
};

const verifyAdmin = (req, res, next) => {
  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Admin access required" });
  }
  next();
};

// =========================
// REGISTER USER
// =========================
app.post("/api/register", async (req, res) => {
  const { name, email, password, role } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  db.query(
    "INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)",
    [name, email, hashed, role],
    (err) => {
      if (err) return res.status(500).json({ message: "User already exists" });
      res.json({ message: "User created successfully" });
    }
  );
});

// =========================
// LOGIN
// =========================
app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email=?", [email], async (err, result) => {
    if (err) return res.status(500).json({ message: "Server error" });

    if (!result.length)
      return res.status(400).json({ message: "User not found" });

    const user = result[0];

    const match = await bcrypt.compare(password, user.password);

    if (!match)
      return res.status(400).json({ message: "Wrong password" });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      "secretkey",
      { expiresIn: "1d" }
    );

    res.json({ token });
  });
});

// =========================
// GET ACCIDENTS (Protected)
// =========================
app.get("/api/accidents", verifyToken, (req, res) => {
  db.query("SELECT * FROM accidents", (err, result) => {
    if (err)
      return res.status(500).json({ message: "Error fetching accidents" });

    res.json(result);
  });
});

// =========================
// UPDATE ACCIDENT STATUS (Protected)
// =========================
app.put("/api/accidents/:id", verifyToken, (req, res) => {
  const { status } = req.body;
  const { id } = req.params;

  db.query(
    "UPDATE accidents SET status=? WHERE id=?",
    [status, id],
    (err) => {
      if (err)
        return res.status(500).json({ message: "Update failed" });

      res.json({ message: "Status updated successfully" });
    }
  );
});

// =========================
// GET ALL USERS (Admin Only)
// =========================
app.get("/api/users", verifyToken, verifyAdmin, (req, res) => {
  db.query(
    "SELECT id,name,email,role,created_at FROM users",
    (err, result) => {
      if (err)
        return res.status(500).json({ message: "Error fetching users" });

      res.json(result);
    }
  );
});

// =========================
// DELETE USER (Admin Only)
// =========================
app.delete("/api/users/:id", verifyToken, verifyAdmin, (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM users WHERE id=?", [id], (err) => {
    if (err)
      return res.status(500).json({ message: "Delete failed" });

    res.json({ message: "User deleted successfully" });
  });
});

// =========================
// START SERVER
// =========================
app.listen(5000, () =>
  console.log("Backend running on port 5000")
);

const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
app.use(express.json());
app.use(cors());

// Conexión a MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root123", // si tu MySQL tiene contraseña, escríbela aquí
  database: "tutorias_db"
});

// Verificar conexión
db.connect((err) => {
  if (err) {
    console.log("Error de conexión:", err);
  } else {
    console.log("Conectado a MySQL");
  }
});

// ============================
// ENDPOINT 1: Obtener tutorías
// ============================
app.get("/api/tutorias", (req, res) => {
  db.query("SELECT * FROM tutorias", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ============================
// ENDPOINT 2: Crear tutoría
// ============================
app.post("/api/tutorias", (req, res) => {
  const { estudiante_id, tutor_id, fecha, estado } = req.body;

  const sql =
    "INSERT INTO tutorias (estudiante_id, tutor_id, fecha, estado) VALUES (?, ?, ?, ?)";

  db.query(sql, [estudiante_id, tutor_id, fecha, estado], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ mensaje: "Tutoría creada con éxito" });
  });
});

// ============================
// ENDPOINT 3: Obtener horarios
// ============================
app.get("/api/horarios", (req, res) => {
  db.query("SELECT * FROM horarios", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// Servidor iniciado
app.listen(3000, () => {
  console.log("Servidor ejecutándose en http://localhost:3000");
});

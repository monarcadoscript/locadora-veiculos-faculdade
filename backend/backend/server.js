const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/carros", async (req, res) => {

const carros = await pool.query(
"SELECT * FROM catalogo_carros"
);

res.json(carros.rows);

});

app.listen(3001, () => {
console.log("Servidor rodando na porta 3001");
});
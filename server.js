const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.post("/send", async (req, res) => {

  const data = req.body;

  await fetch(process.env.WEBHOOK, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      content:
`📡 NOVO ENVIO DWMA

Nome: ${data.nome}
Codinome: ${data.codinome}
Idade: ${data.idade}
Cidade: ${data.cidade}
Alma: ${data.tipoAlma}
Habilidades: ${data.habilidades}
Objetivo: ${data.objetivo}`
    })
  });

  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log("DWMA BACKEND ONLINE");
});
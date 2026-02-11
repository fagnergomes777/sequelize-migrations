import express from "express";
import dotenv from "dotenv"
dotenv.config()

import { clienteRouter } from "./src/cliente/route/cliente.route.js";

const app = express();

app.use(express.json());

app.use("/clientes", clienteRouter);

const PORT = process.env.PORT;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
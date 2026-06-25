const express = require("express");
const config = require("./config");
const morgan = require("morgan");

const marvel = require("./modulos/marvel/routes");
const error = require("./red/errors");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//MIDDLEWARES
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//CONFIGURACIÓN
app.set("port", config.app.port);

//RUTAS
app.use("/api/marvel", marvel);
app.use(error);

module.exports = app;

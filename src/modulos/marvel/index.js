const db = require("../../db/mysql");
const ctrl = require("./control");

module.exports = ctrl(db);

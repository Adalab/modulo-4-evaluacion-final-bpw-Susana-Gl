// TODA LA CONEXION DE DATOS SEPARADA DEL RESTO DEL PROYECTO
const mysql = require("mysql2");
const config = require("../config"); // Ajusta la ruta relativa si es necesario

const dbconfig = {
  host: config.mysql.host,
  user: config.mysql.user,
  password: config.mysql.password,
  database: config.mysql.database,
};

let connection;

function handleCon() {
  // CONEXION A MYSQL
  connection = mysql.createConnection(dbconfig);

  connection.connect((err) => {
    if (err) {
      console.log("[db err]", err);
      setTimeout(handleCon, 2000);
    } else {
      console.log("DB Connected!");
    }
  });

  connection.on("error", (err) => {
    console.log("[db err]", err);
    if (err.code === "PROTOCOL_CONNECTION_LOST") {
      handleCon();
    } else {
      throw err;
    }
  });
}

handleCon();

function alldata(tabla) {
  return new Promise((resolve, reject) => {
    connection.query(`SELECT * FROM ${tabla}`, (error, result) => {
      return error ? reject(error) : resolve(result);
    });
  });
}

function getcomics(tabla2) {
  return new Promise((resolve, reject) => {
    connection.query(`SELECT * FROM ${tabla2}`, (error, result) => {
      return error ? reject(error) : resolve(result);
    });
  });
}

function onedata(tabla, characterid) {
  return new Promise((resolve, reject) => {
    connection.query(
      `SELECT * FROM ${tabla} WHERE characterid = ${characterid}`,
      (error, result) => {
        return error ? reject(error) : resolve(result);
      },
    );
  });
}

function onedatacomic(tabla2, idcomic) {
  return new Promise((resolve, reject) => {
    connection.query(
      `SELECT * FROM ${tabla2} WHERE idcomic = ${idcomic}`,
      (error, result) => {
        return error ? reject(error) : resolve(result);
      },
    );
  });
}

function deletedata(tabla, alldata) {
  return new Promise((resolve, reject) => {
    connection.query(
      `DELETE FROM ${tabla} WHERE characterid = ?`,
      alldata.characterid,
      (error, result) => {
        return error ? reject(error) : resolve(result);
      },
    );
  });
}

function deletecomic(tabla2, getcomics) {
  return new Promise((resolve, reject) => {
    connection.query(
      `DELETE FROM ${tabla2} WHERE idcomic = ?`,
      getcomics.idcomic,
      (error, result) => {
        return error ? reject(error) : resolve(result);
      },
    );
  });
}

function addata(tabla, alldata) {
  if (alldata && alldata.characterid == 0) {
    return insert(tabla, alldata);
  } else {
    return update(tabla, alldata);
  }
}

function addcomic(tabla2, getcomics) {
  if (getcomics && getcomics.idcomic == 0) {
    return insert2(tabla2, getcomics);
  } else {
    return update2(tabla2, getcomics);
  }
}

function insert(tabla, alldata) {
  return new Promise((resolve, reject) => {
    connection.query(`INSERT INTO ${tabla} SET ?`, alldata, (error, result) => {
      return error ? reject(error) : resolve(result);
    });
  });
}

function insert2(tabla2, getcomics) {
  return new Promise((resolve, reject) => {
    connection.query(
      `INSERT INTO ${tabla2} SET ?`,
      getcomics,
      (error, result) => {
        return error ? reject(error) : resolve(result);
      },
    );
  });
}

function update(tabla, alldata) {
  return new Promise((resolve, reject) => {
    connection.query(
      `UPDATE ${tabla} SET ? WHERE characterid = ?`,
      [alldata, alldata.characterid],
      (error, result) => {
        return error ? reject(error) : resolve(result);
      },
    );
  });
}

function update2(tabla2, getcomics) {
  return new Promise((resolve, reject) => {
    connection.query(
      `UPDATE ${tabla2} SET ? WHERE idcomic = ?`,
      [getcomics, getcomics.idcomic],
      (error, result) => {
        return error ? reject(error) : resolve(result);
      },
    );
  });
}

module.exports = {
  alldata,
  getcomics,
  onedatacomic,
  onedata,
  addcomic,
  update,
  update2,
  insert2,
  insert,
  addata,
  deletedata,
  deletecomic,
};

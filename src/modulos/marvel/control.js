const db = require("../../db/mysql");

const tablaCharacters = "marvelcharacters";
const tablaComics = "marvelcomics";

// Función para los personajes
function alldata() {
  return db.alldata(tablaCharacters);
}

function onedata(characterid) {
  return db.onedata(tablaCharacters, characterid);
}

function deletedata(body) {
  return db.deletedata(tablaCharacters, body);
}

function addata(body) {
  return db.addata(tablaCharacters, body);
}

//Función para los cómics
function allcomics() {
  return db.allcomics(tablaComics);
}

function onedatacomic(idcomic) {
  return db.onedatacomic(tablaComics, idcomic);
}

function deletecomic(body) {
  return db.deletecomic(tablaComics, body);
}

function addcomic(body) {
  return db.addcomic(tablaComics, body);
}

module.exports = {
  alldata,
  allcomics,
  onedata,
  onedatacomic,
  deletedata,
  deletecomic,
  addata,
  addcomic,
};

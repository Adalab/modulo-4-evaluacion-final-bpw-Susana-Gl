const tablaCharacters = "marvelcharacters";
const tablaComics = "marvelcomics";

module.exports = function (dbInyected) {
  let db = dbInyected;

  if (!db) {
    db = require("../../db/mysql");
  }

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

  return {
    alldata,
    allcomics,
    onedata,
    onedatacomic,
    deletedata,
    deletecomic,
    addata,
    addcomic,
  };
};

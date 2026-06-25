const express = require("express");

const responses = require("../../red/response");
const control = require("./control");

const router = express.Router();

//RUTAS

router.get("/", alldata);

router.get("/comics", allcomics);

router.get("/:characterid", onedata);

router.get("/:idcomic", onedatacomic);

router.put("/", deletedata);

router.put("/comics", deletecomic);

router.post("/", addata);

router.post("/comics", addcomic);

// Ruta original: http://localhost:4000/api/marvel
async function alldata(req, res) {
  try {
    const items = await control.alldata();
    responses.success(req, res, items, 200);
  } catch (err) {
    responses.error(req, res, err, 500);
  }
}

// Ruta para cómics: http://localhost:4000/api/marvel/comics
async function allcomics(req, res, next) {
  try {
    const items = await control.allcomics();
    responses.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
}

async function onedata(req, res, next) {
  try {
    const items = await control.onedata(req.params.characterid);
    responses.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
}

async function onedatacomic(req, res, next) {
  try {
    const items = await control.onedata(req.params.idcomic);
    responses.success(req, res, items, 200);
  } catch (err) {
    next(err);
  }
}

async function deletedata(req, res, next) {
  try {
    const items = await control.deletedata(req.body);
    responses.success(req, res, "Personaje eliminado", 200);
  } catch (err) {
    next(err);
  }
}

async function deletecomic(req, res, next) {
  try {
    const items = await control.deletecomic(req.body);
    responses.success(req, res, "Cómic eliminado", 200);
  } catch (err) {
    next(err);
  }
}

async function addata(req, res, next) {
  try {
    const items = await control.addata(req.body);
    if (req.body.characterid === 0) {
      message = "Personaje agregado";
    } else {
      message = "Personaje actualizado";
    }
    responses.success(req, res, message, 201);
  } catch (err) {
    next(err);
  }
}

async function addcomic(req, res, next) {
  try {
    const items = await control.addcomic(req.body);
    if (req.body.idcomic === 0) {
      message = "Cómic agregado";
    } else {
      message = "Cómic actualizado";
    }
    responses.success(req, res, message, 201);
  } catch (err) {
    next(err);
  }
}

module.exports = router;

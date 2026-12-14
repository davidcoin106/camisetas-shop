var express = require('express');
var router = express.Router();
var datos = require('../data/jsonStoreSync');

// HU1: inicio con las camisetas en oferta
router.get('/', function (req, res, next) {
  const camisetas = datos.getAll().filter(camiseta => camiseta.oferta);
  res.render('index', { camisetas });
});

module.exports = router;
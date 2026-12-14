var express = require('express');
var router = express.Router();
var datos = require('../data/jsonStoreSync');

// HU1: inicio con las camisetas en oferta
router.get('/', function (req, res, next) {
  const camisetas = datos.getAll().filter(camiseta => camiseta.oferta);
  res.render('index', { camisetas });
});

// HU2 y HU3: camisetas de un estilo
router.get('/estilo/:estilo', function (req, res, next) {
  const estilo = req.params.estilo;
  const camisetas = datos.getByEstilo(estilo);
  // HU9: el estilo no existe
  if (camisetas.length === 0) {
    res.status(404);
    res.render('error', { message: 'El estilo "' + estilo + '" no existe' });
    return;
  }
  const colores = new Set(camisetas.map(camiseta => camiseta.color));
  res.render('estilo', { camisetas, estilo, colores });
});

// HU4: ficha de una camiseta
router.get('/camiseta/:id', function (req, res, next) {
  const camiseta = datos.getById(req.params.id);
  res.render('camiseta', { camiseta });
});

// HU8: página sobre nosotros
router.get('/sobre-nosotros', function (req, res, next) {
  res.render('sobre-nosotros');
});

module.exports = router;
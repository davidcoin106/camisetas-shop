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

// HU4 y HU9: ficha de una camiseta (error si no existe)
router.get('/camiseta/:id', function (req, res, next) {
  const camiseta = datos.getById(req.params.id);
  if (!camiseta) {
    res.status(404);
    res.render('error', { message: 'La camiseta que buscas no existe' });
    return;
  }
  res.render('camiseta', { camiseta });
});

// HU8: página sobre nosotros
router.get('/sobre-nosotros', function (req, res, next) {
  res.render('sobre-nosotros');
});

module.exports = router;
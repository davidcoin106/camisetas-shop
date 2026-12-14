var express = require('express');
var router = express.Router();
var datos = require('../data/jsonStoreSync');
var Auth = require('../middleware/auth');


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

// HU10: formulario de login
router.get('/login', function (req, res, next) {
  res.render('login');
});

// HU10 y HU11: comprobar usuario y contraseña
router.post('/login', function (req, res, next) {
  if (req.body.usuario === 'admin' && req.body.password === 'admin') {
    req.session.logged = true;
    res.redirect('/');
  } else {
    res.render('login', { errores: ['Credenciales incorrectas'] });
  }
});

// HU12: cerrar sesión
router.get('/logout', function (req, res, next) {
  req.session.destroy(function () {
    res.redirect('/');
  });
});

// HU13, HU14 y HU15: eliminar camiseta (solo admin) y volver al inicio
router.post('/camiseta/:id/borrar', Auth, function (req, res, next) {
  datos.remove(req.params.id);
  res.redirect('/');
});

module.exports = router;
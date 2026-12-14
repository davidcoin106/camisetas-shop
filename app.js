var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session');
var datos = require('./data/jsonStoreSync');

var indexRouter = require('./routes/index');

var app = express();

// Motor de vistas EJS
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Middlewares
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(session({
  secret: 'camisetas-secret',
  resave: false,
  saveUninitialized: false
}));
app.use(express.static(path.join(__dirname, 'public')));

// Variables disponibles en todas las vistas
app.use(function (req, res, next) {
  res.locals.session = req.session;
  res.locals.estilos = datos.getDistinct('estilo');
  res.locals.ruta = req.path;
  next();
});

app.use('/', indexRouter);

// Página no encontrada
app.use(function (req, res, next) {
  next(createError(404));
});

// Gestión de errores
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
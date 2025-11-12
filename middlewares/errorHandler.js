const e = require("express");
const { stack } = require("../routes/productsRouter");

function logErrors(err, req, res, next) {
  console.error(err.stack);
  next(err);
}

function errorHandler(err, req, res, next) {
  res.status(500).json({
    message: err.message,
    stack: err.stack
  });
}

module.exports = {logErrors, errorHandler};

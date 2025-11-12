const productsRouter = require('./productsRouter.js');
const usersRouter = require('./usersRouter.js');
const categoriesRouter = require('./categoriesRouter.js');
const brandsRouter = require('./brandsRouter.js');
const moviesRouter = require('./moviesRouter.js');

function routerApi(app) {
  app.use('/products', productsRouter);
  app.use('/users', usersRouter);
  app.use('/categories', categoriesRouter);
  app.use('/movies', moviesRouter);
  app.use('/brands', brandsRouter);
}

module.exports = routerApi;

const express = require('express');
const router = express.Router();

const productsServices = require('../services/productsServices.js');
const service = new productsServices();

/**
 * @swagger
 * /products:
 *  get:
 *    summary: Obtiene las listas de productos
 *    tags: [Products]
 *    responses:
 *      200:
 *        description: Listas de Productos
 *        content:
 *          application/json:
 *            schema:
 *              type: array
 *              items:
 *                type: object
 *                properties:
 *                  id:
 *                    type: string
 *                  name:
 *                    type: string
 *                  price:
 *                    type: number
 *                  image:
 *                    type: string
 *                  category:
 *                    type: string
 *                  brand:
 *                    type: string
 */
router.get('/', async (req, res) => {
  const products = await service.getAll();
  res.json(products);
});

/**
 * @swagger
 * /products/{id}:
 *   get:
 *     summary: Obtiene un producto por su ID
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del producto
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Producto encontrado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 productName:
 *                   type: string
 *                 price:
 *                   type: number
 *                 image:
 *                   type: string
 *                 category:
 *                   type: object
 *                 brand:
 *                   type: object
 *       404:
 *         description: Producto no encontrado
 */
router.get('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const product = await service.getById(id);

    if (product.status === 404) {
      return res.status(404).json({ message: product.message });
    }
    res.json(product);
  }
  catch (error) {
    next(error);
  }
});

/**
 * @swagger
 * /products/category/{categoryId}:
 *   get:
 *     summary: Obtiene productos por categoría
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: categoryId
 *         required: true
 *         description: ID de la categoría
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de productos de la categoría
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   productName:
 *                     type: string
 *                   price:
 *                     type: number
 *                   image:
 *                     type: string
 *                   category:
 *                     type: object
 *                   brand:
 *                     type: object
 *       400:
 *         description: Categoría no encontrada
 *       404:
 *         description: No hay productos en esta categoría
 */
router.get('/category/:categoryId', async (req, res) => {
  const { categoryId } = req.params;
  const products = await service.getByCategory(categoryId);

  if (products.status === 404) {
    return res.status(404).json({ message: products.message });
  }
  res.json(products);
});

/**
 * @swagger
 * /products/brand/{brandId}:
 *   get:
 *     summary: Obtiene productos por marca
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: brandId
 *         required: true
 *         description: ID de la marca
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Lista de productos de la marca
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   productName:
 *                     type: string
 *                   price:
 *                     type: number
 *                   image:
 *                     type: string
 *                   category:
 *                     type: object
 *                   brand:
 *                     type: object
 *       400:
 *         description: Marca no encontrada
 *       404:
 *         description: No hay productos en esta marca
 */
router.get('/brand/:brandId', async (req, res) => {
  const { brandId } = req.params;
  const products = await service.getByBrand(brandId);

  if (products.status === 404) {
    return res.status(404).json({ message: products.message });
  }
  res.json(products);
});


/**
 * @swagger
 * /products:
 *   post:
 *     summary: Crea un nuevo producto
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *                 example: "1"
 *               productName:
 *                 type: string
 *                 example: "Mouse inalámbrico"
 *               price:
 *                 type: number
 *                 example: 350
 *               image:
 *                 type: string
 *                 example: "http://placeimg.com/640/480"
 *               categoryId:
 *                 type: string
 *                 example: "..."
 *               brandId:
 *                 type: string
 *                 example: "..."
 *     responses:
 *       201:
 *         description: Producto creado correctamente
 *       400:
 *         description: Datos inválidos o faltantes
 */
router.post('/', async (req, res) => {
  const { id, productName, price, image, categoryId, brandId } = req.body;
  const newProduct = await service.create(id, productName, price, image, categoryId, brandId);
  if (newProduct.status === 400) {
    return res.status(400).json({ message: newProduct.message });
  }
  res.status(201).json({ message: 'Producto creado', data: newProduct });
});

/**
 * @swagger
 * /products/{id}:
 *   patch:
 *     summary: Actualiza un producto existente
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del producto a actualizar
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productName:
 *                 type: string
 *                 example: "Teclado"
 *               price:
 *                 type: number
 *                 example: 605
 *               image:
 *                 type: string
 *                 example: "http://placeimg.com/640/480"
 *               categoryId:
 *                 type: string
 *               brandId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Producto actualizado correctamente
 *       404:
 *         description: Producto no encontrado
 */
router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const { productName, price, image, categoryId, brandId } = req.body;
  const result = await service.update(id, { productName, price, image, categoryId, brandId });
  if (result.status === 404) {
    return res.status(404).json({ message: result.message });
  }
  if (result.status === 400) {
    return res.status(400).json({ message: result.message });
  }
  res.json({ message: 'Product updated', data: result });
});


/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Elimina un producto existente
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID del producto a eliminar
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Producto eliminado correctamente
 *       404:
 *         description: Producto no encontrado
 */
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const result = await service.delete(id);
  if (result.status === 404) {
    return res.status(404).json({ message: result.message });
  }
  res.json({ message: 'Product deleted', data: result });
});

module.exports = router;

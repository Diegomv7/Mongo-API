const express = require('express');
const router = express.Router();
const brandsServices = require('../services/brandsServices.js');
const service = new brandsServices();

/**
 * @swagger
 * /brands:
 *   get:
 *     summary: Obtener todas las marcas
 *     tags: [Brands]
 *     responses:
 *       200:
 *         description: Lista de marcas
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   brandName:
 *                     type: string
 *                   description:
 *                     type: string
 *                   active:
 *                     type: boolean
 */
router.get('/', async (req, res) => {
  const brands = await service.getAll();
  res.json(brands);
});

/**
 * @swagger
 * /brands/{id}:
 *   get:
 *     summary: Obtener una marca por ID
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la marca
 *     responses:
 *       200:
 *         description: Marca encontrada
*         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 brandName:
 *                   type: string
 *                 description:
 *                   type: string
 *                 active:
 *                   type: boolean
 *       404:
 *         description: Marca no encontrada
 */
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const brand = await service.getById(id);
  if (!brand) {
    return res.status(404).json({ message: 'Brand not found' });
  }
  res.json(brand);
});

/**
 * @swagger
 * /brands:
 *   post:
 *     summary: Crear una nueva marca
 *     tags: [Brands]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *               - brandName
 *               - description
 *             properties:
 *               id:
 *                 type: string
 *                 example: "1"
 *               brandName:
 *                 type: string
 *                 example: "Adidas"
 *               description:
 *                 type: string
 *                 example: "Marca de ropa"
 *               active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Marca creada exitosamente
 *       400:
 *         description: Datos faltantes o incorrectos
 */
router.post('/', async (req, res) => {
  const { id, brandName, description, active } = req.body;
  const newBrand = await service.create({ id, brandName, description, active });
  res.status(201).json(newBrand);
});

/**
 * @swagger
 * /brands/{id}:
 *   patch:
 *     summary: Actualizar una marca por ID
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la marca
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               brandName:
 *                 type: string
 *                 example: "Puma"
 *               description:
 *                 type: string
 *                 example: "Marca de artículos deportivos"
 *               active:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Marca actualizada
 *       404:
 *         description: Marca no encontrada
 */
router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const { brandName, description, active } = req.body;
  const updatedBrand = await service.update(id, { brandName, description, active });
  if (updatedBrand.status === 404) {
    return res.status(404).json({ message: updatedBrand.message });
  }
  res.json({ message: 'Brand updated', data: updatedBrand });
});

/**
 * @swagger
 * /brands/{id}:
 *   delete:
 *     summary: Eliminar una marca por ID
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la marca
 *     responses:
 *       200:
 *         description: Marca eliminada correctamente
 *       400:
 *         description: No se puede eliminar, hay productos asociados
 *       404:
 *         description: Marca no encontrada
 */
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const result = await service.delete(id);
  if (result.status === 404) {
    return res.status(404).json({ message: result.message });
  }
  if (result.status === 400) {
    return res.status(400).json({ message: result.message });
  }
  res.json(result);
});

module.exports = router;

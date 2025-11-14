const express = require('express');
const router = express.Router();
const categoriesServices = require('../services/categoriesServices');
const service = new categoriesServices();


/**
 * @swagger
 * /categories:
 *   get:
 *     summary: Obtiene todas las categorías
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Lista de categorías
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   categoryName:
 *                     type: string
 *                   description:
 *                     type: string
 *                   active:
 *                     type: boolean
 */
router.get('/', async (req, res) => {
    const categories = await service.getAll();
    res.json(categories);
});

/**
 * @swagger
 * /categories/{id}:
 *   get:
 *     summary: Obtiene una categoría por su ID
 *     tags: [Categories]
 *     parameters:
 *       - name: id
 *         in: path
 *         description: ID de la categoría
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Categoría encontrada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 categoryName:
 *                   type: string
 *                 description:
 *                   type: string
 *                 active:
 *                   type: boolean
 *       404:
 *         description: Categoría no encontrada
 */
router.get('/:id', async (req, res) => {
  const { id } = req.params;
  const category = await service.getById(id);
  if (!category) {
    return res.status(404).json({ message: 'Category not found' });
  }
  res.json(category);
});

/**
 * @swagger
 * /categories:
 *   post:
 *     summary: Crea una nueva categoría
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id
 *               - categoryName
 *               - description
 *             properties:
 *               id:
 *                 type: string
 *                 example: "1"
 *               categoryName:
 *                 type: string
 *                 example: "Salud"
 *               description:
 *                 type: string
 *                 example: "Productos para cuidado personal"
 *               active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Categoría creada exitosamente
 *       400:
 *         description: Faltan campos o datos inválidos
 */
router.post('/', async (req, res) => {
  const { id, categoryName, description, active } = req.body;
  const newCategory = await service.create({ id, categoryName, description, active });
  res.status(201).json(newCategory);
});

/**
 * @swagger
 * /categories/{id}:
 *   patch:
 *     summary: Actualiza una categoría existente
 *     tags: [Categories]
 *     parameters:
 *       - name: id
 *         in: path
 *         description: ID de la categoría a actualizar
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               categoryName:
 *                 type: string
 *               description:
 *                 type: string
 *               active:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Categoría actualizada
 *       404:
 *         description: Categoría no encontrada
 */
router.patch('/:id', async (req, res) => {
  const { id } = req.params;
  const { categoryName, description, active } = req.body;
  const updatedCategory = await service.update(id, { categoryName, description, active });
  if (!updatedCategory) {
    return res.status(404).json({ message: 'Category not found' });
  }
  res.json({ message: 'Category updated', data: updatedCategory });
});

/**
 * @swagger
 * /categories/{id}:
 *   delete:
 *     summary: Elimina una categoría existente
 *     tags: [Categories]
 *     parameters:
 *       - name: id
 *         in: path
 *         description: ID de la categoría a eliminar
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Categoría eliminada correctamente
 *       400:
 *         description: No se puede eliminar una categoría con productos asociados
 *       404:
 *         description: Categoría no encontrada
 */
router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  const result = await service.delete(id);
  if (result.status === 400) {
    return res.status(400).json({ message: result.message });
  }
  if (result.status === 404) {
    return res.status(404).json({ message: result.message });
  }
    res.json({ message: 'Category deleted successfully', data: result });
});

module.exports = router;

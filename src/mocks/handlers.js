// src/mocks/handlers.js
import { rest } from 'msw';
import { mockAPI } from './mockAPI';

export const handlers = [
  // Obtener todos los productos
  rest.get('/api/productos', async (req, res, ctx) => {
    try {
      const products = await mockAPI.getProducts();
      return res(ctx.json(products));
    } catch (error) {
      return res(
        ctx.status(500),
        ctx.json({ message: error.message })
      );
    }
  }),

  // Obtener producto por ID
  rest.get('/api/productos/:id', async (req, res, ctx) => {
    try {
      const product = await mockAPI.getProduct(req.params.id);
      return res(ctx.json(product));
    } catch (error) {
      return res(
        ctx.status(404),
        ctx.json({ message: error.message })
      );
    }
  }),

  // Crear producto
  rest.post('/api/productos', async (req, res, ctx) => {
    try {
      const product = await mockAPI.createProduct(req.body);
      return res(ctx.status(201), ctx.json(product));
    } catch (error) {
      return res(
        ctx.status(500),
        ctx.json({ message: error.message })
      );
    }
  }),

  // Actualizar producto
  rest.put('/api/productos/:id', async (req, res, ctx) => {
    try {
      const product = await mockAPI.updateProduct(req.params.id, req.body);
      return res(ctx.json(product));
    } catch (error) {
      return res(
        ctx.status(404),
        ctx.json({ message: error.message })
      );
    }
  }),

  // Eliminar producto
  rest.delete('/api/productos/:id', async (req, res, ctx) => {
    try {
      const result = await mockAPI.deleteProduct(req.params.id);
      return res(ctx.json(result));
    } catch (error) {
      return res(
        ctx.status(404),
        ctx.json({ message: error.message })
      );
    }
  }),

  // Actualizar stock
  rest.patch('/api/productos/:id/stock', async (req, res, ctx) => {
    try {
      const product = await mockAPI.updateStock(req.params.id, req.body);
      return res(ctx.json(product));
    } catch (error) {
      return res(
        ctx.status(404),
        ctx.json({ message: error.message })
      );
    }
  }),

  // Obtener productos por categoría
  rest.get('/api/productos/categoria/:category', async (req, res, ctx) => {
    try {
      const products = await mockAPI.getProductsByCategory(req.params.category);
      return res(ctx.json(products));
    } catch (error) {
      return res(
        ctx.status(500),
        ctx.json({ message: error.message })
      );
    }
  }),

  // Obtener productos con stock bajo
  rest.get('/api/productos/bajo-stock', async (req, res, ctx) => {
    try {
      const products = await mockAPI.getLowStockProducts();
      return res(ctx.json(products));
    } catch (error) {
      return res(
        ctx.status(500),
        ctx.json({ message: error.message })
      );
    }
  }),

  // Obtener categorías
  rest.get('/api/categorias', async (req, res, ctx) => {
    try {
      const categories = await mockAPI.getCategories();
      return res(ctx.json(categories));
    } catch (error) {
      return res(
        ctx.status(500),
        ctx.json({ message: error.message })
      );
    }
  }),

  // Obtener proveedores
  rest.get('/api/proveedores', async (req, res, ctx) => {
    try {
      const suppliers = await mockAPI.getSuppliers();
      return res(ctx.json(suppliers));
    } catch (error) {
      return res(
        ctx.status(500),
        ctx.json({ message: error.message })
      );
    }
  })
];
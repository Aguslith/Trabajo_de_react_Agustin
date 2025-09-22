/*import { mockAPI } from '../mocks/mockAPI';

const USE_MOCK = true;
const API_BASE_URL = 'http://localhost:3001/api';

export const productService = {
  // GET /api/productos
  async getProducts() {
    if (USE_MOCK) return mockAPI.getProducts();
    const response = await fetch(`${API_BASE_URL}/productos`);
    if (!response.ok) throw new Error('Error al obtener los productos');
    return response.json();
  },

  // GET /api/productos/:id
  async getProduct(id) {
    if (USE_MOCK) return mockAPI.getProduct(id);
    const response = await fetch(`${API_BASE_URL}/productos/${id}`);
    if (!response.ok) throw new Error('Error al obtener el producto');
    return response.json();
  },

  // POST /api/productos
  async createProduct(productData) {
    if (USE_MOCK) return mockAPI.createProduct(productData);
    const response = await fetch(`${API_BASE_URL}/productos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    });
    if (!response.ok) throw new Error('Error al crear el producto');
    return response.json();
  },

  // PUT /api/productos/:id
  async updateProduct(id, productData) {
    if (USE_MOCK) return mockAPI.updateProduct(id, productData);
    const response = await fetch(`${API_BASE_URL}/productos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData),
    });
    if (!response.ok) throw new Error('Error al actualizar el producto');
    return response.json();
  },

  // DELETE /api/productos/:id
  async deleteProduct(id) {
    if (USE_MOCK) return mockAPI.deleteProduct(id);
    const response = await fetch(`${API_BASE_URL}/productos/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Error al eliminar el producto');
    return response.json();
  },

  // PATCH /api/productos/:id/actualizar-stock
  async updateStock(id, stockData) {
    if (USE_MOCK) return mockAPI.updateStock(id, stockData);
    const response = await fetch(`${API_BASE_URL}/productos/${id}/actualizar-stock`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(stockData),
    });
    if (!response.ok) throw new Error('Error al actualizar el stock');
    return response.json();
  },

  // GET /api/productos/categoria/:categoria
  async getProductsByCategory(category) {
    if (USE_MOCK) return mockAPI.getProductsByCategory(category);
    const response = await fetch(`${API_BASE_URL}/productos/categoria/${category}`);
    if (!response.ok) throw new Error('Error al obtener productos por categoría');
    return response.json();
  },

  // GET /api/productos/bajo-stock/productos
  async getLowStockProducts() {
    if (USE_MOCK) return mockAPI.getLowStockProducts();
    const response = await fetch(`${API_BASE_URL}/productos/bajo-stock/productos`);
    if (!response.ok) throw new Error('Error al obtener productos con stock bajo');
    return response.json();
  }
};
*/
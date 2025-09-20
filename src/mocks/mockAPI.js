// src/mocks/mockAPI.js
import { mockProducts, mockCategories } from './mockData';

const simulateNetworkDelay = () => new Promise(resolve => 
  setTimeout(resolve, Math.random() * 500 + 100)
);

export const mockAPI = {
  // GET /api/productos
  async getProducts() {
    await simulateNetworkDelay();
    return [...mockProducts];
  },

  // GET /api/productos/:id
  async getProduct(id) {
    await simulateNetworkDelay();
    const product = mockProducts.find(p => p.id === parseInt(id));
    if (!product) throw new Error('Producto no encontrado');
    return { ...product };
  },

  // POST /api/productos
  async createProduct(productData) {
    await simulateNetworkDelay();
    const newProduct = {
      id: Math.max(...mockProducts.map(p => p.id)) + 1,
      ...productData,
      fechaCreacion: new Date().toISOString().split('T')[0]
    };
    mockProducts.push(newProduct);
    return newProduct;
  },

  // PUT /api/productos/:id
  async updateProduct(id, productData) {
    await simulateNetworkDelay();
    const index = mockProducts.findIndex(p => p.id === parseInt(id));
    if (index === -1) throw new Error('Producto no encontrado');
    mockProducts[index] = { ...mockProducts[index], ...productData };
    return mockProducts[index];
  },

  // DELETE /api/productos/:id
  async deleteProduct(id) {
    await simulateNetworkDelay();
    const index = mockProducts.findIndex(p => p.id === parseInt(id));
    if (index === -1) throw new Error('Producto no encontrado');
    mockProducts.splice(index, 1);
    return { message: 'Producto eliminado correctamente' };
  },

  // PATCH /api/productos/:id/actualizar-stock
  async updateStock(id, stockData) {
    await simulateNetworkDelay();
    const index = mockProducts.findIndex(p => p.id === parseInt(id));
    if (index === -1) throw new Error('Producto no encontrado');
    mockProducts[index].stock = stockData.cantidad;
    return mockProducts[index];
  },

  // GET /api/productos/categoria/:categoria
  async getProductsByCategory(category) {
    await simulateNetworkDelay();
    return mockProducts.filter(product => 
      product.categoria.toLowerCase() === category.toLowerCase()
    );
  },

  // GET /api/productos/bajo-stock/productos
  async getLowStockProducts() {
    await simulateNetworkDelay();
    return mockProducts.filter(product => product.stock < 10);
  },

  // GET /api/categorias (si existe)
  async getCategories() {
    await simulateNetworkDelay();
    return [...mockCategories];
  }
};
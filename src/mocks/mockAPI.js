// src/services/productService.mock.js

// Datos mock de productos
const mockProducts = [
  {
    id: 1,
    name: "Laptop Gaming",
    price: 999.99,
    category: "Electrónicos",
    description: "Laptop para gaming de alto rendimiento",
    inStock: true
  },
  {
    id: 2,
    name: "Smartphone",
    price: 599.99,
    category: "Electrónicos",
    description: "Teléfono inteligente de última generación",
    inStock: true
  },
  {
    id: 3,
    name: "Auriculares Inalámbricos",
    price: 149.99,
    category: "Audio",
    description: "Auriculares con cancelación de ruido",
    inStock: false
  }
];

// Simular delay de red
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const productService = {
  // Obtener todos los productos
  getAll: async () => {
    await delay(500); // Simular tiempo de respuesta
    return {
      success: true,
      data: mockProducts
    };
  },

  // Obtener producto por ID
  getById: async (id) => {
    await delay(300);
    const product = mockProducts.find(p => p.id === parseInt(id));
    
    if (product) {
      return {
        success: true,
        data: product
      };
    } else {
      return {
        success: false,
        error: "Producto no encontrado"
      };
    }
  },

  // Crear nuevo producto
  create: async (productData) => {
    await delay(400);
    const newProduct = {
      id: Math.max(...mockProducts.map(p => p.id)) + 1,
      ...productData
    };
    mockProducts.push(newProduct);
    
    return {
      success: true,
      data: newProduct
    };
  },

  // Actualizar producto
  update: async (id, productData) => {
    await delay(400);
    const index = mockProducts.findIndex(p => p.id === parseInt(id));
    
    if (index !== -1) {
      mockProducts[index] = { ...mockProducts[index], ...productData };
      return {
        success: true,
        data: mockProducts[index]
      };
    } else {
      return {
        success: false,
        error: "Producto no encontrado"
      };
    }
  },

  // Eliminar producto
  delete: async (id) => {
    await delay(300);
    const index = mockProducts.findIndex(p => p.id === parseInt(id));
    
    if (index !== -1) {
      mockProducts.splice(index, 1);
      return {
        success: true,
        message: "Producto eliminado correctamente"
      };
    } else {
      return {
        success: false,
        error: "Producto no encontrado"
      };
    }
  }
};
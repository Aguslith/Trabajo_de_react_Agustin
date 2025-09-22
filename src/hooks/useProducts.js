import { useState, useEffect } from 'react';

const mockProducts = [
  {
    id: 1,
    name: "Laptop Gaming",
    price: 999.99,
    category: "Electrónicos"
  },
  {
    id: 2,
    name: "Smartphone", 
    price: 599.99,
    category: "Electrónicos"
  },
  {
    id: 3,
    name: "Tablet",
    price: 299.99,
    category: "Electrónicos"
  }
];

// Simular llamadas API
const mockAPI = {
  getProducts: () => 
    new Promise((resolve) => 
      setTimeout(() => resolve(mockProducts), 500)
    ),
  
  getProduct: (id) =>
    new Promise((resolve, reject) =>
      setTimeout(() => {
        const product = mockProducts.find(p => p.id === id);
        if (product) {
          resolve(product);
        } else {
          reject(new Error("Producto no encontrado"));
        }
      }, 300)
    )
};

export const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar productos automáticamente al usar el hook
  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await mockAPI.getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchProductById = async (id) => {
    setLoading(true);
    setError(null);
    try {
      const product = await mockAPI.getProduct(id);
      return product;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const addProduct = async (productData) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 400));
      const newProduct = {
        id: Math.max(...products.map(p => p.id)) + 1,
        ...productData
      };
      setProducts(prev => [...prev, newProduct]);
      return newProduct;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return {
    products,
    loading,
    error,
    fetchProducts,
    fetchProductById,
    addProduct
  };
};
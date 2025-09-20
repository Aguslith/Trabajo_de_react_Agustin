import { useState, useEffect, useCallback } from 'react';
import { productService } from '../services/api';
import { useAppContext } from '../contexts/AppContext';

export const useProducts = () => {
  const { state, dispatch } = useAppContext();
  const [localLoading, setLocalLoading] = useState(false);

  const fetchProducts = useCallback(async () => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      setLocalLoading(true);
      const products = await productService.getProducts();
      dispatch({ type: 'SET_PRODUCTS', payload: products });
    } catch (error) {
      dispatch({ 
        type: 'SHOW_ALERT', 
        payload: { 
          message: error.message, 
          severity: 'error' 
        } 
      });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
      setLocalLoading(false);
    }
  }, [dispatch]);

  const createProduct = async (productData) => {
    try {
      setLocalLoading(true);
      const newProduct = await productService.createProduct(productData);
      dispatch({ type: 'ADD_PRODUCT', payload: newProduct });
      dispatch({ 
        type: 'SHOW_ALERT', 
        payload: { 
          message: 'Producto creado exitosamente', 
          severity: 'success' 
        } 
      });
      return newProduct;
    } catch (error) {
      dispatch({ 
        type: 'SHOW_ALERT', 
        payload: { 
          message: error.message, 
          severity: 'error' 
        } 
      });
      throw error;
    } finally {
      setLocalLoading(false);
    }
  };

  const updateProduct = async (id, productData) => {
    try {
      setLocalLoading(true);
      const updatedProduct = await productService.updateProduct(id, productData);
      dispatch({ type: 'UPDATE_PRODUCT', payload: updatedProduct });
      dispatch({ 
        type: 'SHOW_ALERT', 
        payload: { 
          message: 'Producto actualizado exitosamente', 
          severity: 'success' 
        } 
      });
      return updatedProduct;
    } catch (error) {
      dispatch({ 
        type: 'SHOW_ALERT', 
        payload: { 
          message: error.message, 
          severity: 'error' 
        } 
      });
      throw error;
    } finally {
      setLocalLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    try {
      setLocalLoading(true);
      await productService.deleteProduct(id);
      dispatch({ type: 'DELETE_PRODUCT', payload: id });
      dispatch({ 
        type: 'SHOW_ALERT', 
        payload: { 
          message: 'Producto eliminado exitosamente', 
          severity: 'success' 
        } 
      });
    } catch (error) {
      dispatch({ 
        type: 'SHOW_ALERT', 
        payload: { 
          message: error.message, 
          severity: 'error' 
        } 
      });
      throw error;
    } finally {
      setLocalLoading(false);
    }
  };

  const updateStock = async (id, stockData) => {
    try {
      setLocalLoading(true);
      const updatedProduct = await productService.updateStock(id, stockData);
      dispatch({ type: 'UPDATE_PRODUCT', payload: updatedProduct });
      dispatch({ 
        type: 'SHOW_ALERT', 
        payload: { 
          message: 'Stock actualizado exitosamente', 
          severity: 'success' 
        } 
      });
      return updatedProduct;
    } catch (error) {
      dispatch({ 
        type: 'SHOW_ALERT', 
        payload: { 
          message: error.message, 
          severity: 'error' 
        } 
      });
      throw error;
    } finally {
      setLocalLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Define getProductsByCategory function
  const getProductsByCategory = useCallback((category) => {
    if (!state.products) return [];
    return state.products.filter(product => product.category === category);
  }, [state.products]);

const getLowStockProducts = async () => {
  return await productService.getLowStockProducts();
};

  return {
    products: state.products,
    loading: state.loading || localLoading,
    error: state.error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
    updateStock,
    getProductsByCategory,
    getLowStockProducts,
  };
};
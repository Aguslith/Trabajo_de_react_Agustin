import { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Chip,
  Grid,
  Card,
  CardContent,
  CardActions
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Inventory as InventoryIcon
} from '@mui/icons-material';
import { useProducts } from '../../hooks/useProducts';
import ProductForm from '../../components/ProductForm/ProductForm';
import './Products.css';

const Products = () => {
  const { products, loading, deleteProduct, updateStock } = useProducts();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [openForm, setOpenForm] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);

  const handleEdit = (product) => {
    setSelectedProduct(product);
    setOpenForm(true);
  };

  const handleDelete = (product) => {
    setSelectedProduct(product);
    setOpenDeleteDialog(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteProduct(selectedProduct.id);
      setOpenDeleteDialog(false);
      setSelectedProduct(null);
    } catch (error) {
      console.error('Error deleting product:', error);
    }
  };

  const handleFormClose = () => {
    setOpenForm(false);
    setSelectedProduct(null);
  };

  const handleCreate = () => {
    setSelectedProduct(null);
    setOpenForm(true);
  };

  const getStockStatus = (stock) => {
    if (stock === 0) return { label: 'Sin Stock', color: 'error' };
    if (stock < 5) return { label: 'Stock Muy Bajo', color: 'error' };
    if (stock < 10) return { label: 'Stock Bajo', color: 'warning' };
    return { label: 'En Stock', color: 'success' };
  };

  if (loading) {
    return (
      <Container>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
          <Typography>Cargando productos...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" component="h1">
          <InventoryIcon sx={{ mr: 2, verticalAlign: 'bottom' }} />
          Gestión de Productos
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleCreate}
          sx={{ borderRadius: 2 }}
        >
          Nuevo Producto
        </Button>
      </Box>

      {products.length === 0 ? (
        <Box textAlign="center" py={8}>
          <InventoryIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No hay productos registrados
          </Typography>
          <Typography variant="body2" color="text.secondary" component="p">
            Comienza agregando tu primer producto al inventario
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleCreate}
            sx={{ borderRadius: 2 }}
          >
            Crear Primer Producto
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {products.map((product) => {
            const status = getStockStatus(product.stock);
            
            return (
              <Grid item xs={12} sm={6} md={4} key={product.id}>
                <Card 
                  sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    transition: 'transform 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 3
                    }
                  }}
                >
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" component="h2" gutterBottom noWrap>
                      {product.nombre}
                    </Typography>
                    
                    <Chip
                      label={product.categoria}
                      size="small"
                      color="primary"
                      variant="outlined"
                      sx={{ mb: 2 }}
                    />
                    
                    <Typography 
                      variant="body2" 
                      color="text.secondary" 
                      component="p"
                      sx={{
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden'
                      }}
                    >
                      {product.descripcion || 'Sin descripción'}
                    </Typography>
                    
                    <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                      <Typography variant="body2" color="text.secondary">
                        Precio:
                      </Typography>
                      <Typography variant="body1" fontWeight="bold">
                        ${product.precio?.toLocaleString()}
                      </Typography>
                    </Box>
                    
                    <Box display="flex" justifyContent="space-between" alignItems="center">
                      <Typography variant="body2" color="text.secondary">
                        Stock:
                      </Typography>
                      <Chip
                        label={`${product.stock} unidades`}
                        color={status.color}
                        size="small"
                      />
                    </Box>
                  </CardContent>
                  
                  <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 2 }}>
                    <Box>
                      <IconButton
                        size="small"
                        onClick={() => handleEdit(product)}
                        color="primary"
                        title="Editar producto"
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() => handleDelete(product)}
                        color="error"
                        title="Eliminar producto"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                    
                    <Button
                      size="small"
                      onClick={() => updateStock(product.id, { cantidad: product.stock + 1 })}
                      variant="outlined"
                    >
                      + Stock
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      )}

      {/* Dialog para formulario de producto */}
      <Dialog 
        open={openForm} 
        onClose={handleFormClose} 
        maxWidth="md" 
        fullWidth
      >
        <DialogTitle>
          {selectedProduct ? 'Editar Producto' : 'Nuevo Producto'}
        </DialogTitle>
        <DialogContent>
          <ProductForm
            product={selectedProduct}
            onSave={handleFormClose}
            onCancel={handleFormClose}
          />
        </DialogContent>
      </Dialog>

      {/* Dialog de confirmación para eliminar */}
      <Dialog 
        open={openDeleteDialog} 
        onClose={() => setOpenDeleteDialog(false)}
      >
        <DialogTitle>Confirmar Eliminación</DialogTitle>
        <DialogContent>
          <Typography>
            ¿Estás seguro de que quieres eliminar el producto "{selectedProduct?.nombre}"?
            Esta acción no se puede deshacer.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDeleteDialog(false)}>Cancelar</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Eliminar
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default Products;
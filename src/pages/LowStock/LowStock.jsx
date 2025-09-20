import { useState, useMemo } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  TextField,
  InputAdornment,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';
import {
  Search as SearchIcon,
  Warning as WarningIcon,
  Add as AddIcon,
  Inventory as InventoryIcon,
  PriorityHigh as PriorityHighIcon,
  LocalShipping as LocalShippingIcon
} from '@mui/icons-material';
import { useProducts } from '../../hooks/useProducts';
import { useAppContext } from '../../contexts/AppContext';
import './LowStock.css';

const LowStock = () => {
  const { products, loading, updateStock } = useProducts();
  const { dispatch } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [stockToAdd, setStockToAdd] = useState('');
  const [openDialog, setOpenDialog] = useState(false);

  // Filtrar productos con stock bajo (menos de 10 unidades)
  const lowStockProducts = useMemo(() => {
    return products.filter(product => 
      product.stock < 10 && 
      product.nombre.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  // Productos críticos (menos de 5 unidades)
  const criticalStockProducts = useMemo(() => {
    return lowStockProducts.filter(product => product.stock < 5);
  }, [lowStockProducts]);

  // Productos con stock moderadamente bajo (5-9 unidades)
  const moderateStockProducts = useMemo(() => {
    return lowStockProducts.filter(product => product.stock >= 5 && product.stock < 10);
  }, [lowStockProducts]);

  // Estadísticas
  const stats = useMemo(() => {
    const totalValue = lowStockProducts.reduce((sum, product) => 
      sum + (product.precio * product.stock), 0
    );
    
    const totalRequiredInvestment = lowStockProducts.reduce((sum, product) => 
      sum + (product.precio * (10 - product.stock)), 0
    );

    return {
      totalProducts: lowStockProducts.length,
      criticalProducts: criticalStockProducts.length,
      totalValue,
      totalRequiredInvestment
    };
  }, [lowStockProducts, criticalStockProducts]);

  const handleUpdateStock = async (product, amount) => {
    try {
      await updateStock(product.id, { cantidad: amount });
      dispatch({
        type: 'SHOW_ALERT',
        payload: {
          message: `Stock de ${product.nombre} actualizado a ${amount} unidades`,
          severity: 'success'
        }
      });
    } catch (error) {
      dispatch({
        type: 'SHOW_ALERT',
        payload: {
          message: `Error al actualizar stock: ${error.message}`,
          severity: 'error'
        }
      });
    }
  };

  const handleQuickAdd = (product, amount) => {
    handleUpdateStock(product, product.stock + amount);
  };

  const handleCustomAdd = () => {
    if (selectedProduct && stockToAdd) {
      const newStock = selectedProduct.stock + parseInt(stockToAdd);
      handleUpdateStock(selectedProduct, newStock);
      setOpenDialog(false);
      setStockToAdd('');
      setSelectedProduct(null);
    }
  };

  const getStockLevel = (stock) => {
    if (stock === 0) return { level: 'out-of-stock', label: 'Sin Stock', color: 'error' };
    if (stock < 3) return { level: 'critical', label: 'Crítico', color: 'error' };
    if (stock < 5) return { level: 'very-low', label: 'Muy Bajo', color: 'warning' };
    return { level: 'low', label: 'Bajo', color: 'warning' };
  };

  const StockProgressBar = ({ stock }) => {
    const percentage = (stock / 10) * 100;
    const stockLevel = getStockLevel(stock);
    
    return (
      <Box sx={{ width: '100%', mr: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box sx={{ minWidth: 35 }}>
            <Typography variant="body2" color="text.secondary">
              {stock}/10
            </Typography>
          </Box>
          <Box sx={{ flexGrow: 1 }}>
            <LinearProgress 
              variant="determinate" 
              value={percentage} 
              color={stockLevel.color}
              sx={{ 
                height: 8, 
                borderRadius: 4,
                backgroundColor: '#e0e0e0'
              }}
            />
          </Box>
        </Box>
      </Box>
    );
  };

  if (loading) {
    return (
      <Container>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
          <Typography>Cargando productos con stock bajo...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Box display="flex" alignItems="center">
          <WarningIcon sx={{ mr: 2, fontSize: 40, color: 'warning.main' }} />
          <Box>
            <Typography variant="h4" component="h1">
              Control de Stock Bajo
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Productos que necesitan atención inmediata
            </Typography>
          </Box>
        </Box>
        <TextField
          placeholder="Buscar productos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }
          }}
          sx={{ width: 300 }}
        />
      </Box>

      {/* Alertas y estadísticas */}
      {criticalStockProducts.length > 0 && (
        <Alert 
          severity="error" 
          icon={<PriorityHighIcon />}
          sx={{ mb: 3 }}
        >
          <Typography variant="h6">
            ¡Atención! {criticalStockProducts.length} producto(s) con stock crítico
          </Typography>
          <Typography variant="body2">
            Estos productos tienen menos de 5 unidades y requieren acción inmediata
          </Typography>
        </Alert>
      )}

      {/* Estadísticas */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a52 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <WarningIcon sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">{stats.criticalProducts}</Typography>
                  <Typography variant="body2">Productos Críticos</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #ffa726 0%, #ff9800 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <InventoryIcon sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">{stats.totalProducts}</Typography>
                  <Typography variant="body2">Total con Stock Bajo</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #66bb6a 0%, #4caf50 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <LocalShippingIcon sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">${stats.totalRequiredInvestment.toLocaleString()}</Typography>
                  <Typography variant="body2">Inversión Requerida</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: 'linear-gradient(135deg, #42a5f5 0%, #1976d2 100%)', color: 'white' }}>
            <CardContent>
              <Box display="flex" alignItems="center">
                <InventoryIcon sx={{ fontSize: 40, mr: 2 }} />
                <Box>
                  <Typography variant="h4">${stats.totalValue.toLocaleString()}</Typography>
                  <Typography variant="body2">Valor Total en Stock</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tabla de productos con stock bajo */}
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell>Producto</TableCell>
                <TableCell>Categoría</TableCell>
                <TableCell>Stock Actual</TableCell>
                <TableCell>Nivel</TableCell>
                <TableCell>Precio Unitario</TableCell>
                <TableCell>Valor en Stock</TableCell>
                <TableCell>Acciones Rápidas</TableCell>
                <TableCell>Agregar Stock</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {lowStockProducts.map(product => {
                const stockLevel = getStockLevel(product.stock);
                const valueInStock = product.precio * product.stock;

                return (
                  <TableRow
                    key={product.id}
                    sx={{
                      backgroundColor: stockLevel.level === 'critical' ? '#ffebee' :
                        stockLevel.level === 'very-low' ? '#fff3e0' : 'inherit'
                    }}
                  >
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <InventoryIcon sx={{ mr: 1, color: 'action.active' }} />
                        <Typography fontWeight="medium">{product.nombre}</Typography>
                      </Box>
                      {product.descripcion && (
                        <Typography variant="body2" color="text.secondary" noWrap>
                          {product.descripcion}
                        </Typography>
                      )}
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={product.categoria}
                        size="small"
                        variant="outlined"
                      />
                    </TableCell>

                    <TableCell>
                      <StockProgressBar stock={product.stock} />
                    </TableCell>

                    <TableCell>
                      <Chip
                        label={stockLevel.label}
                        color={stockLevel.color}
                        size="small"
                      />
                    </TableCell>

                    <TableCell>
                      <Typography fontWeight="medium">
                        ${product.precio.toLocaleString()}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Typography
                        color={valueInStock > 0 ? 'text.primary' : 'text.secondary'}
                        fontWeight="medium"
                      >
                        ${valueInStock.toLocaleString()}
                      </Typography>
                    </TableCell>

                    <TableCell>
                      <Box display="flex" gap={1}>
                        <IconButton
                          size="small"
                          onClick={() => handleQuickAdd(product, 1)}
                          color="success"
                          title="Agregar 1 unidad"
                        >
                          <AddIcon />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleQuickAdd(product, 5)}
                          color="primary"
                          title="Agregar 5 unidades"
                        >
                          +5
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleQuickAdd(product, 10)}
                          color="secondary"
                          title="Agregar 10 unidades"
                        >
                          +10
                        </IconButton>
                      </Box>
                    </TableCell>

                    <TableCell>
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => {
                          setSelectedProduct(product);
                          setOpenDialog(true);
                        }}
                      >
                        Personalizar
                      </Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
        {lowStockProducts.length === 0 && (
          <Box textAlign="center" py={8}>
            <InventoryIcon sx={{ fontSize: 64, color: 'success.main', mb: 2 }} />
            <Typography variant="h6" color="success.main" gutterBottom>
              ¡Excelente! No hay productos con stock bajo
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Todos tus productos tienen stock suficiente (10 unidades o más)
            </Typography>
          </Box>
        )}
      </Paper>

      {/* Dialog para agregar stock personalizado */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>
          Agregar Stock a {selectedProduct?.nombre}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 1 }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Stock actual: <strong>{selectedProduct?.stock} unidades</strong>
            </Typography>
            <TextField
              autoFocus
              margin="dense"
              label="Cantidad a agregar"
              type="number"
              fullWidth
              variant="outlined"
              value={stockToAdd}
              onChange={(e) => setStockToAdd(e.target.value)}
              slotProps={{
                input: { min: 1 }
              }}
            />
            {stockToAdd && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                Nuevo stock: {selectedProduct?.stock + parseInt(stockToAdd || 0)} unidades
              </Typography>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancelar</Button>
          <Button 
            onClick={handleCustomAdd} 
            variant="contained"
            disabled={!stockToAdd || parseInt(stockToAdd) <= 0}
          >
            Agregar Stock
          </Button>
        </DialogActions>
      </Dialog>

      {/* Resumen de acciones recomendadas */}
      {lowStockProducts.length > 0 && (
        <Paper sx={{ mt: 4, p: 3 }}>
          <Typography variant="h6" gutterBottom>
            📋 Plan de Acción Recomendado
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" color="error.main" gutterBottom>
                Productos Críticos (menos de 5 unidades):
              </Typography>
              <ul>
                {criticalStockProducts.slice(0, 5).map(product => (
                  <li key={product.id}>
                    <Typography variant="body2">
                      <strong>{product.nombre}</strong> - {product.stock} unidades restantes
                    </Typography>
                  </li>
                ))}
              </ul>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle2" color="warning.main" gutterBottom>
                Productos con Stock Bajo (5-9 unidades):
              </Typography>
              <ul>
                {moderateStockProducts.slice(0, 5).map(product => (
                  <li key={product.id}>
                    <Typography variant="body2">
                      <strong>{product.nombre}</strong> - {product.stock} unidades restantes
                    </Typography>
                  </li>
                ))}
              </ul>
            </Grid>
          </Grid>
        </Paper>
      )}
    </Container>
  );
};

export default LowStock;
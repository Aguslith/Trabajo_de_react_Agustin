import React, { useState, useMemo } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  Chip,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Category as CategoryIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Inventory as InventoryIcon
} from '@mui/icons-material';
import { useProducts } from '../../hooks/useProducts';
import { useAppContext } from '../../contexts/AppContext';
import './Categories.css';

const Categories = () => {
  const { products, loading } = useProducts();
  const { dispatch } = useAppContext();
  // Eliminado selectedCategory y setSelectedCategory porque no se usan
  const [productsByCategory, setProductsByCategory] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [editCategory, setEditCategory] = useState({ oldName: '', newName: '' });
  const [expandedCategory, setExpandedCategory] = useState('');

  // Obtener todas las categorías únicas
  const categories = useMemo(() => {
    const allCategories = products.map(product => product.categoria);
    return [...new Set(allCategories)].filter(Boolean).sort();
  }, [products]);

  // Obtener productos por categoría
  const getProductsByCategory = async (category) => {
    try {
      const response = await fetch(`http://localhost:3001/api/productos/categoria/${category}`);
      if (!response.ok) {
        throw new Error('Error al obtener productos por categoría');
      }
      const data = await response.json();
      setProductsByCategory(data);
    } catch (error) {
      dispatch({
        type: 'SHOW_ALERT',
        payload: {
          message: error.message,
          severity: 'error'
        }
      });
    }
  };

  // Agregar nueva categoría
  const handleAddCategory = () => {
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      setOpenDialog(false);
      setNewCategory('');
      // Aquí podrías hacer una llamada a la API para agregar la categoría
      dispatch({
        type: 'SHOW_ALERT',
        payload: {
          message: `Categoría "${newCategory}" agregada`,
          severity: 'success'
        }
      });
    }
  };

  // Editar categoría
  const handleEditCategory = () => {
    if (editCategory.newName.trim() && editCategory.oldName !== editCategory.newName.trim()) {
      // Aquí podrías hacer una llamada a la API para actualizar los productos
      dispatch({
        type: 'SHOW_ALERT',
        payload: {
          message: `Categoría "${editCategory.oldName}" renombrada a "${editCategory.newName}"`,
          severity: 'success'
        }
      });
      setEditCategory({ oldName: '', newName: '' });
    }
  };

  // Eliminar categoría
  const handleDeleteCategory = (category) => {
    // Aquí podrías hacer una llamada a la API para eliminar o actualizar productos
    dispatch({
      type: 'SHOW_ALERT',
      payload: {
        message: `Categoría "${category}" eliminada`,
        severity: 'info'
      }
    });
  };

  // Contar productos por categoría
  const getProductCountByCategory = (category) => {
    return products.filter(product => product.categoria === category).length;
  };

  // Obtener valor total por categoría
  const getTotalValueByCategory = (category) => {
    const categoryProducts = products.filter(product => product.categoria === category);
    return categoryProducts.reduce((total, product) => {
      return total + (product.precio * product.stock);
    }, 0);
  };

  // Manejar expansión de acordeón
  const handleAccordionChange = (category) => (event, isExpanded) => {
    setExpandedCategory(isExpanded ? category : '');
    if (isExpanded) {
      getProductsByCategory(category);
    }
  };

  if (loading) {
    return (
      <Container>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
          <Typography>Cargando categorías...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={4}>
        <Typography variant="h4" component="h1">
          <CategoryIcon sx={{ mr: 2, verticalAlign: 'bottom' }} />
          Gestión de Categorías
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenDialog(true)}
          sx={{ borderRadius: 2 }}
        >
          Nueva Categoría
        </Button>
      </Box>

      {categories.length === 0 ? (
        <Box textAlign="center" py={8}>
          <CategoryIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary" gutterBottom>
            No hay categorías registradas
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            Comienza agregando tu primera categoría
          </Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setOpenDialog(true)}
            sx={{ borderRadius: 2 }}
          >
            Crear Primera Categoría
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {categories.map((category) => (
            <Grid item xs={12} key={category}>
              <Accordion
                expanded={expandedCategory === category}
                onChange={handleAccordionChange(category)}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                    <CategoryIcon sx={{ mr: 2, color: 'primary.main' }} />
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6">{category}</Typography>
                      <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                        <Chip
                          label={`${getProductCountByCategory(category)} productos`}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                        <Chip
                          label={`Valor: $${getTotalValueByCategory(category).toLocaleString()}`}
                          size="small"
                          color="secondary"
                          variant="outlined"
                        />
                      </Box>
                    </Box>
                  </Box>
                </AccordionSummary>
                <AccordionDetails>
                  <Box sx={{ mb: 2 }}>
                    <Button
                      size="small"
                      startIcon={<EditIcon />}
                      onClick={() => setEditCategory({ oldName: category, newName: category })}
                      sx={{ mr: 1 }}
                    >
                      Editar
                    </Button>
                    <Button
                      size="small"
                      startIcon={<DeleteIcon />}
                      onClick={() => handleDeleteCategory(category)}
                      color="error"
                    >
                      Eliminar
                    </Button>
                  </Box>

                  {productsByCategory.length > 0 ? (
                    <List dense>
                      {productsByCategory.map((product) => (
                        <ListItem key={product.id}>
                          <InventoryIcon sx={{ mr: 2, fontSize: 20, color: 'action.active' }} />
                          <ListItemText
                            primary={product.nombre}
                            secondary={`Stock: ${product.stock} | Precio: $${product.precio}`}
                          />
                          <ListItemSecondaryAction>
                            <Chip
                              label={product.stock < 5 ? 'Stock Bajo' : 'Disponible'}
                              color={product.stock < 5 ? 'error' : 'success'}
                              size="small"
                            />
                          </ListItemSecondaryAction>
                        </ListItem>
                      ))}
                    </List>
                  ) : (
                    <Typography variant="body2" color="text.secondary">
                      Cargando productos...
                    </Typography>
                  )}
                </AccordionDetails>
              </Accordion>
            </Grid>
          ))}
        </Grid>
      )}

      {/* Dialog para agregar nueva categoría */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Agregar Nueva Categoría</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Nombre de la categoría"
            fullWidth
            variant="outlined"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddCategory()}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancelar</Button>
          <Button 
            onClick={handleAddCategory} 
            variant="contained"
            disabled={!newCategory.trim() || categories.includes(newCategory.trim())}
          >
            Agregar
          </Button>
        </DialogActions>
      </Dialog>

      {/* Dialog para editar categoría */}
      <Dialog 
        open={Boolean(editCategory.oldName)} 
        onClose={() => setEditCategory({ oldName: '', newName: '' })}
      >
        <DialogTitle>Editar Categoría</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Nuevo nombre de categoría"
            fullWidth
            variant="outlined"
            value={editCategory.newName}
            onChange={(e) => setEditCategory(prev => ({ ...prev, newName: e.target.value }))}
            onKeyPress={(e) => e.key === 'Enter' && handleEditCategory()}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditCategory({ oldName: '', newName: '' })}>
            Cancelar
          </Button>
          <Button 
            onClick={handleEditCategory} 
            variant="contained"
            disabled={!editCategory.newName.trim() || editCategory.oldName === editCategory.newName.trim()}
          >
            Guardar
          </Button>
        </DialogActions>
      </Dialog>

      {/* Estadísticas generales */}
      {categories.length > 0 && (
        <Box sx={{ mt: 4, p: 3, bgcolor: 'background.default', borderRadius: 2 }}>
          <Typography variant="h6" gutterBottom>
            Estadísticas de Categorías
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" color="primary">
                    {categories.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Categorías Totales
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" color="secondary">
                    {products.length}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Productos Totales
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" color="success.main">
                    {Math.max(...categories.map(c => getProductCountByCategory(c)))}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Máx. Productos por Categoría
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Card>
                <CardContent sx={{ textAlign: 'center' }}>
                  <Typography variant="h4" color="info.main">
                    {categories.length ? (products.length / categories.length).toFixed(1) : 0}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Promedio Productos/Categoría
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>
      )}
    </Container>
  );
};

export default Categories;
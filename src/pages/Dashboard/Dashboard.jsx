import {
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent
} from '@mui/material';
import {
  Inventory as InventoryIcon,
  Warning as WarningIcon,
  Category as CategoryIcon,
  AttachMoney as MoneyIcon
} from '@mui/icons-material';
import { useProducts } from '../../hooks/useProducts';

const StatCard = ({ title, value, icon, color }) => (
  <Card>
    <CardContent>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box>
          <Typography color="textSecondary" gutterBottom>
            {title}
          </Typography>
          <Typography variant="h4" component="div">
            {value}
          </Typography>
        </Box>
        <Box color={color} fontSize="40px">
          {icon}
        </Box>
      </Box>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  const { products } = useProducts();

  const totalProducts = products.length;
  const lowStockProducts = products.filter(p => p.stock < 10).length;
  const categories = new Set(products.map(p => p.categoria)).size;
  const totalValue = products.reduce((sum, p) => sum + (p.precio * p.stock), 0);

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard de Inventario
      </Typography>
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Productos"
            value={totalProducts}
            icon={<InventoryIcon fontSize="inherit" />}
            color="#1976d2"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Stock Bajo"
            value={lowStockProducts}
            icon={<WarningIcon fontSize="inherit" />}
            color="#f44336"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Categorías"
            value={categories}
            icon={<CategoryIcon fontSize="inherit" />}
            color="#4caf50"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Valor Total"
            value={`$${totalValue.toLocaleString()}`}
            icon={<MoneyIcon fontSize="inherit" />}
            color="#ff9800"
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Productos con Stock Bajo
            </Typography>
            {/* Lista de productos con stock bajo */}
          </Paper>
        </Grid>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 2 }}>
            <Typography variant="h6" gutterBottom>
              Productos por Categoría
            </Typography>
            {/* Gráfico o lista de productos por categoría */}
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
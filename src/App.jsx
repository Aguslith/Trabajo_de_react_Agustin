import React, { useState } from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline"; // ← Corregido aquí
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navigation from "./components/Navigation"; //listo
import Alert from "./components/Alert/Alert.jsx"; //listo
import Dashboard from "./pages/Dashboard/Dashboard"; //listo
import Products from "./pages/Products/Products.jsx"; //listo
import Categories from './pages/Categories/Categories';
import LowStock from './pages/LowStock/LowStock';
import ProductForm from "./components/ProductForm/ProductForm.jsx"; //listo
import { Box, Toolbar, useMediaQuery } from "@mui/material";
import { AppProvider } from './contexts/AppContext';


const drawerWidth = 240;

function App() {
  const prefersDarkMode = useMediaQuery('(prefers-color-scheme: dark)');
  const [mobileOpen, setMobileOpen] = useState(false);

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode: prefersDarkMode ? 'dark' : 'light',
          primary: {
            main: '#1976d2',
          },
          secondary: {
            main: '#dc004e',
          },
        },
      }),
    [prefersDarkMode],
  );

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppProvider>
        <Router>
          <Box sx={{ display: 'flex' }}>
            <Navigation
              drawerWidth={drawerWidth}
              mobileOpen={mobileOpen}
              handleDrawerToggle={handleDrawerToggle}
            />
            <Box
              component="main"
              sx={{
                flexGrow: 1,
                p: 3,
                width: { md: `calc(100% - ${drawerWidth}px)` },
                ml: { md: `${drawerWidth}px` },
              }}
            >
              <Toolbar />
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/products" element={<Products />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/low-stock" element={<LowStock />} />
                <Route path="/add-product" element={<ProductFormWrapper />} />
                <Route path="/edit-product/:id" element={<ProductFormWrapper />} />
              </Routes>
            </Box>
          </Box>
          <Alert />
        </Router>
      </AppProvider>
    </ThemeProvider>
  );
}

// Wrapper component for ProductForm to handle both add and edit modes
function ProductFormWrapper() {
  // This would need to be implemented with useParams and useProducts hook
  // to fetch the product data when in edit mode
  return <ProductForm />;
}

export default App;


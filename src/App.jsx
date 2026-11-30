import { Route, Routes } from 'react-router-dom'
import Header from './components/Header.jsx'
import RutaProtegida from './components/RutaProtegida.jsx'
import { ROLES } from './utils.js'
import Catalogo from './pages/Catalogo.jsx'
import ProductoDetalle from './pages/ProductoDetalle.jsx'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
import Perfil from './pages/Perfil.jsx'
import Carrito from './pages/Carrito.jsx'
import Checkout from './pages/Checkout.jsx'
import Direcciones from './pages/Direcciones.jsx'
import MisPedidos from './pages/MisPedidos.jsx'
import NotFound from './pages/NotFound.jsx'
import Resumen from './pages/admin/Resumen.jsx'
import AdminProductos from './pages/admin/Productos.jsx'
import AdminCategorias from './pages/admin/Categorias.jsx'
import AdminPedidos from './pages/admin/Pedidos.jsx'

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          {/* Públicas */}
          <Route path="/" element={<Catalogo />} />
          <Route path="/producto/:id" element={<ProductoDetalle />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />

          {/* Cualquier usuario con sesión */}
          <Route element={<RutaProtegida />}>
            <Route path="/perfil" element={<Perfil />} />
          </Route>

          {/* Solo clientes */}
          <Route element={<RutaProtegida roles={[ROLES.CLIENTE]} />}>
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/direcciones" element={<Direcciones />} />
            <Route path="/mis-pedidos" element={<MisPedidos />} />
          </Route>

          {/* Solo administradores */}
          <Route element={<RutaProtegida roles={[ROLES.ADMIN]} />}>
            <Route path="/admin" element={<Resumen />} />
            <Route path="/admin/productos" element={<AdminProductos />} />
            <Route path="/admin/categorias" element={<AdminCategorias />} />
            <Route path="/admin/pedidos" element={<AdminPedidos />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

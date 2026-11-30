import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useCarrito } from '../context/CarritoContext.jsx'
import { NOMBRE_TIENDA } from '../utils.js'

// Encabezado con navegación según el tipo de usuario (visitante, cliente o administrador).
export default function Header() {
  const { usuario, esCliente, esAdmin, logout } = useAuth()
  const { cantidadTotal } = useCarrito()
  const [abierto, setAbierto] = useState(false) // menú en celular

  const enlace = (to, texto) => (
    <NavLink to={to} end onClick={() => setAbierto(false)}>{texto}</NavLink>
  )

  return (
    <header className="header">
      <Link to="/" className="header__marca">{NOMBRE_TIENDA}</Link>
      <button className="header__menu" aria-expanded={abierto} onClick={() => setAbierto(!abierto)}>
        ☰ Menú
      </button>

      <nav className={`header__nav ${abierto ? 'header__nav--abierto' : ''}`}>
        {enlace('/', 'Catálogo')}
        {esCliente && (
          <>
            <NavLink to="/carrito" onClick={() => setAbierto(false)}>
              Carrito {cantidadTotal > 0 && <span className="contador">{cantidadTotal}</span>}
            </NavLink>
            {enlace('/mis-pedidos', 'Mis pedidos')}
            {enlace('/direcciones', 'Direcciones')}
          </>
        )}
        {esAdmin && (
          <>
            {enlace('/admin', 'Resumen')}
            {enlace('/admin/productos', 'Productos')}
            {enlace('/admin/categorias', 'Categorías')}
            {enlace('/admin/pedidos', 'Pedidos')}
          </>
        )}
        {usuario ? (
          <>
            {enlace('/perfil', usuario.nombre)}
            <button className="btn btn--claro" onClick={() => { setAbierto(false); logout() }}>Cerrar sesión</button>
          </>
        ) : (
          <>
            {enlace('/login', 'Iniciar sesión')}
            {enlace('/registro', 'Registrarme')}
          </>
        )}
      </nav>
    </header>
  )
}

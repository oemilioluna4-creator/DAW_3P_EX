import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

// Protege rutas que exigen sesión. Sin sesión → /login. Con rol distinto → "Acceso denegado".
//   <Route element={<RutaProtegida roles={['Cliente']} />}> ...rutas... </Route>
// (La seguridad real la aplica la API; esto solo decide qué pantallas se muestran.)
export default function RutaProtegida({ roles }) {
  const { usuario } = useAuth()
  const location = useLocation()

  if (!usuario) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (roles && !roles.includes(usuario.rol)) {
    return (
      <div className="pagina">
        <h1>Acceso denegado</h1>
        <p>Tu cuenta no tiene permisos para ver esta sección.</p>
      </div>
    )
  }
  return <Outlet />
}

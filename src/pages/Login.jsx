import { Link, useLocation, useNavigate } from 'react-router-dom'
import Campo from '../components/Campo.jsx'
import { Aviso } from '../components/Estado.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import useFormulario from '../hooks/useFormulario.js'
import { ROLES, validarLogin } from '../utils.js'

const SOLO_CLIENTE = ['/carrito', '/checkout', '/direcciones', '/mis-pedidos']

// Vuelve a la página que se intentó abrir, salvo que el rol de quien entra no pueda verla.
function destinoDespuesDeLogin(from, rol) {
  const admin = rol === ROLES.ADMIN
  const noPermitida = admin ? SOLO_CLIENTE.includes(from) : from?.startsWith('/admin')
  if (from && !noPermitida) return from
  return admin ? '/admin' : '/'
}

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const { state } = useLocation()
  const { valores, errores, error, enviando, cambiar, enviar } = useFormulario(
    { email: state?.email ?? '', password: '' },
    validarLogin,
  )

  async function iniciarSesion(v) {
    const usuario = await login(v.email, v.password)
    navigate(destinoDespuesDeLogin(state?.from, usuario.rol), { replace: true })
  }

  return (
    <div className="pagina pagina--angosta">
      <h1>Iniciar sesión</h1>
      {state?.registrado && <Aviso mensaje={{ tipo: 'exito', texto: 'Cuenta creada. Ahora inicia sesión.' }} />}
      {state?.from && <Aviso mensaje={{ tipo: 'error', texto: 'Inicia sesión para continuar.' }} />}

      <form className="formulario" onSubmit={enviar(iniciarSesion)} noValidate>
        <Aviso mensaje={error && { tipo: 'error', texto: error }} />
        <Campo etiqueta="Correo electrónico" type="email" name="email" value={valores.email} onChange={cambiar} error={errores.email} />
        <Campo etiqueta="Contraseña" type="password" name="password" value={valores.password} onChange={cambiar} error={errores.password} />
        <button className="btn" disabled={enviando}>{enviando ? 'Entrando…' : 'Entrar'}</button>
      </form>
      <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
    </div>
  )
}

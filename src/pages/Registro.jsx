import { Link, useNavigate } from 'react-router-dom'
import Campo from '../components/Campo.jsx'
import { Aviso } from '../components/Estado.jsx'
import useFormulario from '../hooks/useFormulario.js'
import { registrar } from '../services/authService.js'
import { validarRegistro } from '../utils.js'

export default function Registro() {
  const navigate = useNavigate()
  const { valores, errores, error, enviando, cambiar, enviar } = useFormulario(
    { nombre: '', apellidos: '', email: '', telefono: '', password: '', confirmarPassword: '' },
    validarRegistro,
  )

  // El registro no inicia sesión: al terminar se envía al login.
  async function crearCuenta(v) {
    await registrar(v)
    navigate('/login', { state: { registrado: true, email: v.email } })
  }

  const campo = (etiqueta, name, type = 'text') => (
    <Campo etiqueta={etiqueta} type={type} name={name} value={valores[name]} onChange={cambiar} error={errores[name]} />
  )

  return (
    <div className="pagina pagina--angosta">
      <h1>Crear cuenta</h1>
      <form className="formulario" onSubmit={enviar(crearCuenta)} noValidate>
        <Aviso mensaje={error && { tipo: 'error', texto: error }} />
        {campo('Nombre', 'nombre')}
        {campo('Apellidos', 'apellidos')}
        {campo('Correo electrónico', 'email', 'email')}
        {campo('Teléfono', 'telefono', 'tel')}
        {campo('Contraseña', 'password', 'password')}
        {campo('Confirmar contraseña', 'confirmarPassword', 'password')}
        <button className="btn" disabled={enviando}>{enviando ? 'Creando…' : 'Crear cuenta'}</button>
      </form>
      <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </div>
  )
}

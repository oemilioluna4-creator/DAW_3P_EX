import { useState } from 'react'
import Campo from '../components/Campo.jsx'
import { Aviso } from '../components/Estado.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import useFormulario from '../hooks/useFormulario.js'
import { actualizarPerfil } from '../services/authService.js'
import { validarPerfil } from '../utils.js'

export default function Perfil() {
  const { usuario, guardarUsuario } = useAuth()
  const [mensaje, setMensaje] = useState(null)
  const { valores, errores, error, enviando, cambiar, enviar } = useFormulario(
    { nombre: usuario.nombre, apellidos: usuario.apellidos, email: usuario.email, telefono: usuario.telefono },
    validarPerfil,
  )

  async function guardar(v) {
    guardarUsuario(await actualizarPerfil(v)) // actualiza el usuario global y localStorage
    setMensaje({ tipo: 'exito', texto: 'Tus datos se actualizaron.' })
  }

  const campo = (etiqueta, name, type = 'text') => (
    <Campo etiqueta={etiqueta} type={type} name={name} value={valores[name]} onChange={cambiar} error={errores[name]} />
  )

  return (
    <div className="pagina pagina--angosta">
      <h1>Mi perfil</h1>
      <p className="texto-suave">Rol: {usuario.rol}</p>
      <form className="formulario" onSubmit={enviar(guardar)} noValidate>
        <Aviso mensaje={mensaje} />
        <Aviso mensaje={error && { tipo: 'error', texto: error }} />
        {campo('Nombre', 'nombre')}
        {campo('Apellidos', 'apellidos')}
        {campo('Correo electrónico', 'email', 'email')}
        {campo('Teléfono', 'telefono', 'tel')}
        <button className="btn" disabled={enviando}>{enviando ? 'Guardando…' : 'Guardar cambios'}</button>
      </form>
    </div>
  )
}

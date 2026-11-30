import { useState } from 'react'

// Formulario con inputs controlados y validación antes de enviar.
//   const form = useFormulario({ email: '' }, validarLogin)
//   <form onSubmit={form.enviar(async (valores) => { ... })}>
//   <input name="email" value={form.valores.email} onChange={form.cambiar} />
// Si `validar` devuelve errores no se envía; si el envío falla, el mensaje queda en form.error.
export default function useFormulario(inicial, validar) {
  const [valores, setValores] = useState(inicial)
  const [errores, setErrores] = useState({})
  const [error, setError] = useState('')
  const [enviando, setEnviando] = useState(false)

  function cambiar(e) {
    const { name, type, value, checked } = e.target
    setValores({ ...valores, [name]: type === 'checkbox' ? checked : value })
    setErrores({ ...errores, [name]: undefined })
  }

  const enviar = (accion) => async (e) => {
    e.preventDefault()
    setError('')
    const encontrados = validar(valores)
    setErrores(encontrados)
    if (Object.keys(encontrados).length > 0) return
    setEnviando(true)
    try {
      await accion(valores)
    } catch (err) {
      setError(err.message)
    } finally {
      setEnviando(false)
    }
  }

  return { valores, errores, error, enviando, cambiar, enviar }
}

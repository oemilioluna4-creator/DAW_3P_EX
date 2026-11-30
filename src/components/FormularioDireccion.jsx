import Campo from './Campo.jsx'
import { Aviso } from './Estado.jsx'
import useFormulario from '../hooks/useFormulario.js'
import { validarDireccion } from '../utils.js'

const VACIA = {
  calle: '', numeroExterior: '', numeroInterior: '', colonia: '', ciudad: '',
  estado: '', codigoPostal: '', referencias: '', predeterminada: false,
}

// Alta o edición de una dirección. `inicial` = dirección a editar (o vacío para crear).
// `onGuardar(valores)` es async; si falla, el error se muestra dentro del formulario.
export default function FormularioDireccion({ inicial, onGuardar, onCancelar }) {
  // Solo se toman los campos del formulario (los null de la API se vuelven texto vacío).
  const valoresIniciales = Object.fromEntries(Object.keys(VACIA).map((k) => [k, inicial?.[k] ?? VACIA[k]]))
  const { valores, errores, error, enviando, cambiar, enviar } = useFormulario(valoresIniciales, validarDireccion)

  const campo = (etiqueta, name) => (
    <Campo etiqueta={etiqueta} name={name} value={valores[name]} onChange={cambiar} error={errores[name]} />
  )

  return (
    <form className="formulario" onSubmit={enviar(onGuardar)} noValidate>
      <Aviso mensaje={error && { tipo: 'error', texto: error }} />
      <div className="formulario__rejilla">
        {campo('Calle', 'calle')}
        {campo('Número exterior', 'numeroExterior')}
        {campo('Número interior (opcional)', 'numeroInterior')}
        {campo('Colonia', 'colonia')}
        {campo('Ciudad', 'ciudad')}
        {campo('Estado', 'estado')}
        {campo('Código postal', 'codigoPostal')}
      </div>
      <Campo etiqueta="Referencias (opcional)" as="textarea" name="referencias" value={valores.referencias} onChange={cambiar} />
      <Campo etiqueta="Dirección predeterminada" type="checkbox" name="predeterminada" checked={valores.predeterminada} onChange={cambiar} />
      <div className="fila">
        <button className="btn" disabled={enviando}>{enviando ? 'Guardando…' : 'Guardar dirección'}</button>
        <button type="button" className="btn btn--claro" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}

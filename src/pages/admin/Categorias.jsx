import { useState } from 'react'
import Campo from '../../components/Campo.jsx'
import Estado, { Aviso } from '../../components/Estado.jsx'
import useFetch from '../../hooks/useFetch.js'
import useFormulario from '../../hooks/useFormulario.js'
import {
  actualizarCategoria,
  crearCategoria,
  desactivarCategoria,
  obtenerCategorias,
} from '../../services/catalogoService.js'
import { validarCategoria } from '../../utils.js'

function FormularioCategoria({ inicial, onGuardar, onCancelar }) {
  const { valores, errores, error, enviando, cambiar, enviar } = useFormulario(
    { nombre: inicial?.nombre ?? '', descripcion: inicial?.descripcion ?? '', activa: inicial?.activa ?? true },
    validarCategoria,
  )
  return (
    <form className="formulario" onSubmit={enviar(onGuardar)} noValidate>
      <Aviso mensaje={error && { tipo: 'error', texto: error }} />
      <Campo etiqueta="Nombre" name="nombre" value={valores.nombre} onChange={cambiar} error={errores.nombre} />
      <Campo etiqueta="Descripción" name="descripcion" value={valores.descripcion} onChange={cambiar} error={errores.descripcion} />
      <Campo etiqueta="Activa" type="checkbox" name="activa" checked={valores.activa} onChange={cambiar} />
      <div className="fila">
        <button className="btn" disabled={enviando}>{enviando ? 'Guardando…' : 'Guardar'}</button>
        <button type="button" className="btn btn--claro" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}

export default function Categorias() {
  const { datos, cargando, error, recargar } = useFetch(() => obtenerCategorias(true), [])
  const [editando, setEditando] = useState(null) // null · 'nueva' · categoría a editar
  const [mensaje, setMensaje] = useState(null)
  const lista = datos ?? []

  async function guardar(valores) {
    if (editando === 'nueva') await crearCategoria(valores)
    else await actualizarCategoria(editando.id, valores)
    setEditando(null)
    setMensaje({ tipo: 'exito', texto: 'Categoría guardada.' })
    recargar()
  }

  async function desactivar(c) {
    if (!window.confirm(`¿Desactivar la categoría «${c.nombre}»?`)) return
    try {
      await desactivarCategoria(c.id) // 204: sin cuerpo
      setMensaje({ tipo: 'exito', texto: 'Categoría desactivada.' })
      recargar()
    } catch (e) {
      setMensaje({ tipo: 'error', texto: e.message })
    }
  }

  return (
    <div className="pagina">
      <h1>Categorías</h1>
      <Aviso mensaje={mensaje} />

      {editando ? (
        <section className="panel">
          <h2>{editando === 'nueva' ? 'Nueva categoría' : 'Editar categoría'}</h2>
          <FormularioCategoria
            inicial={editando === 'nueva' ? undefined : editando}
            onGuardar={guardar}
            onCancelar={() => setEditando(null)}
          />
        </section>
      ) : (
        <button className="btn" onClick={() => { setMensaje(null); setEditando('nueva') }}>Agregar categoría</button>
      )}

      <Estado cargando={cargando} error={error} vacio={lista.length === 0} textoVacio="No hay categorías." onReintentar={recargar}>
        <div className="tabla">
          <table>
            <thead><tr><th>Nombre</th><th>Descripción</th><th>Estado</th><th>Acciones</th></tr></thead>
            <tbody>
              {lista.map((c) => (
                <tr key={c.id}>
                  <td>{c.nombre}</td>
                  <td>{c.descripcion}</td>
                  <td>{c.activa ? 'Activa' : 'Inactiva'}</td>
                  <td>
                    <div className="fila">
                      <button className="btn btn--claro" onClick={() => { setMensaje(null); setEditando(c) }}>Editar</button>
                      <button className="btn btn--claro" disabled={!c.activa} onClick={() => desactivar(c)}>Desactivar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Estado>
    </div>
  )
}

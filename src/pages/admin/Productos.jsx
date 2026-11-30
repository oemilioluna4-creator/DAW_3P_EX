import { useState } from 'react'
import Campo from '../../components/Campo.jsx'
import Estado, { Aviso } from '../../components/Estado.jsx'
import useFetch from '../../hooks/useFetch.js'
import useFormulario from '../../hooks/useFormulario.js'
import {
  actualizarProducto,
  crearProducto,
  desactivarProducto,
  obtenerCategorias,
  obtenerProductos,
} from '../../services/catalogoService.js'
import { dinero, validarProducto } from '../../utils.js'

function FormularioProducto({ inicial, categorias, onGuardar, onCancelar }) {
  const { valores, errores, error, enviando, cambiar, enviar } = useFormulario(
    {
      nombre: inicial?.nombre ?? '',
      descripcion: inicial?.descripcion ?? '',
      precio: inicial?.precio ?? '',
      stock: inicial?.stock ?? '',
      imagenUrl: inicial?.imagenUrl ?? '',
      categoriaId: inicial?.categoriaId ?? '',
      activo: inicial?.activo ?? true,
    },
    validarProducto,
  )
  const campo = (etiqueta, name, props = {}) => (
    <Campo etiqueta={etiqueta} name={name} value={valores[name]} onChange={cambiar} error={errores[name]} {...props} />
  )
  return (
    <form className="formulario" onSubmit={enviar(onGuardar)} noValidate>
      <Aviso mensaje={error && { tipo: 'error', texto: error }} />
      <div className="formulario__rejilla">
        {campo('Nombre', 'nombre')}
        {campo('Precio', 'precio', { type: 'number', step: '0.01', min: '0' })}
        {campo('Stock', 'stock', { type: 'number', step: '1', min: '0' })}
        {campo('URL de la imagen', 'imagenUrl', { type: 'url' })}
        <Campo etiqueta="Categoría" as="select" name="categoriaId" value={valores.categoriaId} onChange={cambiar} error={errores.categoriaId}>
          <option value="">Selecciona…</option>
          {categorias.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}
        </Campo>
      </div>
      {campo('Descripción', 'descripcion', { as: 'textarea' })}
      <Campo etiqueta="Activo" type="checkbox" name="activo" checked={valores.activo} onChange={cambiar} />
      <div className="fila">
        <button className="btn" disabled={enviando}>{enviando ? 'Guardando…' : 'Guardar'}</button>
        <button type="button" className="btn btn--claro" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  )
}

export default function Productos() {
  const productos = useFetch(() => obtenerProductos('', '', true), [])
  const categorias = useFetch(() => obtenerCategorias(true), [])
  const [editando, setEditando] = useState(null) // null · 'nuevo' · producto a editar
  const [mensaje, setMensaje] = useState(null)
  const lista = productos.datos ?? []

  async function guardar(valores) {
    if (editando === 'nuevo') await crearProducto(valores)
    else await actualizarProducto(editando.id, valores)
    setEditando(null)
    setMensaje({ tipo: 'exito', texto: 'Producto guardado.' })
    productos.recargar()
  }

  async function desactivar(p) {
    if (!window.confirm(`¿Desactivar el producto «${p.nombre}»?`)) return
    try {
      await desactivarProducto(p.id) // 204: sin cuerpo
      setMensaje({ tipo: 'exito', texto: 'Producto desactivado.' })
      productos.recargar()
    } catch (e) {
      setMensaje({ tipo: 'error', texto: e.message })
    }
  }

  return (
    <div className="pagina">
      <h1>Productos</h1>
      <Aviso mensaje={mensaje} />

      {editando ? (
        <section className="panel">
          <h2>{editando === 'nuevo' ? 'Nuevo producto' : 'Editar producto'}</h2>
          <FormularioProducto
            inicial={editando === 'nuevo' ? undefined : editando}
            categorias={categorias.datos ?? []}
            onGuardar={guardar}
            onCancelar={() => setEditando(null)}
          />
        </section>
      ) : (
        <button className="btn" onClick={() => { setMensaje(null); setEditando('nuevo') }}>Agregar producto</button>
      )}

      <Estado
        cargando={productos.cargando}
        error={productos.error}
        vacio={lista.length === 0}
        textoVacio="No hay productos."
        onReintentar={productos.recargar}
      >
        <div className="tabla">
          <table>
            <thead><tr><th>Nombre</th><th>Categoría</th><th>Precio</th><th>Stock</th><th>Estado</th><th>Acciones</th></tr></thead>
            <tbody>
              {lista.map((p) => (
                <tr key={p.id}>
                  <td>{p.nombre}</td>
                  <td>{p.categoriaNombre}</td>
                  <td>{dinero(p.precio)}</td>
                  <td>{p.stock}</td>
                  <td>{p.activo ? 'Activo' : 'Inactivo'}</td>
                  <td>
                    <div className="fila">
                      <button className="btn btn--claro" onClick={() => { setMensaje(null); setEditando(p) }}>Editar</button>
                      <button className="btn btn--claro" disabled={!p.activo} onClick={() => desactivar(p)}>Desactivar</button>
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

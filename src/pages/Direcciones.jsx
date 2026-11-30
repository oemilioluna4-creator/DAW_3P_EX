import { useState } from 'react'
import Estado, { Aviso } from '../components/Estado.jsx'
import FormularioDireccion from '../components/FormularioDireccion.jsx'
import useFetch from '../hooks/useFetch.js'
import {
  actualizarDireccion,
  crearDireccion,
  eliminarDireccion,
  obtenerDirecciones,
} from '../services/direccionService.js'

export default function Direcciones() {
  const { datos, cargando, error, recargar } = useFetch(() => obtenerDirecciones(), [])
  const [editando, setEditando] = useState(null) // null = sin formulario · 'nueva' · o la dirección a editar
  const [mensaje, setMensaje] = useState(null)

  const lista = datos ?? []

  async function guardar(valores) {
    if (editando === 'nueva') await crearDireccion(valores)
    else await actualizarDireccion(editando.id, valores)
    setEditando(null)
    setMensaje({ tipo: 'exito', texto: 'Dirección guardada.' })
    recargar() // tras guardar se consulta de nuevo (la API decide cuál es la predeterminada)
  }

  async function ejecutar(accion, textoExito) {
    try {
      await accion()
      setMensaje({ tipo: 'exito', texto: textoExito })
      recargar()
    } catch (e) {
      setMensaje({ tipo: 'error', texto: e.message })
    }
  }

  function eliminar(d) {
    if (window.confirm(`¿Eliminar la dirección ${d.calle} ${d.numeroExterior}?`)) {
      ejecutar(() => eliminarDireccion(d.id), 'Dirección eliminada.')
    }
  }

  return (
    <div className="pagina">
      <h1>Mis direcciones</h1>
      <Aviso mensaje={mensaje} />

      {editando ? (
        <section className="panel">
          <h2>{editando === 'nueva' ? 'Nueva dirección' : 'Editar dirección'}</h2>
          <FormularioDireccion
            inicial={editando === 'nueva' ? undefined : editando}
            onGuardar={guardar}
            onCancelar={() => setEditando(null)}
          />
        </section>
      ) : (
        <button className="btn" onClick={() => { setMensaje(null); setEditando('nueva') }}>Agregar dirección</button>
      )}

      <Estado
        cargando={cargando}
        error={error}
        vacio={lista.length === 0}
        textoVacio="Aún no tienes direcciones guardadas."
        onReintentar={recargar}
      >
        <div className="rejilla">
          {lista.map((d) => (
            <article key={d.id} className={`panel ${d.predeterminada ? 'panel--destacado' : ''}`}>
              {d.predeterminada && <small className="etiqueta">Predeterminada</small>}
              <p><strong>{d.calle} {d.numeroExterior}{d.numeroInterior && ` Int. ${d.numeroInterior}`}</strong></p>
              <p>{d.colonia}, {d.ciudad}</p>
              <p>{d.estado}, CP {d.codigoPostal}</p>
              {d.referencias && <p className="texto-suave">{d.referencias}</p>}
              <div className="fila">
                <button className="btn btn--claro" onClick={() => { setMensaje(null); setEditando(d) }}>Editar</button>
                {!d.predeterminada && (
                  <button
                    className="btn btn--claro"
                    onClick={() => ejecutar(() => actualizarDireccion(d.id, { ...d, predeterminada: true }), 'Dirección predeterminada actualizada.')}
                  >
                    Predeterminada
                  </button>
                )}
                <button className="btn btn--claro" onClick={() => eliminar(d)}>Eliminar</button>
              </div>
            </article>
          ))}
        </div>
      </Estado>
    </div>
  )
}

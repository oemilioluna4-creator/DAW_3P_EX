import { useState } from 'react'
import Estado, { Aviso } from '../../components/Estado.jsx'
import useFetch from '../../hooks/useFetch.js'
import { cambiarEstadoPedido, obtenerPedidosAdmin } from '../../services/pedidoService.js'
import { dinero, ESTADOS_PEDIDO, fecha, SIGUIENTES_ESTADOS } from '../../utils.js'

export default function Pedidos() {
  const [filtro, setFiltro] = useState('')
  const { datos, cargando, error, recargar } = useFetch(() => obtenerPedidosAdmin(filtro), [filtro])
  const [mensaje, setMensaje] = useState(null)
  const pedidos = datos ?? []

  async function cambiarEstado(pedido, estado) {
    if (estado === 'Cancelado' && !window.confirm('¿Cancelar este pedido?')) return
    try {
      await cambiarEstadoPedido(pedido.id, estado) // 204: sin cuerpo
      setMensaje({ tipo: 'exito', texto: `Pedido actualizado a «${estado}».` })
      recargar()
    } catch (e) {
      setMensaje({ tipo: 'error', texto: e.message })
    }
  }

  return (
    <div className="pagina">
      <h1>Pedidos</h1>
      <div className="filtros">
        <select aria-label="Filtrar por estado" value={filtro} onChange={(e) => setFiltro(e.target.value)}>
          <option value="">Todos los estados</option>
          {ESTADOS_PEDIDO.map((e) => <option key={e} value={e}>{e}</option>)}
        </select>
      </div>
      <Aviso mensaje={mensaje} />

      <Estado cargando={cargando} error={error} vacio={pedidos.length === 0} textoVacio="No hay pedidos." onReintentar={recargar}>
        <div className="tabla">
          <table>
            <thead><tr><th>Folio</th><th>Fecha</th><th>Cliente</th><th>Total</th><th>Estado</th><th>Cambiar a</th></tr></thead>
            <tbody>
              {pedidos.map((p) => (
                <tr key={p.id}>
                  <td>{p.folio.slice(0, 8).toUpperCase()}</td>
                  <td>{fecha(p.fecha)}</td>
                  <td>{p.usuarioId}</td>
                  <td>{dinero(p.total)}</td>
                  <td><span className={`etiqueta etiqueta--${p.estado.toLowerCase()}`}>{p.estado}</span></td>
                  <td>
                    {SIGUIENTES_ESTADOS[p.estado].length === 0 ? (
                      <span className="texto-suave">—</span>
                    ) : (
                      <div className="fila">
                        {SIGUIENTES_ESTADOS[p.estado].map((s) => (
                          <button key={s} className="btn btn--claro" onClick={() => cambiarEstado(p, s)}>{s}</button>
                        ))}
                      </div>
                    )}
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

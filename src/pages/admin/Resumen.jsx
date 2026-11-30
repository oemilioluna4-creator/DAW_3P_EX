import Estado from '../../components/Estado.jsx'
import useFetch from '../../hooks/useFetch.js'
import { obtenerResumen } from '../../services/pedidoService.js'
import { dinero } from '../../utils.js'

export default function Resumen() {
  const { datos, cargando, error, recargar } = useFetch(() => obtenerResumen(), [])

  return (
    <div className="pagina">
      <h1>Panel de administración</h1>
      <Estado cargando={cargando} error={error} vacio={!datos} onReintentar={recargar}>
        {datos && (
          <>
            <div className="rejilla">
              <div className="panel"><small>Total de pedidos</small><p className="cifra">{datos.totalPedidos}</p></div>
              <div className="panel"><small>Ventas totales</small><p className="cifra">{dinero(datos.ventasTotales)}</p></div>
              <div className="panel"><small>Productos con stock bajo</small><p className="cifra">{datos.cantidadProductosStockBajo}</p></div>
            </div>

            <h2>Stock bajo</h2>
            {datos.productosStockBajo.length === 0 ? (
              <p className="estado">Ningún producto con stock bajo.</p>
            ) : (
              <div className="tabla">
                <table>
                  <thead><tr><th>Producto</th><th>Stock</th></tr></thead>
                  <tbody>
                    {datos.productosStockBajo.map((p) => (
                      <tr key={p.id}><td>{p.nombre}</td><td>{p.stock}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </Estado>
    </div>
  )
}

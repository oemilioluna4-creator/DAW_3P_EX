import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Estado, { Aviso } from '../components/Estado.jsx'
import { useCarrito } from '../context/CarritoContext.jsx'
import useFetch from '../hooks/useFetch.js'
import { obtenerDirecciones } from '../services/direccionService.js'
import { crearPedido } from '../services/pedidoService.js'
import { dinero, METODOS_PAGO } from '../utils.js'

export default function Checkout() {
  const { carrito, cargando: cargandoCarrito, recargar } = useCarrito()
  const direcciones = useFetch(() => obtenerDirecciones(), [])
  const [direccionId, setDireccionId] = useState('')
  const [metodoPago, setMetodoPago] = useState(METODOS_PAGO[0].valor)
  const [enviando, setEnviando] = useState(false)
  const [error, setError] = useState('')
  const [pedido, setPedido] = useState(null)

  // Preselecciona la dirección predeterminada
  useEffect(() => {
    const lista = direcciones.datos
    if (lista && lista.length > 0 && direccionId === '') {
      setDireccionId(String((lista.find((d) => d.predeterminada) ?? lista[0]).id))
    }
  }, [direcciones.datos, direccionId])

  async function confirmar() {
    setError('')
    setEnviando(true)
    try {
      // Solo se envían direccionId y metodoPago; la API crea el pedido, descuenta stock y vacía el carrito.
      setPedido(await crearPedido(direccionId, metodoPago))
      await recargar() // refleja el carrito vacío en toda la app
    } catch (e) {
      setError(e.message)
    } finally {
      setEnviando(false)
    }
  }

  if (pedido) {
    return (
      <div className="pagina pagina--angosta">
        <h1>¡Pedido realizado!</h1>
        <p>Folio: <strong>{pedido.folio}</strong></p>
        <p>Estado: {pedido.estado} · Total: {dinero(pedido.total)}</p>
        <Link className="btn" to="/mis-pedidos">Ver mis pedidos</Link>
      </div>
    )
  }

  const hayNoDisponibles = carrito.items.some((i) => !i.disponible)
  const lista = direcciones.datos ?? []

  return (
    <div className="pagina">
      <h1>Finalizar compra</h1>
      <Estado
        cargando={cargandoCarrito}
        vacio={carrito.items.length === 0}
        textoVacio="Tu carrito está vacío."
      >
        <div className="dos-columnas">
          <div>
            <h2>1. Dirección de envío</h2>
            <Estado
              cargando={direcciones.cargando}
              error={direcciones.error}
              vacio={lista.length === 0}
              textoVacio="Aún no tienes direcciones. Agrega una para continuar."
              onReintentar={direcciones.recargar}
            >
              {lista.map((d) => (
                <label key={d.id} className="opcion">
                  <input
                    type="radio"
                    name="direccion"
                    value={d.id}
                    checked={String(d.id) === direccionId}
                    onChange={(e) => setDireccionId(e.target.value)}
                  />
                  <span>
                    {d.calle} {d.numeroExterior}{d.numeroInterior && ` Int. ${d.numeroInterior}`}, {d.colonia}, {d.ciudad}, {d.estado}, CP {d.codigoPostal}
                    {d.predeterminada && <em> (predeterminada)</em>}
                  </span>
                </label>
              ))}
            </Estado>
            <p><Link to="/direcciones">Administrar mis direcciones</Link></p>

            <h2>2. Método de pago</h2>
            {METODOS_PAGO.map((m) => (
              <label key={m.valor} className="opcion">
                <input
                  type="radio"
                  name="pago"
                  value={m.valor}
                  checked={metodoPago === m.valor}
                  onChange={(e) => setMetodoPago(e.target.value)}
                />
                <span>{m.etiqueta}</span>
              </label>
            ))}
            <p className="texto-suave">El pago es simulado: no se piden datos bancarios.</p>
          </div>

          <aside className="resumen">
            <h2>Tu pedido</h2>
            {carrito.items.map((i) => (
              <p key={i.id}><span>{i.cantidad} × {i.nombre}</span><span>{dinero(i.subtotal)}</span></p>
            ))}
            <p><span>Subtotal</span><span>{dinero(carrito.subtotal)}</span></p>
            <p><span>Envío</span><span>{carrito.costoEnvio === 0 ? 'Gratis' : dinero(carrito.costoEnvio)}</span></p>
            <p className="resumen__total"><span>Total</span><span>{dinero(carrito.total)}</span></p>
            {hayNoDisponibles && (
              <Aviso mensaje={{ tipo: 'error', texto: 'Hay artículos sin existencias suficientes. Revisa tu carrito.' }} />
            )}
            <Aviso mensaje={error && { tipo: 'error', texto: error }} />
            <button className="btn" disabled={enviando || hayNoDisponibles || direccionId === ''} onClick={confirmar}>
              {enviando ? 'Procesando…' : 'Confirmar pedido'}
            </button>
          </aside>
        </div>
      </Estado>
    </div>
  )
}

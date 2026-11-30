import { Link } from 'react-router-dom'
import { dinero, IMAGEN_VACIA } from '../utils.js'

// Tarjeta de producto. El botón se deshabilita si no hay existencias o si `bloqueado` es true.
export default function ProductCard({ producto, onAgregar, bloqueado = false }) {
  const agotado = producto.stock <= 0

  return (
    <article className="tarjeta">
      <Link to={`/producto/${producto.id}`}>
        <img
          src={producto.imagenUrl || IMAGEN_VACIA}
          alt={producto.nombre}
          loading="lazy"
          onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = IMAGEN_VACIA }}
        />
      </Link>
      <div className="tarjeta__cuerpo">
        <small>{producto.categoriaNombre}</small>
        <h3><Link to={`/producto/${producto.id}`}>{producto.nombre}</Link></h3>
        <p className="precio">{dinero(producto.precio)}</p>
        <p className={agotado ? 'texto-error' : 'texto-suave'}>
          {agotado ? 'Agotado' : `${producto.stock} disponibles`}
        </p>
        <button className="btn" disabled={agotado || bloqueado} onClick={() => onAgregar(producto)}>
          {agotado ? 'No disponible' : 'Agregar al carrito'}
        </button>
      </div>
    </article>
  )
}

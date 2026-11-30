import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="pagina">
      <h1>404 · Página no encontrada</h1>
      <p>La dirección que buscas no existe.</p>
      <Link to="/">Ir al catálogo</Link>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Aviso } from '../components/Estado.jsx'
import Estado from '../components/Estado.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useCarrito } from '../context/CarritoContext.jsx'
import useFetch from '../hooks/useFetch.js'
import { obtenerCategorias, obtenerProductos } from '../services/catalogoService.js'

export default function Catalogo() {
  const { usuario, esAdmin } = useAuth()
  const { agregar } = useCarrito()
  const navigate = useNavigate()

  const [categoriaId, setCategoriaId] = useState('')
  const [texto, setTexto] = useState('')
  const [buscar, setBuscar] = useState('')
  const [mensaje, setMensaje] = useState(null)

  // La búsqueda se envía a la API 400 ms después de la última tecla
  useEffect(() => {
    const espera = setTimeout(() => setBuscar(texto), 400)
    return () => clearTimeout(espera)
  }, [texto])

  const categorias = useFetch(() => obtenerCategorias(), [])
  const productos = useFetch(() => obtenerProductos(categoriaId, buscar), [categoriaId, buscar])

  async function agregarAlCarrito(producto) {
    if (!usuario) return navigate('/login', { state: { from: '/' } })
    try {
      await agregar(producto.id, 1)
      setMensaje({ tipo: 'exito', texto: `«${producto.nombre}» se agregó al carrito.` })
    } catch (e) {
      setMensaje({ tipo: 'error', texto: e.message })
    }
  }

  const lista = productos.datos ?? []

  return (
    <div className="pagina">
      <h1>Catálogo</h1>

      <div className="filtros">
        <input
          type="search"
          placeholder="Buscar por nombre…"
          aria-label="Buscar por nombre"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />
        <select aria-label="Categoría" value={categoriaId} onChange={(e) => setCategoriaId(e.target.value)}>
          <option value="">Todas las categorías</option>
          {(categorias.datos ?? []).map((c) => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
      </div>

      <Aviso mensaje={mensaje} />

      <Estado
        cargando={productos.cargando}
        error={productos.error}
        vacio={lista.length === 0}
        textoVacio="No se encontraron productos."
        onReintentar={productos.recargar}
      >
        <div className="rejilla">
          {lista.map((p) => (
            <ProductCard key={p.id} producto={p} onAgregar={agregarAlCarrito} bloqueado={esAdmin} />
          ))}
        </div>
      </Estado>
    </div>
  )
}

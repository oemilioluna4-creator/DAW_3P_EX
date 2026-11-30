import { useCallback, useEffect, useRef, useState } from 'react'

// Ejecuta una consulta a la API y expone los estados que toda pantalla debe mostrar:
//   const { datos, cargando, error, recargar } = useFetch(() => obtenerProductos(cat), [cat])
// Se vuelve a consultar cuando cambian las dependencias e ignora respuestas viejas.
export default function useFetch(consulta, dependencias = []) {
  const [datos, setDatos] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const ultima = useRef(0)

  const cargar = useCallback(async () => {
    const id = ++ultima.current
    setCargando(true)
    setError('')
    try {
      const resultado = await consulta()
      if (id === ultima.current) setDatos(resultado)
    } catch (e) {
      if (id === ultima.current) setError(e.message)
    } finally {
      if (id === ultima.current) setCargando(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencias)

  useEffect(() => {
    cargar()
    return () => {
      ultima.current++
    }
  }, [cargar])

  return { datos, cargando, error, recargar: cargar }
}

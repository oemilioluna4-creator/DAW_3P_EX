// Muestra el indicador de carga, el mensaje de error (con "Reintentar") o el mensaje de
// "sin datos". Si ninguno aplica, muestra los hijos.
export default function Estado({ cargando, error, vacio, textoVacio = 'No hay datos para mostrar.', onReintentar, children }) {
  if (cargando) return <p className="estado" role="status">Cargando…</p>
  if (error) {
    return (
      <div className="estado estado--error" role="alert">
        <p>{error}</p>
        {onReintentar && <button className="btn" onClick={() => onReintentar()}>Reintentar</button>}
      </div>
    )
  }
  if (vacio) return <p className="estado">{textoVacio}</p>
  return children
}

// Mensaje breve de resultado: <Aviso mensaje={{ tipo: 'exito' | 'error', texto: '...' }} />
export function Aviso({ mensaje }) {
  if (!mensaje) return null
  return <p className={`aviso aviso--${mensaje.tipo}`} role={mensaje.tipo === 'error' ? 'alert' : 'status'}>{mensaje.texto}</p>
}

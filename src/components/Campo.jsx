import { useId } from 'react'

// Campo de formulario con etiqueta y mensaje de error.
//   <Campo etiqueta="Correo" name="email" type="email" value={...} onChange={...} error={...} />
//   as="textarea" | as="select" (con <option> como hijos). type="checkbox" para casillas.
export default function Campo({ etiqueta, as = 'input', error, children, ...props }) {
  const id = useId()

  if (props.type === 'checkbox') {
    return (
      <label className="campo campo--check" htmlFor={id}>
        <input id={id} {...props} /> {etiqueta}
      </label>
    )
  }

  const Control = as
  return (
    <div className={`campo ${error ? 'campo--error' : ''}`}>
      <label htmlFor={id}>{etiqueta}</label>
      <Control id={id} aria-invalid={error ? true : undefined} {...props}>
        {children}
      </Control>
      {error && <small className="campo__error">{error}</small>}
    </div>
  )
}

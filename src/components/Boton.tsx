import React from 'react'

export interface BotonProps {
  onClick: () => void
  texto: string
  disabled?: boolean
}

const Boton: React.FC<BotonProps> = ({ onClick, texto, disabled = false }) => {
  console.log('Renderizado del Boton')
  return (
    <button onClick={onClick} className="boton" disabled={disabled}>
      {texto}
    </button>
  )
}

export default React.memo(Boton)

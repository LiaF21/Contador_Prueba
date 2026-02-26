import React from 'react'

export interface ContadorProps {
  valor: number
}

const Contador: React.FC<ContadorProps> = ({ valor }) => {
  console.log('Renderizado del Contador')
  return <p className="contador-value">{valor}</p>
}

export default React.memo(Contador)

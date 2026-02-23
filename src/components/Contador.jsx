import React from 'react'

const Contador = ({ valor }) => {
  console.log("Renderizado del Contador");
  
  return <p className="contador-value">{valor}</p>
}

export default React.memo(Contador)

import React from 'react'

const Titulo = () => {
  console.log("Renderizado del Titulo");
  
  return <h1>Contador Automatico</h1>
}

export default React.memo(Titulo)

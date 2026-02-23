import React from 'react'

const Boton = ({ onClick, texto }) => {
  console.log("Renderizado del Boton");
  
  return (
    <button onClick={onClick} className="boton">
      {texto}
    </button>
  )
}

export default React.memo(Boton)

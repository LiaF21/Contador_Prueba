import React from 'react'


const Loading = () => (
  <div className="loading">
    <div className="spinner" />
    <span>Cargando...</span>
  </div>
)

export default React.memo(Loading)
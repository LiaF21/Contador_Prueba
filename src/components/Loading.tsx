import React from 'react'

const Loading: React.FC = () => (
  <div className="loading">
    <div className="spinner" />
    <span>Cargando...</span>
  </div>
)

export default React.memo(Loading)

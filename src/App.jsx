import { useState, useCallback } from 'react'
import Titulo from './components/Titulo'
import Contador from './components/Contador'
import Boton from './components/Boton'
import './App.css'

function App() {
  const [contador, setContador] = useState(0)

  // useCallback evita que el componente Boton se re-renderice innecesariamente
  const incrementar = useCallback(() => {
    setContador(prev => prev + 1)
  }, [])


  return (
    <div className="container">
      <Titulo />
      <Contador valor={contador} />
      <Boton onClick={incrementar} texto="Aumentar" />
    </div>
  )
}

export default App

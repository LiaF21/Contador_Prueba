import { useState, useCallback } from 'react'
import Titulo from './components/Titulo'
import Contador from './components/Contador'
import Boton from './components/Boton'
import Loading from './components/Loading'
import { fetchTodo } from './backend/api'

import './App.css'

function App() {
  const [contador, setContador] = useState(0)
  const [loading, setLoading] = useState(false)
  const [datos, setDatos] = useState(null)
  const [error, setError] = useState(null)
  const [mostrarCompleto, setMostrarCompleto] = useState(true) 

  // useCallback evita que el componente Boton se re-renderice innecesariamente
  const incrementar = useCallback(() => {
    setContador(prev => prev + 1)
  }, [])

  // Realiza la llamada a la API y actualiza estados de carga/resultado
  const fetchDatos = useCallback(async () => {
    setLoading(true)
    setError(null)
    setDatos(null)
    setMostrarCompleto(false) 
    try {
      const json = await fetchTodo()
      setDatos(json)
    } catch (e) {
      console.error(e)
      setError('Error al obtener datos')
    } finally {
      setLoading(false)
    }
  }, [])

  return (
    <div className="container">
      <Titulo />
      <div className="main-row">
        <div className="left-col">
          <Contador valor={contador} />
          <Boton onClick={incrementar} texto="Aumentar" />
        </div>
        <div className="right-col">
          {loading && <Loading />}
          {error && <p className="error">{error}</p>}
          {datos && (() => {
            const text = JSON.stringify(datos, null, 2)
            return (
              <>
                <pre className="result">{text}</pre>
              </>
            )
          })()}
          <Boton onClick={fetchDatos} texto="Cargar API" disabled={loading} />
        </div>
      </div>
    </div>
  )
}

export default App

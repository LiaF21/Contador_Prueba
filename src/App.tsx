import React, { useState, useEffect } from 'react'
import Titulo from './components/Titulo'
import Contador from './components/Contador'
import Boton from './components/Boton'
import Loading from './components/Loading'
import { fetchWeather, WeatherResponse } from './backend/Open-MeteoAPI'
import { fetchTodo } from './backend/OpenLibraryAPI'
import './App.css'

interface City {
  name: string
  latitude: number
  longitude: number
}

const hondurasCities: City[] = [
  { name: 'Tegucigalpa', latitude: 14.0723, longitude: -87.1921 },
  { name: 'San Pedro Sula', latitude: 15.5017, longitude: -88.0250 },
  { name: 'La Ceiba', latitude: 15.7835, longitude: -86.7828 },
  { name: 'Choluteca', latitude: 13.3117, longitude: -87.1925 },
  { name: 'Comayagua', latitude: 14.4588, longitude: -87.6474 },
  { name: 'Puerto Cortés', latitude: 15.8466, longitude: -87.9453 },
]

type Mode = 'city' | 'coords'

const App: React.FC = () => {
  const [contador, setContador] = useState(0)
  const [mode, setMode] = useState<Mode>('city')
  const [selectedCity, setSelectedCity] = useState<City | null>(null)
  const [latitude, setLatitude] = useState<number | ''>('')
  const [longitude, setLongitude] = useState<number | ''>('')
  const [weather, setWeather] = useState<WeatherResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [libros, setLibros] = useState<any>(null)
  const [loadingLibros, setLoadingLibros] = useState(false)
  const [errorLibros, setErrorLibros] = useState<string | null>(null)

  
  useEffect(() => {
    setWeather(null)
    setError(null)
  }, [mode])

  
  useEffect(() => {
    if (mode === 'coords') {
      setError(null)
    }
  }, [latitude, longitude, mode])

  const incrementar = () => setContador((prev: number) => prev + 1)

  const onSearch = async () => {
    setError(null)
    setWeather(null)
    let lat: number, lon: number
    if (mode === 'city') {
      if (!selectedCity) {
        setError('Por favor selecciona una ciudad')
        return
      }
      lat = selectedCity.latitude
      lon = selectedCity.longitude
    } else {
      if (latitude === '' || longitude === '') {
        setError('Proporciona latitud y longitud válidas')
        return
      }
      lat = latitude as number
      lon = longitude as number
    }

    setLoading(true)
    try {
      const data = await fetchWeather({ latitude: lat, longitude: lon })
      setWeather(data)
    } catch (e) {
      console.error(e)
      setError('Error al obtener datos, inténtalo más tarde')
    } finally {
      setLoading(false)
    }
  }

  const onFetchLibros = async () => {
    setErrorLibros(null)
    setLibros(null)
    setLoadingLibros(true)
    try {
      const data = await fetchTodo()
      setLibros(data)
    } catch (e) {
      console.error(e)
      setErrorLibros('Error al obtener datos, inténtalo más tarde')
    } finally {
      setLoadingLibros(false)
    }
  }

  return (
    <div className="container">
      <Titulo />
      <div className="main-row">
        <div className="left-col">
          <Contador valor={contador} />
          <Boton onClick={incrementar} texto="Aumentar" />
        </div>
        <div className="center-col">
          <Boton onClick={onFetchLibros} texto="Buscar Libros" disabled={loadingLibros} />

          {loadingLibros && <Loading />}
          {errorLibros && <p className="error">{errorLibros}</p>}
          {libros && (() => {
            const text = JSON.stringify(libros, null, 2)
            return (
              <>
                <pre className="result">{text}</pre>
              </>
            )
          })()}
        </div>
        <div className="right-col">
          <div className="mode-switch">
            <label>
              <input
                type="radio"
                name="mode"
                checked={mode === 'city'}
                onChange={() => setMode('city')}
              />
              Ciudad
            </label>
            <label>
              <input
                type="radio"
                name="mode"
                checked={mode === 'coords'}
                onChange={() => setMode('coords')}
              />
              Coordenadas
            </label>
          </div>

          {mode === 'city' ? (
            <select
              value={selectedCity?.name || ''}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                const found = hondurasCities.find(c => c.name === e.target.value)
                setSelectedCity(found || null)
              }}
            >
              <option value="" disabled>
                Elige una ciudad...
              </option>
              {hondurasCities.map(c => (
                <option key={c.name} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          ) : (
            <div className="coords-inputs">
              <div>
                <label>
                  Latitud:{' '}
                  <input
                    type="number"
                    value={latitude}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setLatitude(e.target.value === '' ? '' : parseFloat(e.target.value))
                    }
                  />
                </label>
              </div>
              <div>
                <label>
                  Longitud:{' '}
                  <input
                    type="number"
                    value={longitude}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setLongitude(e.target.value === '' ? '' : parseFloat(e.target.value))
                    }
                  />
                </label>
              </div>
            </div>
          )}

          <Boton onClick={onSearch} texto="Buscar Temperatura" disabled={loading} />

          {loading && <Loading />}
          {error && <p className="error">{error}</p>}

          {weather && (
            <div className="weather-result">
              <p>
                <strong>Temperatura:</strong> {weather.current_weather.temperature} °C
              </p>
              <p>
                <strong>Viento:</strong> {weather.current_weather.windspeed} m/s
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App

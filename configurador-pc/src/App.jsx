
import { useState, useMemo, useEffect } from 'react'
import componentes from './data/componentes.json'
import Categoria from './components/Categoria'
import Resumen from './components/Resumen'

function App() {

  // Estado de los componentes seleccionados
  const [seleccion, setSeleccion] = useState({
    procesador: null,
    placaBase: null,
    ram: null,
    almacenamiento: null,
    tarjetaGrafica: null,
    fuente: null,
    caja: null
  })

  // Recuperamos las configuraciones guardadas en el navegador
  const [configuraciones, setConfiguraciones] = useState(() => {
    const guardadas = localStorage.getItem('configuracionesPC')
    return guardadas ? JSON.parse(guardadas) : []
  })

  // Nombre de la configuración
  const [nombreConfiguracion, setNombreConfiguracion] = useState('')

  // Guardamos las configuraciones cuando cambian
  useEffect(() => {
    localStorage.setItem(
      'configuracionesPC',
      JSON.stringify(configuraciones)
    )
  }, [configuraciones])

  // Calculamos el subtotal
  const subtotal = useMemo(() => {
    return Object.values(seleccion).reduce((total, componente) => {
      return total + (componente?.precio || 0)
    }, 0)
  }, [seleccion])

  // Calculamos el total con IVA del 21 %
  const total = useMemo(() => {
    return subtotal * 1.21
  }, [subtotal])

  // Comprobamos la compatibilidad del procesador y la placa base
  const socketIncompatible =
    seleccion.procesador &&
    seleccion.placaBase &&
    seleccion.procesador.socket !== seleccion.placaBase.socket

  // Calculamos el consumo estimado del ordenador
  const consumoEstimado =
    (seleccion.procesador?.consumo || 0) +
    (seleccion.tarjetaGrafica?.consumo || 0) +
    150

  // Añadimos un margen de seguridad del 30 %
  const potenciaNecesaria = consumoEstimado * 1.3

  // Comprobamos si la fuente tiene suficiente potencia
  const fuenteIncompatible =
    seleccion.fuente &&
    seleccion.fuente.potencia < potenciaNecesaria

  // Reiniciamos todas las selecciones
  const reiniciarConfiguracion = () => {
    setSeleccion({
      procesador: null,
      placaBase: null,
      ram: null,
      almacenamiento: null,
      tarjetaGrafica: null,
      fuente: null,
      caja: null
    })
  }

  // Guardamos una configuración
  const guardarConfiguracion = () => {

    if (!nombreConfiguracion.trim()) {
      alert('Escribe un nombre para la configuración.')
      return
    }

    if (Object.values(seleccion).every(
      (componente) => componente === null
    )) {
      alert('Selecciona al menos un componente.')
      return
    }

    if (socketIncompatible || fuenteIncompatible) {
      alert('No puedes guardar una configuración con componentes incompatibles.')
      return
    }

    if (configuraciones.length >= 3) {
      alert('Solo puedes guardar un máximo de 3 configuraciones.')
      return
    }

    const nuevaConfiguracion = {
      id: Date.now(),
      nombre: nombreConfiguracion.trim(),
      seleccion: { ...seleccion },
      total: total
    }

    setConfiguraciones([...configuraciones, nuevaConfiguracion])
    setNombreConfiguracion('')

    alert('Configuración guardada correctamente.')
  }

  // Cargamos una configuración guardada
  const cargarConfiguracion = (configuracion) => {
    setSeleccion(configuracion.seleccion)
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">

      <div className="mx-auto max-w-7xl">

        {/* Cabecera */}
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Configurador de PC
          </h1>

          <p className="mt-2 text-gray-600">
            Selecciona los componentes para montar tu ordenador.
          </p>
        </header>

        {/* Aviso de incompatibilidad del socket */}
        {socketIncompatible && (
          <div className="mb-6 rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">
            <p className="font-bold">
              ¡Componentes incompatibles!
            </p>

            <p className="mt-1 text-sm">
              El socket del procesador no coincide con el de la placa base.
              Selecciona componentes compatibles.
            </p>
          </div>
        )}

        {/* Aviso de potencia insuficiente */}
        {fuenteIncompatible && (
          <div className="mb-6 rounded-lg border border-red-300 bg-red-50 p-4 text-red-700">
            <p className="font-bold">
              ¡Potencia insuficiente!
            </p>

            <p className="mt-1 text-sm">
              La fuente de alimentación no tiene suficiente potencia
              para los componentes elegidos.
            </p>

            <p className="mt-2 text-sm font-semibold">
              Potencia necesaria: {Math.ceil(potenciaNecesaria)} W
            </p>

            <p className="text-sm font-semibold">
              Potencia de la fuente: {seleccion.fuente.potencia} W
            </p>
          </div>
        )}

        {/* Botón para reiniciar */}
        <button
          onClick={reiniciarConfiguracion}
          className="mb-6 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
        >
          Reiniciar configuración
        </button>

        {/* Apartado para guardar configuraciones */}
        <div className="mb-8 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

          <h2 className="mb-3 text-lg font-bold text-gray-800">
            Guardar configuración
          </h2>

          <div className="flex flex-col gap-3 sm:flex-row">

            <input
              type="text"
              value={nombreConfiguracion}
              onChange={(e) => setNombreConfiguracion(e.target.value)}
              placeholder="Nombre de tu configuración"
              className="flex-1 rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
            />

            <button
              onClick={guardarConfiguracion}
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Guardar PC
            </button>

          </div>

          <p className="mt-2 text-sm text-gray-500">
            Configuraciones guardadas: {configuraciones.length} / 3
          </p>

          {/* Listado de configuraciones guardadas */}
          {configuraciones.length > 0 && (
            <div className="mt-5 border-t border-gray-200 pt-4">

              <h3 className="mb-3 font-semibold text-gray-800">
                Mis configuraciones
              </h3>

              <div className="space-y-3">

                {configuraciones.map((configuracion) => (
                  <div
                    key={configuracion.id}
                    className="flex flex-col justify-between gap-3 rounded-lg bg-gray-50 p-4 sm:flex-row sm:items-center"
                  >

                    <div>
                      <p className="font-semibold text-gray-800">
                        {configuracion.nombre}
                      </p>

                      <p className="text-sm text-gray-500">
                        Total: {configuracion.total.toFixed(2)} €
                      </p>
                    </div>

                    <button
                      onClick={() => cargarConfiguracion(configuracion)}
                      className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white transition hover:bg-green-700"
                    >
                      Cargar configuración
                    </button>

                  </div>
                ))}

              </div>

            </div>
          )}

        </div>

        {/* Distribución principal */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">

          {/* Categorías de componentes */}
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">

            <Categoria
              titulo="Procesador"
              opciones={componentes.procesador}
              seleccionado={seleccion.procesador}
              onSelect={(producto) =>
                setSeleccion({ ...seleccion, procesador: producto })
              }
            />

            <Categoria
              titulo="Placa base"
              opciones={componentes.placaBase}
              seleccionado={seleccion.placaBase}
              onSelect={(producto) =>
                setSeleccion({ ...seleccion, placaBase: producto })
              }
            />

            <Categoria
              titulo="Memoria RAM"
              opciones={componentes.ram}
              seleccionado={seleccion.ram}
              onSelect={(producto) =>
                setSeleccion({ ...seleccion, ram: producto })
              }
            />

            <Categoria
              titulo="Almacenamiento"
              opciones={componentes.almacenamiento}
              seleccionado={seleccion.almacenamiento}
              onSelect={(producto) =>
                setSeleccion({ ...seleccion, almacenamiento: producto })
              }
            />

            <Categoria
              titulo="Tarjeta gráfica"
              opciones={componentes.tarjetaGrafica}
              seleccionado={seleccion.tarjetaGrafica}
              onSelect={(producto) =>
                setSeleccion({ ...seleccion, tarjetaGrafica: producto })
              }
            />

            <Categoria
              titulo="Fuente de alimentación"
              opciones={componentes.fuente}
              seleccionado={seleccion.fuente}
              onSelect={(producto) =>
                setSeleccion({ ...seleccion, fuente: producto })
              }
            />

            <Categoria
              titulo="Caja"
              opciones={componentes.caja}
              seleccionado={seleccion.caja}
              onSelect={(producto) =>
                setSeleccion({ ...seleccion, caja: producto })
              }
            />

          </section>

          {/* Resumen del presupuesto */}
          <aside className="lg:sticky lg:top-6 lg:self-start">
            <Resumen
              seleccion={seleccion}
              total={total}
            />
          </aside>

        </div>

      </div>

    </main>
  )
}

export default App


import { useState, useMemo, useEffect } from 'react'
import componentes from './data/componentes.json'
import Categoria from './components/Categoria'
import Resumen from './components/Resumen'

function App() {
  const [seleccion, setSeleccion] = useState({
    procesador: null,
    placaBase: null,
    ram: null,
    almacenamiento: null,
    tarjetaGrafica: null,
    fuente: null,
    caja: null
  })

  // Calculamos la suma de los precios de los componentes
  const subtotal = useMemo(() => {
    return Object.values(seleccion).reduce((total, componente) => {
      return total + (componente?.precio || 0)
    }, 0)
  }, [seleccion])

  // Añadimos el 21 % de IVA
  const total = useMemo(() => {
    return subtotal * 1.21
  }, [subtotal])

  // Comprobamos la compatibilidad del procesador y la placa base
const socketIncompatible =
  seleccion.procesador &&
  seleccion.placaBase &&
  seleccion.procesador.socket !== seleccion.placaBase.socket
  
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

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8">

      <div className="mx-auto max-w-7xl">

        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Configurador de PC
          </h1>

          <p className="mt-2 text-gray-600">
            Selecciona los componentes para montar tu ordenador.
          </p>
        </header>

        <button
          onClick={reiniciarConfiguracion}
          className="mb-6 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
        >
          Reiniciar configuración
        </button>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">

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

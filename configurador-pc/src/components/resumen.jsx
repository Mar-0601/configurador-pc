
function Resumen({ seleccion, total }) {
  const piezas = Object.entries(seleccion).filter(
    ([, componente]) => componente !== null
  )

  return (
    <aside className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

      <h2 className="mb-4 text-xl font-bold text-gray-800">
        Resumen del presupuesto
      </h2>

      {piezas.length === 0 ? (
        <p className="text-sm text-gray-500">
          Todavía no has seleccionado ningún componente.
        </p>
      ) : (
        <div className="space-y-3">
          {piezas.map(([categoria, componente]) => (
            <div
              key={categoria}
              className="flex justify-between gap-3 border-b border-gray-100 pb-2"
            >
              <div>
                <p className="font-medium text-gray-800">
                  {categoria}
                </p>
                <p className="text-sm text-gray-500">
                  {componente.nombre}
                </p>
              </div>

              <span className="whitespace-nowrap font-semibold">
                {componente.precio.toFixed(2)} €
              </span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-5 border-t border-gray-200 pt-4">
        <p className="text-sm text-gray-500">
          Total con IVA incluido
        </p>

        <p className="mt-1 text-2xl font-bold text-blue-700">
          {total.toFixed(2)} €
        </p>
      </div>

    </aside>
  )
}

export default Resumen


function Categoria({ titulo, opciones, seleccionado, onSelect }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">

      <h2 className="mb-3 text-lg font-bold text-gray-800">
        {titulo}
      </h2>

      <select
        value={seleccionado?.id ?? ''}
        onChange={(e) => {
          const producto = opciones.find(
            (opcion) => opcion.id === Number(e.target.value)
          )

          onSelect(producto || null)
        }}
        className="w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-gray-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
      >
        <option value="">Selecciona un componente</option>

        {opciones.map((opcion) => (
          <option key={opcion.id} value={opcion.id}>
            {opcion.nombre} - {opcion.precio.toFixed(2)} €
          </option>
        ))}
      </select>

      {seleccionado && (
        <div className="mt-4 rounded-lg bg-blue-50 p-4">
          <p className="font-semibold text-gray-800">
            {seleccionado.nombre}
          </p>

          <p className="mt-1 text-sm text-gray-600">
            {seleccionado.caracteristicas}
          </p>

          <p className="mt-3 text-lg font-bold text-blue-700">
            {seleccionado.precio.toFixed(2)} €
          </p>
        </div>
      )}

    </div>
  )
}

export default Categoria

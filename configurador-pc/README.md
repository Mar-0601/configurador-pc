# Configurador de presupuesto de un PC

## Descripción

Aplicación web desarrollada con React que permite configurar un ordenador seleccionando diferentes componentes y calcular automáticamente el presupuesto final.

El usuario puede elegir un componente de cada categoría, consultar sus características y precios, comprobar la compatibilidad entre algunas piezas y guardar hasta tres configuraciones para recuperarlas posteriormente.

El precio total se calcula incluyendo el IVA del 21 %.

## Funcionalidades

- Selección de componentes por categorías:
  - Procesador.
  - Placa base.
  - Memoria RAM.
  - Almacenamiento.
  - Tarjeta gráfica.
  - Fuente de alimentación.
  - Caja.
- Visualización del nombre, características y precio de cada componente.
- Cálculo automático del presupuesto con IVA incluido.
- Comprobación de compatibilidad entre el procesador y la placa base mediante el socket.
- Comprobación de la potencia necesaria de la fuente de alimentación.
- Posibilidad de reiniciar la configuración.
- Guardado de hasta tres configuraciones con un nombre personalizado.
- Carga y eliminación de configuraciones guardadas.
- Persistencia de los datos mediante `localStorage`.

## Tecnologías utilizadas

- React.
- JavaScript.
- Vite.
- Tailwind CSS.
- HTML.
- CSS.
- localStorage.

## Instalación y ejecución

Para ejecutar el proyecto en local, sigue estos pasos:

1. Clonar el repositorio:

   ```bash
   git clone https://github.com/Mar-0601/configurador-pc.git
   ```

2. Entrar en la carpeta del proyecto:

   ```bash
   cd configurador-pc
   ```

3. Instalar las dependencias:

   ```bash
   npm install
   ```

4. Iniciar el servidor de desarrollo:

   ```bash
   npm run dev
   ```

5. Abrir en el navegador la dirección que proporciona Vite, normalmente:

   `http://localhost:5173/`

## Estructura del proyecto

```text
configurador-pc/
│
├── public/
├── src/
│   ├── components/
│   │   ├── Categoria.jsx
│   │   └── Resumen.jsx
│   │
│   ├── data/
│   │   └── componentes.json
│   │
│   ├── hooks/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Autor

Proyecto realizado como actividad práctica de Desarrollo de Aplicaciones Web (DAW).
